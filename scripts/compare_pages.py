"""Compare the built site with the static HTML, sitemap and files of a git ref: python3 scripts/compare_pages.py <ref> [dist]."""

import difflib
import hashlib
import json
import re
import subprocess
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STATIC_EXCLUDE = {"README.md", "netlify.toml", "sitemap.xml"}
PAGE_DIRS_EXCLUDED = ("static/", "assets/", "public/", "specification/")
VERIFICATION_PAGES = {"googlecc734209f2f77a32.html"}
BLOCK = {
    "address", "article", "aside", "blockquote", "br", "dd", "details", "div", "dl", "dt", "figcaption",
    "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hr", "li", "main", "nav",
    "ol", "p", "pre", "section", "summary", "table", "tbody", "td", "tfoot", "th", "thead", "tr", "ul",
    "option", "select", "button", "input", "textarea", "img", "iframe", "video", "canvas", "svg",
}
HIDDEN = {"script", "style", "noscript", "template", "title"}
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}


def collapse(text):
    return re.sub(r"\s+", " ", text).strip()


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__(convert_charrefs=True)
        self.stack = []
        self.title = []
        self.meta = []
        self.links = []
        self.scripts = []
        self.styles = []
        self.json_ld = []
        self.headings = []
        self.text = []
        self.anchors = []
        self.images = []
        self.body = []
        self.html_attrs = {}
        self.body_attrs = {}
        self.raw = None
        self.heading = None
        self.feed(html)
        self.close()

    def inside(self, *tags):
        return any(t in tags for t, _ in self.stack)

    def handle_starttag(self, tag, attrs):
        a = {k: ("" if v is None else v) for k, v in attrs}
        if tag == "html":
            self.html_attrs = a
        elif tag == "body":
            self.body_attrs = a
        elif tag == "meta":
            self.meta.append(tuple(sorted(a.items())))
        elif tag == "link":
            self.links.append(tuple(sorted(a.items())))
        elif tag == "a":
            self.anchors.append(tuple(sorted(a.items())))
        elif tag == "img":
            self.images.append(tuple((k, a[k]) for k in ("src", "alt", "width", "height", "srcset", "loading", "sizes") if k in a))
        elif tag in ("script", "style"):
            self.raw = {"tag": tag, "attrs": tuple(sorted(a.items())), "data": []}
        if re.fullmatch(r"h[1-6]", tag):
            self.heading = [tag, []]
        if self.inside("body") and tag not in ("body", "script"):
            self.body.append("<" + tag + "".join(f' {k}="{collapse(v)}"' for k, v in sorted(a.items())) + ">")
        if tag in BLOCK:
            self.text.append(" ")
        if tag not in VOID:
            self.stack.append((tag, a))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID:
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        if self.raw and tag == self.raw["tag"]:
            data = "".join(self.raw["data"])
            attrs = dict(self.raw["attrs"])
            if tag == "script" and attrs.get("type") == "application/ld+json":
                try:
                    self.json_ld.append(json.loads(data))
                except json.JSONDecodeError as error:
                    self.json_ld.append(f"INVALID JSON: {error}")
            elif tag == "script":
                self.scripts.append((self.raw["attrs"], collapse(data)))
            else:
                self.styles.append((self.raw["attrs"], collapse(data)))
            self.raw = None
        if self.heading and tag == self.heading[0]:
            self.headings.append(f"{tag}: {collapse(''.join(self.heading[1]))}")
            self.heading = None
        if tag in BLOCK:
            self.text.append(" ")
        if self.inside("body") and tag != "script":
            self.body.append("</" + tag + ">")
        while self.stack:
            top, _ = self.stack.pop()
            if top == tag:
                break

    def handle_data(self, data):
        if self.raw:
            self.raw["data"].append(data)
            return
        if self.inside("title"):
            self.title.append(data)
            return
        if self.inside(*HIDDEN):
            return
        if self.heading:
            self.heading[1].append(data)
        if self.inside("body"):
            self.text.append(data)
            if data.strip():
                self.body.append("#text " + collapse(data))

    def facets(self):
        def by_attr(prefixes):
            return sorted(m for m in self.meta if any(dict(m).get(k, "").startswith(prefixes) for k in ("name", "property")))

        canonical = [dict(l).get("href") for l in self.links if dict(l).get("rel") == "canonical"]
        return {
            "title": [collapse("".join(self.title))],
            "description": [dict(m).get("content") for m in self.meta if dict(m).get("name") == "description"],
            "canonical": canonical,
            "robots": [dict(m).get("content") for m in self.meta if dict(m).get("name") in ("robots", "googlebot")],
            "open_graph": by_attr(("og:",)),
            "twitter": by_attr(("twitter:",)),
            "json_ld": [json.dumps(j, ensure_ascii=False, sort_keys=True, indent=1) for j in self.json_ld],
            "headings": self.headings,
            "visible_text": collapse("".join(self.text)).split(" "),
            "links": self.anchors,
            "images": self.images,
            "meta_all": sorted(self.meta),
            "stylesheets": [l for l in self.links if dict(l).get("rel") == "stylesheet"],
            "head_links": sorted(self.links),
            "scripts": self.scripts,
            "styles": self.styles,
            "root_attrs": [sorted(self.html_attrs.items()), sorted(self.body_attrs.items())],
            "body_dom": self.body,
        }


def git(*args):
    return subprocess.run(["git", "-C", str(ROOT), *args], check=True, capture_output=True).stdout


def baseline_files(ref):
    return [p for p in git("ls-tree", "-r", "--name-only", "-z", ref).decode().split("\0") if p]


def is_page(path):
    return path.endswith(".html") and not path.startswith(PAGE_DIRS_EXCLUDED) and path not in VERIFICATION_PAGES


def show(lines):
    return [l if isinstance(l, str) else repr(l) for l in lines]


def diff(old, new, limit=40):
    out = list(difflib.unified_diff(show(old), show(new), "main", "build", lineterm="", n=2))
    return out[:limit] + ([f"... {len(out) - limit} more lines"] if len(out) > limit else [])


def compare_pages(ref, dist, allow):
    results = {}
    for path in sorted(filter(is_page, baseline_files(ref))):
        built = dist / path
        if not built.exists():
            results[path] = {"missing": ["file not built"]}
            continue
        old = Page(git("show", f"{ref}:{path}").decode("utf-8")).facets()
        new = Page(built.read_text("utf-8")).facets()
        for rule in allow:
            if rule["pages"] == "*" or path in rule["pages"]:
                expected_gone = json.loads(json.dumps(rule["removed"]))
                old[rule["facet"]] = [x for x in old[rule["facet"]] if json.loads(json.dumps(x)) != expected_gone]
        problems = {}
        for facet in old:
            if old[facet] != new[facet]:
                problems[facet] = diff(old[facet], new[facet])
        results[path] = problems
    return results


def sitemap_entries(xml):
    tree = ET.fromstring(xml)
    return [
        tuple((child.tag.split("}")[1], (child.text or "").strip()) for child in url)
        for url in tree.findall("{*}url")
    ]


def compare_static(ref, dist):
    problems = []
    for path in baseline_files(ref):
        if is_page(path) or path in STATIC_EXCLUDE:
            continue
        built = dist / path
        if not built.exists():
            problems.append(f"missing: {path}")
            continue
        old = hashlib.sha256(git("show", f"{ref}:{path}")).hexdigest()
        if hashlib.sha256(built.read_bytes()).hexdigest() != old:
            problems.append(f"hash differs: {path}")
    return problems


def main():
    ref = sys.argv[1]
    dist = Path(sys.argv[2] if len(sys.argv) > 2 else ROOT / "dist").resolve()
    allow = json.loads((ROOT / "scripts" / "compare-allowlist.json").read_text())
    pages = compare_pages(ref, dist, allow)
    facets = list(Page("").facets()) + ["missing"]
    failed = 0
    for path, problems in pages.items():
        for facet, lines in problems.items():
            failed += 1
            print(f"\n### {path} [{facet}]")
            print("\n".join(lines))

    old_map = git("show", f"{ref}:sitemap.xml")
    new_map = (dist / "sitemap.xml").read_bytes()
    old_entries, new_entries = sitemap_entries(old_map), sitemap_entries(new_map)
    same_order = old_entries == new_entries
    old_entries, new_entries = sorted(old_entries), sorted(new_entries)
    static = compare_static(ref, dist)
    for line in static:
        print(line)
    if old_entries != new_entries:
        print("\n### sitemap.xml")
        print("\n".join(diff(old_entries, new_entries)))

    print(f"\nBaseline {ref}: {len(pages)} pages, dist {dist}")
    print("| Facet | Pages with differences |")
    print("| --- | --- |")
    for facet in facets:
        count = sum(facet in p for p in pages.values())
        print(f"| {facet} | {count} |")
    print(f"| sitemap entries ({len(old_entries)} in main, {len(new_entries)} in build) | {int(old_entries != new_entries)} |")
    print(f"| sitemap.xml same order (not required) | {'yes' if same_order else 'no'} |")
    print(f"| sitemap.xml byte-identical (not required) | {'yes' if old_map == new_map else 'no'} |")
    print(f"| static files missing or with another hash | {len(static)} |")
    for rule in allow:
        print(f"Allowed in {rule['pages']} [{rule['facet']}]: {rule['reason']}")
    sys.exit(1 if failed or static or old_entries != new_entries else 0)


if __name__ == "__main__":
    main()
