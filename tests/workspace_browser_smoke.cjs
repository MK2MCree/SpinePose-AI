// UI regression only: every request is served locally or from synthetic fixtures.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const { chromium } = require(require.resolve('playwright', { paths: [path.join(root, 'site'), root] }));
const image = 'data:image/svg+xml;base64,' + Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000"><rect width="800" height="1000" fill="#292536"/><path d="M400 80Q320 300 420 500T400 920" fill="none" stroke="#bbb3cc" stroke-width="35"/><text x="45" y="60" fill="white" font-size="24">Synthetic UI fixture</text></svg>').toString('base64');
const secondImage = 'data:image/svg+xml;base64,' + Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000"><rect width="800" height="1000" fill="#151923"/><text x="45" y="60" fill="white" font-size="24">Synthetic comparison fixture</text></svg>').toString('base64');

(async () => {
    const out = path.join(root, '.analysis_tmp', 'workspace-ui-qa');
    fs.mkdirSync(out, { recursive: true });
    const chromeCandidates = process.platform === 'win32' ? [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA].filter(Boolean).map(dir => path.join(dir, 'Google', 'Chrome', 'Application', 'chrome.exe')) : [];
    const executablePath = process.env.BROWSER_EXECUTABLE_PATH || chromeCandidates.find(file => fs.existsSync(file));
    const browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
    try {
        for (const width of [390, 768, 1440]) {
            const context = await browser.newContext({ viewport: { width, height: 900 }, hasTouch: true });
            const page = await context.newPage();
            const errors = [], requests = [];
            page.on('pageerror', error => errors.push(error.message));
            await page.route('**/*', async route => {
                const url = new URL(route.request().url());
                if (url.origin !== 'http://workspace.test') return route.abort();
                if (url.pathname === '/auth.js') return route.fulfill({ contentType: 'application/javascript', body: 'window.MindSpineAuth={requireUser:async()=>true};' });
                if (url.pathname === '/case-context.js') return route.fulfill({ contentType: 'application/javascript', body: '' });
                if (url.pathname.startsWith('/api/')) {
                    requests.push({ path: url.pathname, body: route.request().postData() });
                    const payload = { code: 200, service: { ready: false } };
                    if (url.pathname === '/api/upload') Object.assign(payload, { id: 'fixture-dicom', preview_b64: image, dicom_info: { wl: 40, ww: 200, min_v: 0, max_v: 500, auto_scale: 1.5 } });
                    if (url.pathname === '/api/xray') Object.assign(payload, { main_img_b64: image, sub_img_b64: secondImage, detected: true, angles: { LL: 42 }, slips: [] });
                    if (url.pathname === '/api/windowing') Object.assign(payload, { main_img_b64: image });
                    return route.fulfill({ json: payload });
                }
                const file = path.resolve(root, 'web', '.' + url.pathname);
                if (!file.startsWith(path.join(root, 'web') + path.sep) || !fs.existsSync(file)) return route.fulfill({ status: 404, body: '' });
                return route.fulfill({ path: file });
            });
            await page.goto('http://workspace.test/workspace.html');
            await page.waitForFunction(() => typeof window.resetPanZoom === 'function');
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
            await page.screenshot({ path: path.join(out, `empty-${width}.png`) });
            const openSettings = async () => { if (width <= 960) await page.locator('#workspace-settings-toggle').click(); };
            const closeSettings = async () => { if (width <= 960) await page.locator('#workspace-settings-close').click(); };
            if (width <= 960) {
                await openSettings();
                assert.equal(await page.locator('#workspace-settings').getAttribute('aria-modal'), 'true');
                await page.keyboard.press('Shift+Tab');
                assert.equal(await page.evaluate(() => document.getElementById('workspace-settings').contains(document.activeElement)), true);
                await page.keyboard.press('Escape');
                assert.equal(await page.locator('#workspace-settings-toggle').evaluate(el => el === document.activeElement), true);
                assert.equal(await page.locator('#workspace-settings').evaluate(el => el.inert), true);
            }
            const chooser = page.waitForEvent('filechooser');
            await page.locator('[data-proxy-import="single"]').click();
            await (await chooser).setFiles({ name: 'synthetic.dcm', mimeType: 'application/dicom', buffer: Buffer.from('UI fixture, no patient data') });
            await page.locator('#placeholder-text').waitFor({ state: 'hidden' });
            await openSettings();
            await page.locator('#dicom-settings').waitFor({ state: 'visible' });
            await page.locator('#wl-slider').focus();
            await page.keyboard.press('ArrowRight');
            await page.waitForFunction(() => document.getElementById('main-image-label').textContent === '窗宽窗位调整结果');
            await page.locator('#btn-run-xray').click();
            await page.waitForFunction(() => document.getElementById('val-ll').textContent.includes('42'));
            await page.locator('#btn-mirror').click();
            await page.locator('#btn-swap-images').click();
            assert.equal(await page.locator('#main-image').getAttribute('src'), secondImage);
            await closeSettings();
            await page.locator('#workspace-zoom-in').click();
            assert.equal(await page.locator('#workspace-zoom-value').textContent(), '110%');
            const canvas = page.locator('#image-container');
            await canvas.focus();
            await page.keyboard.press('ArrowRight');
            await page.keyboard.press('+');
            assert.equal(await page.locator('#workspace-zoom-value').textContent(), '121%');
            await page.keyboard.press('0');
            assert.equal(await page.locator('#workspace-zoom-value').textContent(), '100%');
            assert.match(await page.locator('#image-wrapper').getAttribute('style'), /scaleX\(-1\)/);
            const box = await canvas.boundingBox();
            await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
            await page.mouse.down();
            await page.mouse.move(box.x + box.width / 2 + 30, box.y + box.height / 2 + 20);
            await page.mouse.up();
            assert.match(await page.locator('#image-wrapper').getAttribute('style'), /translate\(30px, 20px\)/);
            await page.locator('#workspace-view-reset').click();
            // Real browser touch pipeline: this produces Pointer Events, not synthetic DOM handlers.
            const session = await context.newCDPSession(page);
            const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
            await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: cx - 30, y: cy, id: 1 }, { x: cx + 30, y: cy, id: 2 }] });
            await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: cx - 60, y: cy, id: 1 }, { x: cx + 60, y: cy, id: 2 }] });
            await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
            assert.equal(await page.locator('#workspace-zoom-value').textContent(), '200%');
            await page.locator('#workspace-view-reset').click();
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
            const imageBounds = await page.locator('#main-image').boundingBox();
            assert.ok(imageBounds.width <= box.width / 2 + 1 && imageBounds.height <= box.height + 1);
            await page.screenshot({ path: path.join(out, `comparison-${width}.png`) });
            await openSettings();
            await page.screenshot({ path: path.join(out, `settings-${width}.png`) });
            await closeSettings();
            await page.locator('#tab-xray').focus();
            await page.keyboard.press(width <= 960 ? 'ArrowRight' : 'ArrowDown');
            assert.equal(await page.locator('#tab-rgb').getAttribute('aria-selected'), 'true');
            assert.equal(await page.locator('#tab-xray').getAttribute('tabindex'), '-1');
            // Existing batch selection remains reachable within the responsive drawer.
            await page.evaluate(({ image, secondImage }) => {
                app.rgbBatchJob = { items: [{ status: 'success', filename: 'synthetic-batch.png', crop_url: image, detected_url: secondImage, bbox_confidence: 0.9 }] };
                app.renderRGBBatchList();
            }, { image, secondImage });
            await openSettings();
            await page.locator('[data-rgb-batch-index="0"]').click();
            assert.equal(await page.locator('#main-image-label').textContent(), '自动裁剪结果');
            await closeSettings();
            assert.ok(requests.some(request => request.path === '/api/upload'));
            assert.ok(requests.some(request => request.path === '/api/windowing' && JSON.parse(request.body).id === 'fixture-dicom'));
            assert.ok(requests.some(request => request.path === '/api/xray' && JSON.parse(request.body).id === 'fixture-dicom'));
            assert.deepEqual(errors, []);
            console.log(JSON.stringify({ width, overflow: false, drawerKeyboard: width <= 960, uploadDicom: true, windowing: true, xrayComparison: true, pointerPinch: true, batchSelection: true, errors }));
            await context.close();
        }
    } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
