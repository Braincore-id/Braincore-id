"""Check the built site against a build of the base branch: python3 scripts/check_revamp.py <base-dist> <base-ref> [dist].

<base-dist> is `dist` built from <base-ref> (see README). Prints PASS/FAIL per invariant and exits 1 on any failure.
`--prove` breaks one sentence, one price and one URL in a copy of [dist] and requires the check to catch each one.
"""

import gzip
import hashlib
import json
import re
import shutil
import subprocess
import sys
import tempfile
import tomllib
from collections import defaultdict
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
EXCEPTIONS = json.loads((ROOT / "scripts/revamp-exceptions.json").read_text())

# Old CSS/JS libraries and their font/icon files are the only base files allowed to disappear (INV-07).
REMOVED_PREFIXES = ("static/vendor/", "assets/vendor/", "assets/css/", "assets/js/", "static/css/", "static/js/", "_astro/")
REMOVED_FILES = {"assets/.DS_Store"}
# README is published by publishRepoDocs and the brief requires updating it, so it is not a site asset.
REPO_DOCS = {"README.md"}
HOME_ANCHORS = ["about", "services", "portfolio", "consultation", "team", "achievements", "media", "faq", "contact"]
BLOCK = {
    "address", "article", "aside", "blockquote", "br", "dd", "details", "div", "dl", "dt", "figcaption", "figure",
    "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hr", "li", "main", "nav", "ol", "p", "pre",
    "section", "summary", "table", "td", "th", "tr", "ul", "button", "label", "option",
}
HEADINGS = {"h1", "h2", "h3", "h4", "h5", "h6"}
SKIP = {"script", "style", "noscript", "template", "title", "svg"}
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
SEO_META = re.compile(r"^(description|keywords|robots|og:.*|twitter:.*)$")
ANALYTICS = re.compile(r"googletagmanager|gtag\(|dataLayer")


def collapse(text):
    return re.sub(r"\s+", " ", text.replace("\xa0", " ")).strip()


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__(convert_charrefs=True)
        self.html = html
        self.stack, self.skip, self.hidden = [], 0, 0
        self.blocks, self.current = [], []
        self.headings, self.heading = [], None
        self.title, self.in_title = "", False
        self.meta, self.canonical, self.json_ld, self.json_text = {}, [], [], None
        self.links, self.ids, self.imgs, self.iframes = [], set(), [], []
        self.forms, self.form = [], None
        self.analytics, self.script = [], None
        self.stylesheets, self.scripts, self.inline_js = [], [], []
        self.in_noscript, self.noscript = False, []
        self.region = []
        self.feed(html)
        self.flush()
        self.text = collapse(" ".join(self.blocks))

    def flush(self):
        text = collapse("".join(self.current))
        if text:
            self.blocks.append(text)
        self.current = []

    def handle_starttag(self, tag, attrs):
        a = {k: (v if v is not None else "") for k, v in attrs}
        if "id" in a:
            self.ids.add(a["id"])
        if tag in ("header", "main", "footer"):
            self.region.append(tag)
        if tag == "noscript":
            self.in_noscript = True
        if tag == "iframe" and self.in_noscript:
            self.noscript.append(a.get("src", ""))
        if tag == "title":
            self.in_title = True
        elif tag == "meta":
            key = a.get("name") or a.get("property")
            if key and SEO_META.match(key):
                self.meta[key] = a.get("content", "")
        elif tag == "link":
            if a.get("rel") == "canonical":
                self.canonical.append(a.get("href"))
            if a.get("rel") == "stylesheet":
                self.stylesheets.append(a.get("href"))
        elif tag == "script":
            self.script = {"attrs": a, "text": ""}
        elif tag == "a" and "href" in a:
            self.links.append(a["href"])
        elif tag == "img":
            self.imgs.append({**a, "_region": self.region[-1] if self.region else "", "_n": len(self.imgs)})
        elif tag == "iframe" and not self.in_noscript:
            self.iframes.append(a)
        elif tag == "form":
            self.form = {"netlify": "netlify" in a or "data-netlify" in a, "method": a.get("method", ""), "action": a.get("action"), "fields": []}
        elif tag in ("input", "textarea", "select", "button") and self.form is not None and a.get("name"):
            self.form["fields"].append(a["name"])
        if tag in SKIP or "hidden" in a or (tag == "dialog"):
            if tag not in VOID:
                self.skip += 1
                self.stack.append(("skip", tag))
            return
        if tag in BLOCK:
            self.flush()
        if tag in HEADINGS and not self.skip:
            self.heading = []
        if tag == "img" and not self.skip and a.get("alt"):
            pass
        if tag not in VOID:
            self.stack.append(("tag", tag))

    def handle_endtag(self, tag):
        if tag in ("header", "main", "footer") and self.region:
            self.region.pop()
        if tag == "noscript":
            self.in_noscript = False
        if tag == "title":
            self.in_title = False
        if tag == "script" and self.script is not None:
            text, attrs = self.script["text"], self.script["attrs"]
            if attrs.get("type") == "application/ld+json":
                self.json_ld.append(json.loads(text))
            elif ANALYTICS.search(text) or ANALYTICS.search(attrs.get("src", "")):
                self.analytics.append(collapse(text) + attrs.get("src", ""))
            elif attrs.get("src"):
                self.scripts.append(attrs["src"])
            elif text.strip():
                self.inline_js.append(text)
            self.script = None
        if tag in HEADINGS and self.heading is not None:
            self.headings.append((tag, collapse("".join(self.heading))))
            self.heading = None
        if tag == "form" and self.form is not None:
            self.forms.append(self.form)
            self.form = None
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][1] == tag:
                kinds = [k for k, _ in self.stack[i:]]
                self.skip -= kinds.count("skip")
                del self.stack[i:]
                break
        if tag in BLOCK:
            self.flush()

    def handle_data(self, data):
        if self.in_title:
            self.title += data
        if self.script is not None:
            self.script["text"] += data
            return
        if self.skip:
            return
        self.current.append(data)
        if self.heading is not None:
            self.heading.append(data)


def pages(dist):
    found = {}
    for path in sorted(dist.rglob("*.html")):
        rel = path.relative_to(dist).as_posix()
        if rel.startswith(REMOVED_PREFIXES) or rel in EXCEPTIONS["verification_files"]:
            continue
        url = "/" + rel.removesuffix(".html")
        url = "/" if url == "/index" else url
        found[url] = path
    return found


def sitemap(dist):
    return [loc.text for loc in ET.parse(dist / "sitemap.xml").getroot().iter("{http://www.sitemaps.org/schemas/sitemap/0.9}loc")]


def squash(text):
    # Layout changes move labels into separate elements, so compare words without spacing or label colons.
    return re.sub(r"[\s:]+", "", text)


def corrected(text):
    for old, new in EXCEPTIONS["corrections"].items():
        text = re.sub(old, new, text)
    return text


def added_ok(url):
    return any(url in rule.get("paths", []) or url.startswith(tuple(rule.get("prefixes", []))) for rule in EXCEPTIONS["added_pages"])


def allowed(url, key):
    rule = EXCEPTIONS[key].get(url)
    if key == "seo":
        return set(rule["keys"]) if rule else set()
    return {text for entry in rule or [] for text in entry["texts"]}


def prices(text):
    return sorted(re.sub(r"\s+", " ", m) for m in re.findall(r"Rp\s?[\d.,]+(?:\s?jt)?", text))


def contacts(page):
    text = page.text
    phones = {re.sub(r"\D", "", m) for m in re.findall(r"(?:\+62|\b08)[\d\s-]{8,}\d", text)}
    phones |= {re.sub(r"\D", "", h) for h in page.links if h.startswith("tel:")}
    emails = set(re.findall(r"[\w.+-]+@[\w-]+\.[\w.]+", text)) | {h[7:] for h in page.links if h.startswith("mailto:")}
    whatsapp = sorted({unquote(h).replace("&amp;", "&") for h in page.links if "whatsapp.com" in h or "wa.me" in h})
    return phones, emails, whatsapp


def form_key(form):
    return (form["netlify"], form["method"], form["action"], tuple(form["fields"]))


def gz(data):
    return len(gzip.compress(data.encode() if isinstance(data, str) else data, 9))


def check(base_dist, base_ref, dist):
    failures = defaultdict(list)
    evidence = defaultdict(list)
    base_pages, new_pages = pages(base_dist), pages(dist)
    parsed = [Page(p.read_text()) for p in base_pages.values()]
    site_contacts = [set().union(*(set(contacts(p)[i]) for p in parsed)) for i in range(3)]
    site_forms = {form_key(f) for p in parsed for f in p.forms}

    # INV-01
    added_pages = {u for u in set(new_pages) - set(base_pages) if not added_ok(u)}
    if set(base_pages) - set(new_pages) or added_pages:
        failures["INV-01"].append(f"pages missing {sorted(set(base_pages) - set(new_pages))} added {sorted(added_pages)}")
    old_locs, new_locs = sitemap(base_dist), sitemap(dist)
    added_locs = [loc for loc in new_locs if loc not in old_locs and not added_ok(loc.removeprefix("https://braincore.id") or "/")]
    if set(old_locs) - set(new_locs) or added_locs:
        failures["INV-01"].append(f"sitemap differs: missing {sorted(set(old_locs) - set(new_locs))}, added {sorted(added_locs)}")
    old_toml = tomllib.loads(subprocess.run(["git", "show", f"{base_ref}:netlify.toml"], cwd=ROOT, capture_output=True, text=True, check=True).stdout)
    new_toml = tomllib.loads((ROOT / "netlify.toml").read_text())
    for key in ("redirects", "headers"):
        if old_toml.get(key) != new_toml.get(key):
            failures["INV-01"].append(f"netlify.toml [[{key}]] differs")
    evidence["INV-01"].append(f"{len(new_pages)} pages, {len(sitemap(dist))} sitemap URLs, netlify redirects/headers unchanged")

    for url in sorted(set(base_pages) & set(new_pages)):
        old, new = Page(base_pages[url].read_text()), Page(new_pages[url].read_text())

        # INV-02
        seo_allowed = allowed(url, "seo")
        if collapse(old.title) != collapse(new.title):
            failures["INV-02"].append(f"{url}: title {old.title!r} -> {new.title!r}")
        for key in sorted(set(old.meta) | set(new.meta)):
            if old.meta.get(key) != new.meta.get(key) and key not in seo_allowed:
                failures["INV-02"].append(f"{url}: {key} {old.meta.get(key)!r} -> {new.meta.get(key)!r}")
        if old.canonical != new.canonical:
            failures["INV-02"].append(f"{url}: canonical {old.canonical} -> {new.canonical}")
        if old.json_ld != new.json_ld:
            failures["INV-02"].append(f"{url}: JSON-LD differs")

        # INV-03
        h1_old = [t for tag, t in old.headings if tag == "h1"]
        h1_new = [t for tag, t in new.headings if tag == "h1"]
        if [corrected(t) for t in h1_old] != h1_new:
            failures["INV-03"].append(f"{url}: h1 {h1_old} -> {h1_new}")
        missing_ok = allowed(url, "removed_text")
        target = squash(corrected(new.text))
        for block in dict.fromkeys(old.blocks):
            if squash(corrected(block)) not in target and block not in missing_ok:
                failures["INV-03"].append(f"{url}: missing {block!r}")

        # INV-04
        if prices(old.text) != prices(new.text):
            failures["INV-04"].append(f"{url}: prices {prices(old.text)} -> {prices(new.text)}")
        # Shared header and footer may add the site's published contacts to a page, never other ones.
        for name, a, b, known in zip(("phones", "emails", "whatsapp"), contacts(old), contacts(new), site_contacts):
            if not set(a) <= set(b) or not set(b) <= known:
                failures["INV-04"].append(f"{url}: {name} {sorted(a)} -> {sorted(b)}")

        # INV-05
        old_forms = [form_key(f) for f in old.forms]
        new_forms = [form_key(f) for f in new.forms]
        kept = iter(new_forms)
        if not all(any(f == g for g in kept) for f in old_forms) or not set(new_forms) <= site_forms:
            failures["INV-05"].append(f"{url}: forms {old_forms} -> {new_forms}")

        # INV-06
        if (old.analytics, old.noscript) != (new.analytics, new.noscript):
            failures["INV-06"].append(f"{url}: analytics tags differ")

        # INV-13
        for img in new.imgs:
            if not all(k in img for k in ("width", "height", "alt")):
                failures["INV-13"].append(f"{url}: img {img.get('src')} lacks width/height/alt")
            if img.get("fetchpriority") == "high" and img.get("loading") == "lazy":
                failures["INV-13"].append(f"{url}: main image {img.get('src')} is lazy")
        main_imgs = [i for i in new.imgs if i["_region"] == "main"]
        for img in main_imgs[1:] + [i for i in new.imgs if i["_region"] == "footer"]:
            if img.get("loading") != "lazy" and img.get("fetchpriority") != "high":
                failures["INV-13"].append(f"{url}: below-fold img {img.get('src')} not lazy")
        if main_imgs and main_imgs[0].get("fetchpriority") == "high" and main_imgs[0].get("loading") == "lazy":
            failures["INV-13"].append(f"{url}: main image lazy")
        for frame in new.iframes:
            if not all(k in frame for k in ("width", "height", "title")):
                failures["INV-13"].append(f"{url}: iframe {frame.get('src')} lacks width/height/title")

        # INV-14
        css = sum(gz((dist / href.lstrip("/")).read_bytes()) for href in new.stylesheets if href.startswith("/"))
        js = sum(gz((dist / src.lstrip("/")).read_bytes()) for src in new.scripts if src.startswith("/")) + sum(gz(t) for t in new.inline_js)
        art = max((gz(m) for m in re.findall(r"<svg[^>]*viewBox[\s\S]*?</svg>", new.html)), default=0)
        if css > 20_000 or js > 5_000 or art > 30_000:
            failures["INV-14"].append(f"{url}: css {css} js {js} art {art} bytes gzip")
        evidence["INV-14"].append((url, css, js, art))

    if base_pages:
        home = Page(new_pages["/"].read_text())
        missing = [a for a in HOME_ANCHORS if a not in home.ids]
        if missing:
            failures["INV-08"].append(f"home anchors missing: {missing}")

    # INV-07
    base_files = {p.relative_to(base_dist).as_posix(): p for p in base_dist.rglob("*") if p.is_file()}
    checked = 0
    for rel, path in base_files.items():
        if rel.endswith(".html") and rel not in EXCEPTIONS["verification_files"]:
            continue
        if rel in ("sitemap.xml",) or rel.startswith(REMOVED_PREFIXES) or rel in REMOVED_FILES or rel in REPO_DOCS or rel in EXCEPTIONS["changed_files"]:
            continue
        target = dist / rel
        checked += 1
        if not target.is_file():
            failures["INV-07"].append(f"missing {rel}")
        elif hashlib.sha256(target.read_bytes()).digest() != hashlib.sha256(path.read_bytes()).digest():
            failures["INV-07"].append(f"changed {rel}")
    evidence["INV-07"].append(f"{checked} files compared by sha256")

    return failures, evidence


def report(failures, evidence):
    for inv in ["INV-01", "INV-02", "INV-03", "INV-04", "INV-05", "INV-06", "INV-07", "INV-08", "INV-13", "INV-14"]:
        status = "FAIL" if failures.get(inv) else "PASS"
        print(f"{status} {inv}")
        for line in failures.get(inv, [])[:40]:
            print(f"  - {line}")
        if len(failures.get(inv, [])) > 40:
            print(f"  ... {len(failures[inv]) - 40} more")
    rows = evidence["INV-14"]
    if rows:
        print(f"INV-14 max gzip per page: css {max(r[1] for r in rows)} B, js {max(r[2] for r in rows)} B, line art {max(r[3] for r in rows)} B")
    for inv in ("INV-01", "INV-07"):
        for line in evidence[inv]:
            print(f"{inv}: {line}")
    return not any(failures.values())


def prove(base_dist, base_ref, dist):
    breakages = {
        "INV-03": ("consultation.html", "Ceritakan proyek Anda dan atur jadwal konsultasi bersama kami", "Ceritakan proyek Anda"),
        "INV-04": ("consultation.html", ">150.000<", ">175.000<"),
        "INV-01": ("sitemap.xml", "<loc>https://braincore.id/publication</loc>", "<loc>https://braincore.id/publikasi</loc>"),
    }
    ok = True
    for inv, (file, old, new) in breakages.items():
        with tempfile.TemporaryDirectory() as tmp:
            copy = Path(tmp) / "dist"
            shutil.copytree(dist, copy)
            target = copy / file
            text = target.read_text()
            assert old in text, f"{old!r} not found in {file}"
            target.write_text(text.replace(old, new))
            failures, _ = check(base_dist, base_ref, copy)
            caught = bool(failures.get(inv))
            ok &= caught
            print(f"{'CAUGHT' if caught else 'MISSED'} {inv}: {file} {old!r} -> {new!r}")
    return ok


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) < 2:
        sys.exit(__doc__)
    base_dist, base_ref = Path(args[0]), args[1]
    dist = Path(args[2]) if len(args) > 2 else ROOT / "dist"
    if "--prove" in sys.argv:
        sys.exit(0 if prove(base_dist, base_ref, dist) else 1)
    sys.exit(0 if report(*check(base_dist, base_ref, dist)) else 1)
