"""Optional check of the built map in mobile Chrome, with real public data."""
import json
import subprocess
import time
from urllib.request import Request, urlopen


def driver(path, data=None, method=None):
    payload = None if data is None else json.dumps(data).encode()
    request = Request("http://127.0.0.1:9515" + path, payload,
                      {"Content-Type": "application/json"}, method=method)
    with urlopen(request, timeout=15) as response:
        return json.load(response)["value"]


def check():
    for _ in range(25):
        try:
            if driver("/status")["ready"]:
                break
        except OSError:
            time.sleep(.2)
    options = {"args": ["--headless", "--disable-dev-shm-usage"],
               "mobileEmulation": {"deviceMetrics": {"width": 353, "height": 628, "pixelRatio": 2}}}
    session = driver("/session", {"capabilities": {"alwaysMatch": {"goog:chromeOptions": options}}})
    base = "/session/" + session["sessionId"]

    def evaluate(script):
        return driver(base + "/execute/sync", {"script": script, "args": []})

    try:
        driver(base + "/url", {"url": "http://127.0.0.1:8117/"})
        for _ in range(30):
            if evaluate("return !!document.querySelector('#gpsBadge') && document.querySelector('#loading').hidden"):
                break
            time.sleep(.5)
        metrics = evaluate("""
          const badge=document.querySelector('#gpsBadge').getBoundingClientRect()
          const nav=document.querySelector('#shortcuts').getBoundingClientRect()
          document.querySelector('#transit').click()
          return {width:innerWidth, height:innerHeight, gap:nav.top-badge.bottom}
        """)
        print("GPS mobile layout", metrics)
        assert metrics["gap"] >= 0, "GPS label overlaps the shortcuts"
        # A fresh packet for the region suffices. No local vehicle is required overnight.
        for _ in range(40):
            status = evaluate("return document.querySelector('.gps-status')?.innerText || ''")
            if 'Přijímám data IDS JMK' in status:
                time.sleep(2)
                print("KORDIS", evaluate("return document.querySelector('.gps-status').innerText"))
                return
            time.sleep(1)
        raise RuntimeError("No current data from KORDIS: " + status)
    finally:
        driver(base, method="DELETE")


if __name__ == "__main__":
    with subprocess.Popen(["python3", "-m", "http.server", "8117", "--bind", "127.0.0.1",
                           "--directory", "dist"], stderr=subprocess.DEVNULL) as server:
        try:
            with subprocess.Popen(["chromedriver", "--port=9515"]) as chrome:
                try:
                    check()
                finally:
                    chrome.terminate()
        finally:
            server.terminate()
