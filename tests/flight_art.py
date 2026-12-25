"""Exercise all three flights and the editor on a static or Node host."""
import os
import sys
from playwright.sync_api import sync_playwright

URL = os.getenv("SPOOLWING_URL", "http://127.0.0.1:4173/")
VIEWS = {
    "phone": (390, 844),
    "landscape": (844, 390),
    "tablet": (1024, 768),
    "portrait": (768, 1024),
    "desktop": (1366, 768),
}


def check(browser, name):
    width, height = VIEWS[name]
    touch = name != "desktop"
    page = browser.new_page(
        viewport={"width": width, "height": height}, is_mobile=touch, has_touch=touch
    )
    page.set_default_timeout(35000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)

    def hit(action):
        button = page.locator(f'button[data-do="{action}"]:visible').last
        if touch:
            button.tap()
        else:
            button.click()

    def screen(expected):
        page.locator("#game." + expected).wait_for()
        overflow = page.locator("button:visible").evaluate_all("""buttons => buttons.filter(b=>{
          const r=b.getBoundingClientRect();
          return r.left < -1 || r.top < -1 || r.bottom > innerHeight + 1 ||
                 r.right > innerWidth + 1 || b.scrollWidth > b.clientWidth + 2;
        }).map(b=>b.dataset.do)""")
        assert not overflow, (name, expected, overflow)

    def view(route):
        screen("flight")
        asset = route + ("tall" if width/height <= 0.9 else "") + ".webp"
        image = page.locator("#backdrop").evaluate("e=>getComputedStyle(e).backgroundImage")
        assert asset in image, (name, image, asset)
        page.wait_for_function(
            """file => performance.getEntriesByType("resource").some(r=>r.name.endsWith(file))""",
            arg=asset,
        )
        page.wait_for_function("document.querySelector('#score').textContent.length > 0")
        assert page.locator("#world").evaluate("e=>!!e.getContext('webgl2')"), name
        print(name, route, asset, "OK", flush=True)
        hit("pause")
        hit("return")

    try:
        assert page.goto(URL+"spoolwing.html", timeout=90000).status == 200
        screen("start")
        hit("guest")
        screen("harbour")
        hit("courier")
        screen("courier")
        hit("wear")
        hit("explore")
        screen("explore")
        for index, route in enumerate(("beacon", "relay", "treasure")):
            hit("game" + str(index))
            if index == 1:
                hit("local")
            if index == 2:
                hit("treasure")
            view(route)
            screen("explore")
        hit("back")
        hit("island")
        screen("island")
        hit("back")
        hit("studio")
        screen("studio")
        hit("test")
        view("beacon")
        screen("studio")
        assert not errors, errors
        print(name, "PASS", flush=True)
    finally:
        page.close()


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=os.getenv("CHROMIUM_PATH"),
            args=["--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--use-gl=angle", "--ignore-gpu-blocklist"],
            proxy={"server": os.environ["HTTPS_PROXY"]} if URL.startswith("https:") and os.getenv("HTTPS_PROXY") else None,
        )
        for device in sys.argv[1:] or VIEWS:
            check(browser, device)
        browser.close()
