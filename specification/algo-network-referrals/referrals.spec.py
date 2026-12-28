import sys
from collections import defaultdict
from html.parser import HTMLParser
from urllib.parse import parse_qs, urlsplit
from urllib.request import urlopen


class ReferralPage(HTMLParser):
    def __init__(self, base, path):
        super().__init__()
        self.sections = []
        self.links = defaultdict(list)
        self.region = None
        with urlopen(base.rstrip("/") + path, timeout=10) as response:
            self.feed(response.read().decode("utf-8"))

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == "section":
            self.region = attrs.get("aria-labelledby", attrs.get("id"))
            self.sections.append(self.region)
        elif tag == "footer":
            self.region = "footer"
        elif tag == "a" and "href" in attrs:
            self.links[self.region].append(urlsplit(attrs["href"]))

    def handle_endtag(self, tag):
        if tag in ("section", "footer"):
            self.region = None


def check_destinations(links, destinations, placement):
    assert [(link.netloc, link.path) for link in links] == destinations, placement
    for link in links:
        assert link.scheme == "https", link.geturl()
        assert parse_qs(link.query) == {
            "utm_source": ["braincore.id"],
            "utm_medium": ["referral"],
            "utm_campaign": ["algo_network"],
            "utm_content": [placement],
        }, link.geturl()


def check(base):
    home = ReferralPage(base, "/")
    fde = ReferralPage(base, "/fde")
    assert home.sections[home.sections.index("services-title") + 1] == "algo-network-title", "REF-001"
    check_destinations(home.links["algo-network-title"], [
        ("orvix.id", "/ai-gateway"),
        ("omniflow.id", "/id"),
        ("revolta.id", "/"),
        ("bizzagi.com", "/"),
        ("megalogic.id", "/"),
        ("ironline.id", "/id"),
    ], "home_services")

    assert fde.sections[fde.sections.index("diskusi-proyek") + 1] == "fde-related-title", "REF-002"
    assert sum(
        link.netloc == "api.whatsapp.com"
        for region in ("fde-title", "diskusi-proyek")
        for link in fde.links[region]
    ) == 2, "REF-002 WhatsApp"
    check_destinations(fde.links["fde-related-title"], [
        ("orvix.id", "/ai-gateway"),
        ("omniflow.id", "/id"),
        ("revolta.id", "/services/server-cloud"),
    ], "fde_related")

    for page, location in ((home, "home_footer"), (fde, "fde_footer")):
        parent = [link for link in page.links["footer"] if link.netloc == "algonetwork.id"]
        check_destinations(parent, [("algonetwork.id", "/")], location)

    print("PASS REF-001 to REF-004. Check REF-005 in a browser.")


if __name__ == "__main__":
    check(sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8888")
