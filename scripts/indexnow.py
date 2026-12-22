"""Submit the canonical portfolio URLs only after the exact commit is public."""
import argparse
import json
from html.parser import HTMLParser
import re
import time
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener
from urllib.error import HTTPError, URLError
import xml.etree.ElementTree as ET

ORIGIN = "https://diogo-andrade.org"
HOST = "diogo-andrade.org"
KEY = "61234eae01492436ee72c600ecec2703"
KEY_URL = f"{ORIGIN}/{KEY}.txt"
MARKER = f"{ORIGIN}/indexnow-deployment.txt"
SITEMAP = f"{ORIGIN}/sitemap.xml"
ENDPOINT = "https://api.indexnow.org/indexnow"
ROOT = Path(__file__).resolve().parents[1]
NS = "{http://www.sitemaps.org/schemas/sitemap/0.9}"


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


OPENER = build_opener(NoRedirect())


def read(url):
    request = Request(url, headers={
        "User-Agent": "DiogoPortfolio-IndexNow/1.0",
        "Cache-Control": "no-cache",
    })
    with OPENER.open(request, timeout=15) as response:
        if response.status != 200:
            raise ValueError(f"{url}: unexpected HTTP {response.status}")
        return response.read()


def urls(xml):
    root = ET.fromstring(xml)
    if root.tag != NS + "urlset":
        raise ValueError("Expected a sitemap urlset")
    result = []
    for element in root.findall(NS + "url"):
        loc = element.findtext(NS + "loc", "").strip()
        parsed = urlsplit(loc)
        if (parsed.scheme != "https" or parsed.netloc != HOST
                or parsed.query or parsed.fragment
                or not re.fullmatch(r"/(?:[A-Za-z0-9_-]+/)*", parsed.path)):
            raise ValueError(f"Unexpected URL in sitemap: {loc}")
        if loc not in result:
            result.append(loc)
    if not result or len(result) > 10000:
        raise ValueError("Invalid sitemap size")
    return result


class Canonical(HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls = []

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if tag == "link" and "canonical" in (values.get("rel") or "").lower().split():
            self.urls.append(values.get("href"))


def verify_page(url):
    parser = Canonical()
    parser.feed(read(url).decode("utf-8"))
    if parser.urls != [url]:
        raise ValueError(f"{url}: unexpected canonical link")


def production_sha():
    return read(MARKER).decode("ascii").strip()


def wait_for_deployment(expected, attempts=60, interval=15):
    for attempt in range(attempts):
        try:
            if production_sha() == expected:
                return
        except (HTTPError, URLError, TimeoutError, UnicodeError, ValueError):
            pass
        if attempt + 1 < attempts:
            time.sleep(interval)
    raise RuntimeError("The exact commit is not live on production; no URL submitted")


def prepare(expected):
    if not re.fullmatch(r"[a-f0-9]{40}", expected):
        raise ValueError("Expected full commit SHA")
    wait_for_deployment(expected)
    if read(KEY_URL).decode("utf-8").strip() != KEY:
        raise ValueError("Public IndexNow key does not match")
    local = urls((ROOT / "public/sitemap.xml").read_bytes())
    live = urls(read(SITEMAP))
    if set(local) != set(live):
        raise ValueError("Live sitemap differs from deployed commit")
    # Avoid announcing stale or redirected sitemap entries.
    for url in live:
        verify_page(url)
    if production_sha() != expected:
        raise RuntimeError("Production moved during verification")
    return {"host": HOST, "key": KEY, "keyLocation": KEY_URL, "urlList": live}


def submit(payload):
    request = Request(ENDPOINT, data=json.dumps(payload).encode(),
                      headers={"Content-Type": "application/json; charset=utf-8",
                               "User-Agent": "DiogoPortfolio-IndexNow/1.0"},
                      method="POST")
    with OPENER.open(request, timeout=30) as response:
        if response.status not in (200, 202):
            raise RuntimeError(f"Unexpected IndexNow response: {response.status}")
        return response.status


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--commit", required=True)
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    payload = prepare(args.commit)
    print(f"Verified {len(payload['urlList'])} public canonical URLs:")
    print("\n".join(payload["urlList"]))
    if not args.dry_run:
        status = submit(payload)
        print(f"IndexNow accepted the notification (HTTP {status}); indexing is not guaranteed.")


if __name__ == "__main__":
    main()
