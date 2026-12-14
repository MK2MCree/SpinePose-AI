// Run with node tests/reader_flow_browser.cjs and site Playwright installed.
// All requests stay local. API responses and file uploads are synthetic.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const web = path.join(root, "web");
const { chromium } = require(require.resolve("playwright", { paths: [path.join(root, "site"), root] }));
const out = path.join(root, ".analysis_tmp", "reader-qa");
const origin = "http://reader.test";
const mock = (color) => "data:image/svg+xml;base64," + Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1050" width="900" height="1050">
        <rect width="900" height="1050" fill="#121314"/>
        <path d="M360 190Q280 315 430 560T400 870" fill="none" stroke="#797a7c" stroke-width="102" stroke-dasharray="87,20"/>
        <path d="M360 190Q280 315 430 560T400 870" fill="none" stroke="${color}" stroke-width="6"/>
    </svg>`).toString("base64");
const source = mock("none");
const marked = mock("#cdeffc");

async function exercise(browser, width) {
    const mobile = width <= 960;
    const page = await browser.newPage({ viewport: { width, height: mobile ? 844 : 900 }, hasTouch: true });
    page.setDefaultTimeout(4500);
    const errors = [];
    const requests = [];
    const ctrl = (selector) => page.locator(selector);
    const click = (selector) => ctrl(selector).click();
    const shot = async (name) => {
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), name);
        await page.screenshot({ animations: "disabled", path: path.join(out, `${name}-${width}.png`) });
    };
    const openPane = async () => { if (mobile) await click("#workspace-settings-toggle"); };
    const closePane = async () => { if (mobile) await click("#workspace-settings-close"); };
    const pick = async (selector, name = "synthetic.dcm") => {
        const chooser = page.waitForEvent("filechooser");
        await click(selector);
        await (await chooser).setFiles({ name, mimeType: name.endsWith(".dcm") ? "application/dicom" : "image/svg+xml",
            buffer: Buffer.from(source.split(",")[1], "base64") });
    };
    page.on("pageerror", (error) => errors.push(error.message));
    await page.route("**/*", async (route) => {
        const req = route.request();
        const url = new URL(req.url());
        if (url.origin !== origin) return route.abort();
        if (url.pathname === "/auth.js") return route.fulfill({ contentType: "application/javascript",
            body: "window.MindSpineAuth={requireUser:async()=>true};" });
        if (url.pathname.startsWith("/api/")) {
            requests.push({ url, body: req.postData() });
            const image = { main_img_b64: marked, sub_img_b64: source };
            const payload = { code: 200, service: { ready: false } };
            switch (url.pathname) {
                case "/api/upload":
                    Object.assign(payload, { id: "synthetic", preview_b64: source,
                        dicom_info: { wl: 40, ww: 200, min_v: 0, max_v: 500, auto_scale: 2.25 } });
                    break;
                case "/api/xray":
                case "/api/pseudoct/loop_to_xray":
                    Object.assign(payload, image, { detected: true, angles: { LL: 42, SSA: 31.4, HARRISON_A: 15, LCI: 4.8 },
                        slips: [{ segment: "A", distance: 2 }], calibration: { calibrated: false } });
                    break;
                case "/api/rgb": Object.assign(payload, image, { rgb_metrics: { box: [0, 0, 10, 10] } }); break;
                case "/api/crop": Object.assign(payload, image); break;
                case "/api/pseudoct/single": payload.item = { generated_url: source, display_input_url: source }; break;
                case "/api/export_pdf": return route.fulfill({ contentType: "application/pdf", body: "%PDF-1.0\n%%EOF" });
            }
            return route.fulfill({ json: payload });
        }
        const file = path.resolve(web, "." + url.pathname);
        if (!file.startsWith(web + path.sep) || !fs.existsSync(file)) return route.fulfill({ status: 404 });
        return route.fulfill({ path: file });
    });

    await page.goto(origin + "/personal-workspace.html?demo=1");
    await ctrl("#demo-personal-reveal").waitFor();
    await shot("personal-demo");
    await click("#demo-personal-reveal");
    await ctrl("#personal-archive").waitFor();
    await click("#personal-view-toggle");
    assert.match(await ctrl("#personal-sub-label").innerText(), /算法生成/);
    await click("#personal-more");
    await click("[data-mode=rgb]");
    assert.ok(await ctrl("#personal-dr-summary").isHidden());
    assert.deepEqual(requests, []);

    await page.goto(origin + "/personal-workspace.html?case_id=example");
    await shot("personal-empty");
    await click("#tab-personal-dr");
    await pick("#btn-personal-dr-import");
    await ctrl("#btn-personal-dr-analyze").waitFor();
    await shot("personal-picked");
    await click("#btn-personal-dr-analyze");
    await ctrl("#personal-archive").waitFor();
    assert.equal(await ctrl("#personal-val-ll").innerText(), "42°");
    assert.equal(await ctrl("#personal-val-lci").innerText(), "未测量");
    assert.equal(JSON.parse(requests.find(r => r.url.pathname === "/api/xray").body).scale, 2.25);
    assert.equal(JSON.parse(requests.find(r => r.url.pathname.endsWith("/entries")).body).case_id, "example");
    await shot("personal-done");
    await click("#tab-personal-rgb");
    assert.ok(await ctrl("#personal-dr-summary").isHidden());
    assert.ok(await ctrl("#personal-image-grid").isHidden());
    await pick("#btn-personal-rgb-import", "synthetic.svg");
    await click("#btn-personal-rgb-analyze");
    await ctrl("#personal-archive").waitFor();
    assert.equal(await ctrl("#personal-val-lci").innerText(), "未测量");
    assert.match(await ctrl("#personal-main-label").innerText(), /类 DR/);
    assert.ok(requests.some(r => r.url.pathname === "/api/pseudoct/loop_to_xray"));
    await click("#tab-personal-dr");
    assert.ok(await ctrl("#personal-dr-summary").isHidden());

    await page.goto(origin + "/workspace.html?case_id=example");
    await page.waitForFunction(() => typeof window.resetPanZoom === "function");
    await pick("[data-proxy-import=single]");
    await ctrl("#placeholder-text").waitFor({ state: "hidden" });
    await openPane();
    await click("#btn-run-xray");
    await ctrl("#reader-footer").waitFor();
    await page.waitForFunction((mode) => document.querySelector("#image-wrapper").dataset.layout === mode,
        width >= 1120 ? "twin" : "compare");
    await closePane();
    await shot("workspace-default");
    await click("[data-view=source]");
    assert.ok(await ctrl("#main-image").isHidden());
    await click("[data-view=annot]");
    assert.ok(await ctrl("#sub-image").isHidden());
    await click("[data-view=compare]");
    await ctrl("#splitter").focus();
    await page.keyboard.press("ArrowRight");
    assert.ok(Number(await ctrl("#splitter").getAttribute("aria-valuenow")) > 34);
    const handle = await ctrl("#splitter").boundingBox();
    await page.mouse.move(handle.x + handle.width / 2, handle.y + handle.height / 2);
    await page.mouse.down();
    await page.mouse.move(handle.x + 100, handle.y + handle.height / 2);
    await page.mouse.up();
    assert.ok(Number(await ctrl("#splitter").getAttribute("aria-valuenow")) > 40);
    await click("#reader-adjust");
    await ctrl("#reader-contrast").press("ArrowRight");
    assert.match(await ctrl("#image-wrapper").getAttribute("style"), /--contrast: 101%/);
    await click("#reader-adjust-reset");
    await click("#reader-adjust");
    await openPane();
    await click("#reader-preview");
    assert.ok(await ctrl("#btn-export-pdf").isHidden());
    await click("#reader-go-check");
    assert.ok(await ctrl("#reader-confirm").isDisabled());
    await ctrl("#reader-check-image").check();
    assert.ok(await ctrl("#reader-confirm").isDisabled());
    await ctrl("#reader-check-scale").check();
    await click("#reader-confirm");
    await click("#reader-preview");
    await click("#btn-report-personal");
    assert.ok(await ctrl("#btn-report-ai").isDisabled());
    assert.doesNotMatch(await ctrl("#reader-report-metrics").innerText(), /LCI|mm/);
    await shot("report");
    const download = page.waitForEvent("download");
    await click("#btn-export-pdf");
    await download;
    assert.equal(requests.find(r => r.url.pathname === "/api/export_pdf").url.searchParams.has("use_ai"), false);
    await page.keyboard.press("Escape");
    await click("#reader-note-toggle");
    await ctrl("#reader-note-field").fill("synthetic test");
    await click("#reader-note-save");
    await click("#reader-preview");
    assert.ok(await ctrl("#btn-export-pdf").isHidden());
    await page.keyboard.press("Escape");
    await ctrl("#scale-input").fill("1.7");
    assert.ok(await ctrl("#reader-footer").isHidden());
    assert.deepEqual(errors, []);
    await page.close();
    console.log(`Reader and personal workflows verified at ${width}px`);
}

(async () => {
    fs.mkdirSync(out, { recursive: true });
    const candidates = [process.env.PROGRAMFILES, process.env["PROGRAMFILES(X86)"], process.env.LOCALAPPDATA]
        .filter(Boolean).map(d => path.join(d, "Google", "Chrome", "Application", "chrome.exe"));
    const executablePath = process.env.BROWSER_EXECUTABLE_PATH || candidates.find(file => fs.existsSync(file));
    const browser = await chromium.launch({ headless: true, executablePath });
    try {
        for (const width of [390, 1440, 768]) await exercise(browser, width);
    } finally {
        await browser.close();
    }
})().catch(error => { console.error(error); process.exitCode = 1; });
