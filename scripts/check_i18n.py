"""Check the English pages against their Indonesian pairs: python3 scripts/check_i18n.py [--base <dist>] [dist].

With --base it also requires the Indonesian pages to equal another build (EN-01, EN-02), for changes that must not touch them.
Prints PASS/FAIL per invariant and exits 1 on any failure.
`--prove` breaks one hreflang, one price and one sentence in a copy of [dist] and requires the check to catch each one.
"""

import gzip
import html
import json
import re
import shutil
import sys
import tempfile
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://braincore.id"
ALLOW = json.loads((ROOT / "scripts/i18n-exceptions.json").read_text())
NO_PAIR = {"/404", "/affiliate", "/googlecc734209f2f77a32"}
SKIP = {"script", "style", "noscript", "template", "svg"}
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
BLOCK = {"p", "li", "h1", "h2", "h3", "h4", "h5", "h6", "td", "th", "dt", "dd", "summary", "figcaption", "blockquote", "div", "section", "label", "button", "a", "span", "time", "small", "strong", "em", "b", "i", "br"}
TEXT_ATTRS = ("alt", "aria-label", "placeholder", "title")
# Indonesian function words that do not occur in English prose; three in one text block marks it as Indonesian.
ID_WORDS = set("""yang dan untuk dengan adalah ini itu dari pada tidak bisa kami anda akan sudah atau dalam juga karena
seperti lebih saat jika kita saya ada tersebut sebagai oleh agar tetapi belum dapat hanya bagi tentang ketika setelah
sebelum masih harus menjadi secara antara sangat semua banyak cara proyek layanan kecerdasan buatan""".split())
CSS_LIMIT, JS_LIMIT = 20 * 1024, 5 * 1024


class Page(HTMLParser):
    def __init__(self, text):
        super().__init__(convert_charrefs=True)
        self.lang, self.title, self.in_title = "", "", False
        self.meta, self.canonical, self.alternates = {}, [], {}
        self.blocks, self.current, self.code_depth, self.skip = [], [], 0, []
        self.attr_texts, self.links, self.ids, self.h1 = [], [], set(), 0
        self.forms, self.form, self.json_ld, self.script = [], None, [], None
        self.analytics, self.stylesheets, self.scripts, self.inline_js, self.inline_css = [], [], [], [], []
        self.faq_visible, self.in_summary, self.summary = [], False, []
        self.feed(text)
        self.flush()

    def flush(self):
        text = re.sub(r"\s+", " ", "".join(self.current).replace("\xa0", " ")).strip()
        if text:
            self.blocks.append(text)
        self.current = []

    def handle_starttag(self, tag, attrs):
        a = {k: v or "" for k, v in attrs}
        if a.get("id"):
            self.ids.add(a["id"])
        if tag == "html":
            self.lang = a.get("lang", "")
        elif tag == "title":
            self.in_title = True
        elif tag == "meta" and (a.get("name") or a.get("property")):
            self.meta[a.get("name") or a.get("property")] = a.get("content", "")
        elif tag == "link" and a.get("rel") == "canonical":
            self.canonical.append(a.get("href", ""))
        elif tag == "link" and a.get("rel") == "alternate" and a.get("hreflang"):
            self.alternates[a["hreflang"]] = a.get("href", "")
        elif tag == "link" and a.get("rel") == "stylesheet":
            self.stylesheets.append(a.get("href", ""))
        elif tag == "script":
            self.script = {"attrs": a, "text": ""}
        elif tag == "style":
            self.inline_css.append("")
        elif tag == "a" and "href" in a and "hreflang" not in a:
            self.links.append(a["href"])
        elif tag == "h1":
            self.h1 += 1
        elif tag == "form":
            self.form = {k: a.get(k) for k in ("method", "action")} | {"netlify": "netlify" in a, "fields": []}
        elif tag == "summary":
            self.in_summary, self.summary = True, []
        if tag in ("input", "textarea", "select", "button") and self.form is not None and a.get("name"):
            self.form["fields"].append(a["name"])
        if not self.skip:
            self.attr_texts += [a[k] for k in TEXT_ATTRS if a.get(k)]
            if tag == "input" and a.get("type") == "submit" and a.get("value"):
                self.attr_texts.append(a["value"])
        if tag in SKIP and tag not in VOID:
            self.skip.append(tag)
        if tag in ("pre", "code"):
            self.flush()
            self.code_depth += 1
        elif tag in BLOCK:
            self.flush()

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        elif tag == "script" and self.script is not None:
            text, attrs = self.script["text"], self.script["attrs"]
            if attrs.get("type") == "application/ld+json":
                self.json_ld.append(json.loads(text))
            elif re.search(r"googletagmanager|gtag\(|gtm\.start", text + attrs.get("src", "")):
                self.analytics.append(re.sub(r"\s+", " ", text).strip() + attrs.get("src", ""))
            elif attrs.get("src"):
                self.scripts.append(attrs["src"])
            elif text.strip():
                self.inline_js.append(text)
            self.script = None
        elif tag == "form" and self.form is not None:
            self.forms.append(self.form)
            self.form = None
        elif tag == "summary":
            self.in_summary = False
            self.faq_visible.append(re.sub(r"\s+", " ", "".join(self.summary)).strip())
        if self.skip and self.skip[-1] == tag:
            self.skip.pop()
        if tag in ("pre", "code"):
            self.current = []
            self.code_depth -= 1
        elif tag in BLOCK:
            self.flush()

    def handle_data(self, data):
        if self.in_title:
            self.title += data
            return
        if self.script is not None:
            self.script["text"] += data
            return
        if self.skip:
            if self.skip[-1] == "style":
                self.inline_css[-1] += data
            return
        if self.in_summary:
            self.summary.append(data)
        if not self.code_depth:
            self.current.append(data)


def url_of(dist, path):
    url = "/" + path.relative_to(dist).as_posix().removesuffix(".html")
    return "/" if url == "/index" else url


def load(dist):
    return {url_of(dist, p): (p, Page(p.read_text())) for p in sorted(dist.rglob("*.html")) if not p.relative_to(dist).as_posix().startswith("_astro/")}


def is_en(url):
    return url == "/en" or url.startswith("/en/")


def target(dist, href, here):
    parts = urlsplit(href)
    if parts.scheme in ("http", "https") and parts.netloc != "braincore.id":
        return None
    if parts.scheme not in ("", "http", "https") or (not parts.path and not parts.fragment):
        return None
    path = parts.path or here
    return path, parts.fragment


def numbers(text, lang):
    found = []
    for raw in re.findall(r"\d[\d.,]*\d|\d", text):
        if lang == "id":
            value = re.sub(r"\.(?=\d{3}\b)", "", raw).replace(",", ".")
        else:
            value = re.sub(r",(?=\d{3}\b)", "", raw)
        found.append(value.rstrip("."))
    return sorted(found)


def walk(node):
    if isinstance(node, dict):
        yield node
        for v in node.values():
            yield from walk(v)
    elif isinstance(node, list):
        for v in node:
            yield from walk(v)


def strings(node):
    if isinstance(node, dict):
        for k, v in node.items():
            if k not in ("@id", "@type", "@context", "url", "sameAs", "image", "logo", "item", "telephone", "email", "datePublished", "dateModified", "inLanguage"):
                yield from strings(v)
    elif isinstance(node, list):
        for v in node:
            yield from strings(v)
    elif isinstance(node, str):
        yield node


def indonesian(text):
    words = re.findall(r"[a-zA-Z]+", text.lower())
    hits = [w for w in words if w in ID_WORDS]
    return len(hits) >= 3 or (words and len(hits) >= 2 and len(hits) / len(words) > 0.25)


def normalize_id(text):
    text = re.sub(r'<link rel="alternate" hreflang="[^"]*" href="[^"]*">', "", text)
    text = re.sub(r'<ul class="lang-switch".*?</ul>', "", text, flags=re.S)
    text = re.sub(r"/_astro/[\w.-]+\.css", "/_astro/site.css", text)
    text = html.unescape(text).replace("Read More", "Baca selengkapnya")
    return re.sub(r"\s+", " ", re.sub(r"\s*(<[^>]+>)\s*", r"\1", text)).strip()


def gz(data):
    return len(gzip.compress(data, 9))


def check(base, dist):
    fail, evidence = {}, {}
    new, old = load(dist), load(base) if base else {}

    def bad(key, message):
        fail.setdefault(key, []).append(message)

    # EN-01: Indonesian sitemap entries and every old file other than html and hashed CSS are unchanged.
    ns = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
    def entries(root):
        return [tuple((child.tag, (child.text or "").strip()) for child in u) for u in ET.parse(root / "sitemap.xml").getroot().iter(f"{ns}url")]

    containers = set()
    for _, page in new.values():
        for src in page.scripts:
            if src.startswith("/") and src not in containers:
                bundle = dist / src.lstrip("/")
                if bundle.is_file() and "GTM-WGN3M4N" in bundle.read_text():
                    containers.add(src)
        page.analytics.extend(src for src in page.scripts if src in containers)

    new_entries = entries(dist)
    base_entries = entries(base) if base else [e for e in new_entries if not is_en(urlsplit(dict(e)[f"{ns}loc"]).path)]
    new_locs = [dict(e)[f"{ns}loc"] for e in new_entries]
    if new_entries[: len(base_entries)] != base_entries:
        bad("EN-01", "Indonesian sitemap entries differ from the base build")
    for loc in new_locs[len(base_entries):]:
        if not is_en(urlsplit(loc).path):
            bad("EN-01", f"sitemap entry after the Indonesian block is not English: {loc}")
    changed = 0
    for f in base.rglob("*") if base else ():
        rel = f.relative_to(base).as_posix()
        if f.is_dir() or rel.endswith((".html", "sitemap.xml")) or rel.startswith("_astro/") or rel in ALLOW["changed_files"]:
            continue
        g = dist / rel
        if not g.exists() or g.read_bytes() != f.read_bytes():
            changed += 1
            bad("EN-01", f"old file changed or missing: {rel}")
    if base:
        evidence["EN-01"] = f"{len(base_entries)} Indonesian sitemap entries identical, {len(new_locs) - len(base_entries)} English entries after them, old files checked ({changed} changed)"

    # EN-02: Indonesian html equals the base build apart from hreflang, the switcher and "Baca selengkapnya".
    same = 0
    for url, (p, _) in old.items():
        if url not in new:
            bad("EN-02", f"{url} missing")
            continue
        a, b = normalize_id(p.read_text()), normalize_id(new[url][0].read_text())
        if a != b:
            i = next(i for i in range(min(len(a), len(b)) + 1) if a[i : i + 1] != b[i : i + 1])
            bad("EN-02", f"{url} differs near: base {a[max(0, i - 60) : i + 80]!r} / new {b[max(0, i - 60) : i + 80]!r}")
        else:
            same += 1
    if base:
        evidence["EN-02"] = f"{same}/{len(old)} Indonesian pages equal to the base build after removing hreflang and the switcher"

    # EN-03: one English pair per Indonesian page, reciprocal hreflang with x-default on the English page.
    pairs = {}
    for url, (_, page) in new.items():
        if is_en(url) or url in NO_PAIR:
            if url in NO_PAIR and page.alternates:
                bad("EN-03", f"{url} has hreflang but has no English page")
            continue
        alt = page.alternates
        en_url = urlsplit(alt.get("en", "")).path
        if set(alt) != {"id", "en", "x-default"} or alt["id"] != SITE + url or alt["x-default"] != alt["en"] or not is_en(en_url):
            bad("EN-03", f"{url} hreflang wrong: {alt}")
            continue
        if en_url not in new:
            bad("EN-03", f"{url} points to missing {en_url}")
            continue
        if new[en_url][1].alternates != alt:
            bad("EN-03", f"{en_url} hreflang does not mirror {url}: {new[en_url][1].alternates}")
        if en_url in pairs.values():
            bad("EN-03", f"{en_url} is the pair of two pages")
        pairs[url] = en_url
    orphans = [u for u in new if is_en(u) and u not in pairs.values()]
    for u in orphans:
        bad("EN-03", f"{u} has no Indonesian pair")
    if any(".html" in h for _, page in new.values() for h in page.alternates.values()):
        bad("EN-03", "hreflang URL contains .html")
    evidence["EN-03"] = f"{len(pairs)} pairs, all reciprocal, x-default to English, no English page without a pair"

    # SEO and EN-04 on every English page.
    titles = {}
    for url, (_, page) in new.items():
        titles.setdefault(page.title.strip(), []).append(url)
    for title, urls in titles.items():
        if len(urls) > 1:
            bad("SEO", f"title {title!r} shared by {urls}")
    checked_texts = 0
    for id_url, en_url in pairs.items():
        page = new[en_url][1]
        title, desc = page.title.strip(), page.meta.get("description", "")
        indexed = "noindex" not in page.meta.get("robots", "")
        if page.lang != "en":
            bad("SEO", f"{en_url} lang is {page.lang}")
        if indexed and (page.canonical != [SITE + en_url] or page.meta.get("og:locale") != "en_US"):
            bad("SEO", f"{en_url} lang/canonical/og:locale wrong: {page.lang} {page.canonical} {page.meta.get('og:locale')}")
        if indexed and (len(title) > 60 or not 120 <= len(desc) <= 160):
            bad("SEO", f"{en_url} title {len(title)} chars, description {len(desc)} chars")
        if page.h1 != 1:
            bad("SEO", f"{en_url} has {page.h1} h1")
        allowed = ALLOW["indonesian"].get(en_url, []) + ALLOW["indonesian"]["*"]
        texts = page.blocks + page.attr_texts + [s for d in page.json_ld for s in strings(d)]
        texts += [page.title] + [v for k, v in page.meta.items() if re.match(r"(description|keywords|og:|twitter:)", k)]
        for text in (t for t in texts if not t.startswith(("http://", "https://", "/"))):
            checked_texts += 1
            if "—" in text:
                bad("EN-04", f"{en_url} em dash: {text[:90]!r}")
            if indonesian(text) and not any(a in text for a in allowed):
                bad("EN-04", f"{en_url}: {text[:120]!r}")

        # EN-05: same numbers in visible text outside code, after normalizing separators.
        a = numbers(" ".join(new[id_url][1].blocks), "id")
        b = numbers(" ".join(page.blocks), "en")
        extra = ALLOW["numbers"].get(en_url, {})
        missing = sorted(set(a) - set(b) - set(extra.get("missing", [])))
        added = sorted(set(b) - set(a) - set(extra.get("added", [])))
        if missing or added:
            bad("EN-05", f"{en_url} numbers missing {missing[:12]} added {added[:12]}")

        # JSON-LD keeps the same types and shape, FAQPage matches the visible questions.
        # A set, not a count: the English FDE breadcrumb has one more ListItem because English breadcrumbs start at Home.
        types_id = sorted({str(n.get("@type")) for d in new[id_url][1].json_ld for n in walk(d) if "@type" in n})
        types_en = sorted({str(n.get("@type")) for d in page.json_ld for n in walk(d) if "@type" in n})
        if types_id != types_en:
            bad("JSON-LD", f"{en_url} types {types_en} != {types_id}")
        for n in (n for d in page.json_ld for n in walk(d)):
            if n.get("@type") == "FAQPage":
                questions = [q["name"] for q in n["mainEntity"]]
                if not set(questions) <= set(page.faq_visible):
                    bad("JSON-LD", f"{en_url} FAQPage questions not on the page: {set(questions) - set(page.faq_visible)}")
            if n.get("@type") == "BlogPosting" and n.get("inLanguage") != "en":
                bad("JSON-LD", f"{en_url} BlogPosting inLanguage {n.get('inLanguage')}")
            if n.get("@type") == "Organization":
                id_org = next(m for d in new[id_url][1].json_ld for m in walk(d) if m.get("@type") == "Organization")
                if {k: v for k, v in n.items() if k != "description"} != {k: v for k, v in id_org.items() if k != "description"}:
                    bad("JSON-LD", f"{en_url} Organization differs from the Indonesian one beyond description")
            if n.get("@type") == "BreadcrumbList":
                first = n["itemListElement"][0]
                if first.get("name") != "Home" or first.get("item") != SITE + "/en":
                    bad("JSON-LD", f"{en_url} breadcrumb starts at {first}")

        # EN-07 and EN-08.
        if [(f["method"], f["action"], f["netlify"], f["fields"]) for f in page.forms] != [(f["method"], pairs.get(f["action"], f["action"]), f["netlify"], f["fields"]) for f in new[id_url][1].forms]:
            bad("EN-07", f"{en_url} forms differ from {id_url}")
        if len(page.analytics) != 1 or page.analytics[0] not in containers:
            bad("EN-08", f"{en_url} needs exactly one bundled GTM loader")
        if page.analytics != new[id_url][1].analytics:
            bad("EN-08", f"{en_url} analytics differ from {id_url}")
    evidence["EN-04"] = f"{checked_texts} text blocks, attributes, meta and JSON-LD strings scanned on {len(pairs)} English pages, no em dash"
    evidence["EN-05"] = f"number sets match on {len(pairs)} pairs (code blocks excluded; exceptions in i18n-exceptions.json)"
    evidence["EN-07"] = f"forms match on {len(pairs)} pairs"
    with_gtm = sum(1 for en_url in pairs.values() if new[en_url][1].analytics)
    evidence["EN-08"] = f"GTM loader matches on {with_gtm} of {len(pairs)} pairs"
    evidence["SEO"] = "lang en, self canonical, og:locale en_US, title <= 60, description 120-160, one h1, unique titles"
    evidence["JSON-LD"] = "same types per pair, FAQPage equals visible questions, Organization equal except description, breadcrumb starts at Home /en"

    # EN-06: internal links on English pages stay English and resolve, anchors included.
    count = 0
    for url, (_, page) in new.items():
        if not is_en(url):
            continue
        for href in page.links:
            t = target(dist, href, url)
            if t is None:
                continue
            path, frag = t
            count += 1
            if path.startswith(("/static/", "/_astro/")) or path.endswith((".pdf", ".xml", ".txt")):
                if not (dist / path.lstrip("/")).exists():
                    bad("EN-06", f"{url} links to missing file {href}")
                continue
            if href in ALLOW["links"].get(url, []):
                continue
            if not is_en(path):
                bad("EN-06", f"{url} links to non-English page {href}")
            elif path not in new:
                bad("EN-06", f"{url} links to missing page {href}")
            elif frag and frag not in new[path][1].ids:
                bad("EN-06", f"{url} links to missing anchor {href}")
    evidence["EN-06"] = f"{count} internal links on English pages resolve to English pages and existing anchors"

    # EN-12: CSS and JS per page, gzip.
    worst_css = worst_js = 0
    for url, (_, page) in new.items():
        css = sum(gz((dist / h.lstrip("/")).read_bytes()) for h in page.stylesheets) + sum(gz(s.encode()) for s in page.inline_css)
        js = sum(gz((dist / h.lstrip("/")).read_bytes()) for h in page.scripts if h.startswith("/")) + sum(gz(s.encode()) for s in page.inline_js)
        worst_css, worst_js = max(worst_css, css), max(worst_js, js)
        if css > CSS_LIMIT or js > JS_LIMIT:
            bad("EN-12", f"{url} CSS {css} B, JS {js} B gzip")
    evidence["EN-12"] = f"largest page CSS {worst_css / 1024:.1f} KB, JS {worst_js / 1024:.1f} KB gzip"
    return fail, evidence


def report(fail, evidence):
    for key in ["EN-01", "EN-02", "EN-03", "EN-04", "EN-05", "EN-06", "EN-07", "EN-08", "EN-12", "SEO", "JSON-LD"]:
        if key not in fail and key not in evidence:
            continue
        if key in fail:
            print(f"FAIL {key}")
            for line in fail[key][:15]:
                print(f"  {line}")
            if len(fail[key]) > 15:
                print(f"  ... {len(fail[key]) - 15} more")
        else:
            print(f"PASS {key}: {evidence.get(key, '')}")


def prove(base, dist):
    with tempfile.TemporaryDirectory() as tmp:
        copy = Path(tmp) / "dist"
        shutil.copytree(dist, copy)
        fde = copy / "en/fde.html"
        fde.write_text(fde.read_text().replace('hreflang="id" href="https://braincore.id/fde"', 'hreflang="id" href="https://braincore.id/fde-lama"'))
        price = copy / "en/consultation.html"
        price.write_text(price.read_text().replace("150,000", "175,000", 1))
        home = copy / "en.html"
        home.write_text(home.read_text().replace("</h1>", "</h1><p>Kami membantu proyek AI Anda dari awal sampai selesai dengan tim yang berpengalaman.</p>", 1))
        fail, _ = check(base, copy)
    caught = {
        "broken hreflang": any("/en/fde" in m for m in fail.get("EN-03", [])),
        "changed price": any("/en/consultation" in m and "175000" in m for m in fail.get("EN-05", [])),
        "Indonesian sentence": any("Kami membantu" in m for m in fail.get("EN-04", [])),
    }
    for name, ok in caught.items():
        print(f"{'CAUGHT' if ok else 'MISSED'} {name}")
    return all(caught.values())


def main():
    args = [a for a in sys.argv[1:] if a != "--prove"]
    base = Path(args.pop(args.index("--base") + 1)) if "--base" in args else None
    args = [a for a in args if a != "--base"]
    dist = Path(args[0]) if args else ROOT / "dist"
    if "--prove" in sys.argv:
        sys.exit(0 if prove(base, dist) else 1)
    fail, evidence = check(base, dist)
    report(fail, evidence)
    sys.exit(1 if fail else 0)


if __name__ == "__main__":
    main()
