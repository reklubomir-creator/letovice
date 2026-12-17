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
          const button=document.querySelector('#credits #gpsBadge')
          const badge=button.getBoundingClientRect()
          const version=document.querySelector('#about').getBoundingClientRect()
          const nav=document.querySelector('#shortcuts').getBoundingClientRect()
          button.click()
          return {width:innerWidth, height:innerHeight, gap:badge.top-nav.bottom,
                  label:button.innerText, inline:badge.left>=version.right && badge.right<=innerWidth &&
                  badge.bottom<=innerHeight && Math.abs(version.top-badge.top)<3}
        """)
        print("GPS mobile layout", metrics)
        assert metrics["label"] == "GPS" and metrics["inline"] and metrics["gap"] >= 0
        # A fresh packet for the region suffices. No local vehicle is required overnight.
        for _ in range(40):
            status = evaluate("return document.querySelector('.gps-status')?.innerText || ''")
            if 'Přijímám data IDS JMK' in status:
                time.sleep(2)
                indicator = evaluate("""
                  const badge=document.querySelector('#gpsBadge')
                  return {live:badge.dataset.live, theme:document.documentElement.dataset.theme,
                          color:getComputedStyle(badge,'::after').backgroundColor}
                """)
                expected_color = "rgb(17, 132, 70)" if indicator["theme"] == "light" else "rgb(69, 225, 138)"
                assert indicator["live"] == "yes" and indicator["color"] == expected_color, indicator
                print("KORDIS", evaluate("return document.querySelector('.gps-status').innerText"))
                detail = evaluate("""
                  const row=document.querySelector('.transit-row .delay.ontime,.transit-row .delay.late') ||
                            document.querySelector('.transit-row .delay')
                  if(!row)return null
                  row.closest('button').click()
                  const panel=document.querySelector('#panel')
                  return {headers:[...panel.querySelectorAll('thead th')].map(e=>e.innerText),
                          stops:panel.querySelectorAll('tbody tr').length,
                          overflow:panel.scrollWidth-panel.clientWidth}
                """)
                print("Timetable mobile", detail)
                if detail:
                    assert detail["headers"] == ["Zastávka", "Plán", "Odhad"]
                    assert detail["stops"] and detail["overflow"] <= 1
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
