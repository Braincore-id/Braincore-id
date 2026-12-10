import json
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from urllib.parse import parse_qs, urlparse
from urllib.request import urlopen
from urllib.robotparser import RobotFileParser


CANONICAL_URL = "https://braincore.id/fde"


class Document(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.anchors = []
        self.canonicals = []
        self.metadata = {}
        self.structured_data = []
        self.in_json_ld = False
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if tag == "a" and "href" in attributes:
            self.anchors.append(attributes)
        elif tag == "link" and attributes.get("rel") == "canonical":
            self.canonicals.append(attributes["href"])
        elif tag == "meta" and "name" in attributes:
            self.metadata[attributes["name"]] = attributes["content"]
        elif tag == "script" and attributes.get("type") == "application/ld+json":
            self.in_json_ld = True

    def handle_data(self, data):
        if self.in_json_ld:
            self.structured_data.append(json.loads(data))

    def handle_endtag(self, tag):
        if tag == "script":
            self.in_json_ld = False


def fetch(base_url, path):
    url = base_url.rstrip("/") + path
    with urlopen(url, timeout=10) as response:
        assert response.status == 200, url
        assert urlparse(response.url).path == path, response.url
        return response.read().decode("utf-8")


def whatsapp_query(href):
    url = urlparse(href)
    assert (url.scheme, url.netloc, url.path) == ("https", "api.whatsapp.com", "/send"), href
    return parse_qs(url.query)


def check(base_url):
    html = fetch(base_url, "/fde")
    page = Document(html)
    home = Document(fetch(base_url, "/"))

    assert '<h1 id="fde-title">Forward Deployed Engineering</h1>' in html, "FDE-001"
    assert page.canonicals == [CANONICAL_URL], "FDE-002"
    sitemap = ET.fromstring(fetch(base_url, "/sitemap.xml"))
    assert [loc.text for loc in sitemap.findall(".//{*}loc")].count(CANONICAL_URL) == 1, "FDE-002"
    assert any(anchor["href"] == "/fde" for anchor in home.anchors), "FDE-003"

    contact_links = Document(fetch(base_url, "/consultation")).anchors
    published_numbers = {
        number
        for anchor in contact_links
        if anchor["href"].startswith("https://api.whatsapp.com/send?")
        for number in whatsapp_query(anchor["href"]).get("phone", [])
    }
    calls_to_action = [anchor for anchor in page.anchors if "fde-cta" in anchor.get("class", "").split()]
    assert len(calls_to_action) == 2, "FDE-004"
    for anchor in calls_to_action:
        query = whatsapp_query(anchor["href"])
        assert query["phone"][0] in published_numbers, "FDE-004 phone"
        assert "(FDE)" in query["text"][0], "FDE-004 message"

    assert "<h3>Implementasi AI</h3>" in html, "FDE-006"
    assert "<h3>Software engineering</h3>" in html, "FDE-006"
    assert "Forward Deployed Engineering (FDE) adalah" in html, "FDE-007"
    assert page.metadata["description"].strip(), "FDE-007 description"
    assert "noindex" not in page.metadata.get("robots", "").lower(), "FDE-007 robots meta"
    graph = {item["@type"]: item for item in page.structured_data[0]["@graph"]}
    assert graph["Service"]["url"] == CANONICAL_URL, "FDE-007 Service URL"
    assert graph["Service"]["provider"]["@id"] == "https://braincore.id/#organization", "FDE-007 provider"
    assert graph["BreadcrumbList"]["itemListElement"][-1]["item"] == CANONICAL_URL, "FDE-007 breadcrumb"

    assert f"({CANONICAL_URL})" in fetch(base_url, "/llms.txt"), "FDE-008 llms.txt"
    robots = RobotFileParser()
    robots.parse(fetch(base_url, "/robots.txt").splitlines())
    for crawler in ("Googlebot", "bingbot", "OAI-SearchBot"):
        assert robots.can_fetch(crawler, CANONICAL_URL), f"FDE-008 {crawler}"

    print("PASS FDE-001–004 and FDE-006–008. Check FDE-005 in a browser.")


if __name__ == "__main__":
    check(sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8888")
