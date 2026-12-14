/* Presentation state for the clinical reader. Images and requests are owned by app.js. */
window.ReaderWorkspace = (() => {
    "use strict";
    const el = id => document.getElementById(id);
    const modes = {
        xray: ["医生阅片", "X 光测算", "拖入 X 光或 DICOM 影像", "支持 DICOM、PNG、JPG 格式，或选择一个文件夹。"],
        rgb: ["体表照片", "RGB 检测", "拖入体表 RGB 照片", "选择单人、侧面、全身尽量完整的照片。"],
        pseudoct: ["X 光图生成", "生成工作区", "拖入体表照片生成类 DR 图", "生成结果仅为算法可视化，不可作为原始 X 光影像。"],
    };
    const descriptions = {
        ll: "测算字段 LL。可展开分段角度查看相邻节段的读数。",
        ss: "对应测算字段 SSA（兼容 SS），表示骶骨上缘相对水平面的倾角。",
        lca: "对应测算字段 Harrison A（兼容 LCA），表示椎体后缘切线角。",
        "ll-near": "近端节段 L3–L4，对应 LL_NEAR。",
        "ll-far": "远端节段 L4–L5，对应 LL_FAR。",
    };

    function mount(app) {
        const body = document.body;
        const wrapper = el("image-wrapper");
        const main = el("main-image");
        const sub = el("sub-image");
        const views = Array.from(document.querySelectorAll("[data-view]"));
        const viewport = matchMedia("(min-width: 1120px)");
        let pair = false, swapped = false, pickedView = false, timer;
        let checkedScope = null, checkingScope = null, reviewNote = "";
        const open = id => el("reader-" + id).showModal();
        const on = (id, fn) => el(id).addEventListener("click", fn);
        const setText = (id, value) => { el(id).textContent = value; };
        const label = id => el(id).textContent.trim();
        const measured = () => Boolean(app.hasMeasurement && app.currentImageId && app.mode === "xray");
        const isReviewed = () => measured() && checkedScope === app.reportScope();

        function menu(show) {
            el("reader-menu").setAttribute("aria-hidden", String(!show));
            for (const id of ["reader-menu-toggle", "reader-study"]) {
                el(id).setAttribute("aria-expanded", String(show));
            }
        }
        function closeAdjust() {
            el("adjustments").hidden = true;
            el("reader-adjust").setAttribute("aria-expanded", "false");
        }
        function resetAdjust() {
            for (const key of ["brightness", "contrast"]) {
                const input = el("reader-" + key);
                input.value = 100;
                input.dispatchEvent(new Event("input"));
            }
        }
        function setMode(mode) {
            body.dataset.mode = mode;
            setText("workspace-drop-title", modes[mode][2]);
            setText("workspace-drop-hint", modes[mode][3]);
            updateCaption();
            setHeading();
        }
        function setHeading() {
            const title = measured() ? "测量结果" : app.mode === "xray" ? "测算设置" : modes[app.mode][1];
            setText("reader-heading", title);
            setText("reader-mobile-title", app.mode === "xray" && app.currentImageId ? "设置与测算" : title);
            setText("reader-progress", measured() ? (isReviewed() ? "已核对" : "待复核") : "");
            setText("reader-check-toggle", isReviewed() ? "查看核对记录" : "核对结果");
            el("reader-footer").hidden = !measured();
            el("metrics-xray").hidden = !measured();
            body.classList.toggle("measured", measured());
            el("btn-run-xray").disabled = !app.currentImageId || app.staticDemo;
            setText("btn-run-xray", measured() ? "重新测算" : "运行智能测算");
        }
        function updateCaption() {
            const generated = app.currentImageOrigin === "generated";
            const title = generated ? "类 DR · 生成图" : modes[app.mode][0];
            const mirror = app.mirrorX < 0;
            setText("workspace-crumb-mode", title);
            setText("reader-caption", (mirror ? "已镜像 · " : "") + (app.currentImageFilename || modes[app.mode][1]));
            el("btn-mirror").setAttribute("aria-pressed", String(mirror));
            setText("reader-footnote", generated ? "生成图 · 非原始 X 光" : "仅供专业复核");
        }

        // Only the annotated image and its same-size, normalized input may be overlaid.
        function sameGeometry() {
            return pair && app.mode === "xray" && main.complete && sub.complete &&
                main.naturalWidth > 0 && main.naturalWidth === sub.naturalWidth && main.naturalHeight === sub.naturalHeight;
        }
        function setView(view) {
            const canCompare = sameGeometry();
            if (view === "compare" && !canCompare) view = "twin";
            if (!pair) view = "source";
            wrapper.dataset.layout = view;
            for (const button of views) {
                button.disabled = button.dataset.view === "compare" ? !canCompare :
                    !pair && button.dataset.view !== "source";
                button.setAttribute("aria-pressed", String(button.dataset.view === view));
            }
            app.viewer.fitImages();
        }
        function defaultView() {
            setView(pickedView ? wrapper.dataset.layout : viewport.matches ? "twin" : "compare");
        }
        function updateRoles() {
            const mainIsSource = !pair || swapped;
            el("main-image-card").classList.toggle("source", mainIsSource);
            el("sub-image-card").classList.toggle("source", !mainIsSource);
            main.alt = label("main-image-label");
            sub.alt = label("sub-image-label");
            const xray = app.mode === "xray";
            views[0].textContent = xray ? (app.currentImageOrigin === "generated" ? "生成图" : "原片") : "输入";
            views[1].textContent = xray ? "标注" : "结果";
        }
        function display(first, second, mainLabel, subLabel) {
            pair = Boolean(first && second);
            swapped = pickedView = false;
            body.classList.toggle("has-film", Boolean(first || second));
            el("reader-adjust").disabled = el("btn-mirror").disabled = el("btn-save-image").disabled = !first;
            el("btn-swap-images").disabled = !pair;
            el("reader-origin").textContent = [app.currentImageFilename, mainLabel, subLabel].filter(Boolean).join(" · ") || "尚未导入影像";
            if (pair && app.mode === "xray") {
                const generated = app.currentImageOrigin === "generated";
                const source = generated ? "生成图" : "原片";
                setText("sub-image-label", subLabel?.includes("已镜像") ? source + " · 已镜像" : source);
                setText("main-image-label", generated ? "生成图 · 标注" : "标注");
            }
            el("reader-adjust").classList.remove("edited");
            closeAdjust();
            resetAdjust();
            app.viewer.setSplit(34);
            app.viewer.reset();
            updateRoles();
            defaultView();
            updateCaption();
            setHeading();
        }
        function swap() {
            swapped = !swapped;
            pickedView = true;
            updateRoles();
            setView("twin");
        }
        function downloadTarget() {
            if (!pair) return main;
            if (wrapper.dataset.layout === "source") return swapped ? main : sub;
            if (wrapper.dataset.layout === "annot") return swapped ? sub : main;
            return main;
        }
        function status(message, tone) {
            const toast = el("status-bar").parentElement;
            toast.hidden = false;
            clearTimeout(timer);
            const warning = tone === "#EF4444" || tone === "#F59E0B";
            timer = setTimeout(() => { toast.hidden = true; }, warning ? 9000 : 4200);
            if (el("reader-report").open) setText("reader-report-status", message);
            if (el("workspace-settings").classList.contains("is-open")) {
                setText("reader-inline-status", message);
                el("reader-inline-status").classList.toggle("caution", warning);
            }
        }
        function measurements(angles, calibration) {
            setHeading();
            if (!angles) return;
            for (const key of ["ll", "ss", "lca"]) setText("mobile-" + key, label("val-" + key));
            const verified = calibration?.calibrated === true;
            setText("reader-scale-heading", verified ? "比例尺已核对" : "比例尺待标定");
            setText("reader-scale-caption", verified ? "DICOM · " + calibration.pixels_per_mm + " px/mm" : "已隐藏毫米值");
            document.querySelector(".rr-scroll").scrollTop = 0;
        }
        function retire() {
            reviewNote = "";
            checkingScope = checkedScope = null;
            if (app.currentImageId && pair && app.mode === "xray") {
                const input = swapped ? main : sub;
                app.updateDisplay(input.src, null, input.alt);
            }
            setText("reader-notes", "添加备注");
            setText("reader-inline-status", "");
            el("reader-note-field").value = "";
            for (const dialog of document.querySelectorAll("dialog[open]")) dialog.close();
            setHeading();
        }
        function check() {
            if (!measured()) return;
            checkingScope = app.reportScope();
            setText("reader-check-source", label("reader-origin"));
            setText("reader-check-basis", label("scale-basis"));
            el("reader-check-scale").checked = el("reader-check-image").checked = isReviewed();
            el("reader-confirm").disabled = !isReviewed();
            el("reader-undo").hidden = !isReviewed();
            open("check");
        }
        function audience() {
            const doctor = app.reportAudience === "doctor";
            el("btn-report-doctor").setAttribute("aria-pressed", String(doctor));
            el("btn-report-personal").setAttribute("aria-pressed", String(!doctor));
            el("reader-ai").hidden = doctor;
            const list = el("reader-report-metrics");
            list.replaceChildren();
            for (const [k, description] of [
                ["ll", "腰椎前凸角"], ["ss", "骶骨倾斜角"], ["lca", "腰椎曲度角"],
                ...(doctor ? [["ll-near", "近端角度"], ["ll-far", "远端角度"]] : []),
                ...(!app.reportScaleMissing ? [["lci", "LCI"]] : []),
            ]) {
                const row = document.createElement("div");
                const key = document.createElement("dt");
                const value = document.createElement("dd");
                key.textContent = description;
                value.textContent = label("val-" + k);
                row.append(key, value);
                list.append(row);
            }
        }
        function preview() {
            if (!measured()) return;
            setHeading();
            audience();
            setText("reader-report-heading", label("workspace-crumb-mode") + (isReviewed() ? " · 已核对" : " · 待核对"));
            setText("reader-report-basis", label("scale-basis"));
            setText("reader-report-status", "预览仅显示主要读数，完整内容以导出的 PDF 为准。");
            el("btn-export-pdf").hidden = !isReviewed();
            el("reader-go-check").hidden = isReviewed();
            open("report");
        }
        function detail(title, value, description) {
            setText("reader-detail-title", title);
            setText("reader-detail-value", value);
            setText("reader-detail-description", description);
            open("detail");
        }
        function showBatch() {
            el("reader-batch").open = true;
            if (matchMedia("(max-width: 960px)").matches && !el("workspace-settings").classList.contains("is-open")) {
                el("workspace-settings-toggle").click();
            }
            el("reader-batch").scrollIntoView({ block: "nearest" });
        }
        for (const button of document.querySelectorAll("[data-dismiss]")) {
            button.addEventListener("click", () => button.closest("dialog").close());
        }
        for (const id of ["reader-menu-toggle", "reader-study"]) {
            on(id, () => menu(el("reader-menu").getAttribute("aria-hidden") === "true"));
        }
        const nav = el("reader-menu");
        nav.addEventListener("focusin", () => menu(true));
        nav.addEventListener("focusout", event => {
            if (!event.relatedTarget?.closest(".reader-id")) menu(false);
        });
        nav.addEventListener("click", event => {
            if (event.target.closest("[role=tab]")) {
                el("reader-menu-toggle").focus({ preventScroll: true });
                menu(false);
            }
        });
        document.addEventListener("pointerdown", event => {
            if (!event.target.closest(".reader-id")) menu(false);
            if (!event.target.closest("#adjustments, #reader-adjust")) closeAdjust();
        });
        document.addEventListener("keydown", event => {
            if (event.key !== "Escape" || event.defaultPrevented || document.querySelector("dialog[open]")) return;
            if (nav.getAttribute("aria-hidden") === "false") {
                el("reader-menu-toggle").focus();
                menu(false);
            } else if (!el("adjustments").hidden) {
                closeAdjust();
                el("reader-adjust").focus();
            } else if (body.classList.contains("focused")) el("reader-focus").click();
        });
        for (const button of document.querySelectorAll("[data-proxy-import]")) {
            button.addEventListener("click", () => el(`btn-import-${app.mode}-${button.dataset.proxyImport}`).click());
        }
        on("reader-focus", () => {
            const focused = body.classList.toggle("focused");
            el("reader-focus").setAttribute("aria-pressed", String(focused));
            el("reader-focus").querySelector("i").className = focused ? "fa-solid fa-compress" : "fa-solid fa-expand";
        });
        on("reader-info", () => {
            setText("reader-dimensions", main.naturalWidth ? `主图 ${main.naturalWidth} × ${main.naturalHeight} 像素` : "");
            open("help");
        });
        for (const button of views) button.addEventListener("click", () => {
            pickedView = true;
            setView(button.dataset.view);
        });
        viewport.addEventListener("change", defaultView);
        for (const img of [main, sub]) {
            img.addEventListener("load", defaultView);
            img.addEventListener("error", () => {
                if (!img.hasAttribute("src")) return;
                defaultView();
                app.setStatus("影像载入失败，请检查文件或重新导入。", "#EF4444");
            });
        }
        on("reader-adjust", () => {
            const region = el("adjustments");
            region.hidden = !region.hidden;
            el("reader-adjust").setAttribute("aria-expanded", String(!region.hidden));
        });
        for (const key of ["brightness", "contrast"]) {
            const input = el("reader-" + key);
            input.addEventListener("input", () => {
                wrapper.style.setProperty("--" + key, input.value + "%");
                input.nextElementSibling.textContent = input.value + "%";
                el("reader-adjust").classList.toggle("edited",
                    el("reader-brightness").value !== "100" || el("reader-contrast").value !== "100");
            });
        }
        on("reader-adjust-reset", resetAdjust);
        on("workspace-view-reset", resetAdjust);
        for (const button of document.querySelectorAll("[data-metric]")) {
            const key = button.dataset.metric;
            button.addEventListener("click", () => detail(button.querySelector("strong").textContent,
                label("val-" + key), descriptions[key]));
        }
        on("reader-scale", () => detail(label("reader-scale-heading"), label("reader-scale-caption"), label("scale-basis")));
        on("reader-notes", () => el("reader-note-toggle").click());
        on("reader-note-toggle", () => {
            el("reader-note-field").value = reviewNote;
            open("note");
        });
        on("reader-note-save", () => {
            const next = el("reader-note-field").value.trim();
            if (reviewNote !== next) {
                reviewNote = next;
                checkedScope = null;
                app.resetReportChoice();
                setText("reader-notes", reviewNote || "添加备注");
                setHeading();
            }
            el("reader-note").close();
        });
        on("reader-check-toggle", check);
        el("reader-check").addEventListener("change", () => {
            el("reader-confirm").disabled = !(el("reader-check-image").checked && el("reader-check-scale").checked);
        });
        on("reader-confirm", () => {
            if (!measured() || !el("reader-check-image").checked || !el("reader-check-scale").checked) return;
            if (checkingScope !== app.reportScope()) {
                el("reader-check").close();
                app.resetReportChoice();
                setHeading();
                app.setStatus("病例或影像已变化，请重新核对。", "#F59E0B");
                return;
            }
            checkedScope = checkingScope;
            setHeading();
            el("reader-check").close();
        });
        on("reader-undo", () => {
            checkedScope = null;
            app.resetReportChoice();
            setHeading();
            el("reader-check").close();
        });
        on("reader-preview", preview);
        on("reader-go-check", () => { el("reader-report").close(); check(); });
        el("scale-input").addEventListener("input", () => {
            if (app.mode !== "xray" || !app.currentImageId) return;
            ++app.imageRevision;
            if (!measured()) return;
            app.retireMeasurement();
            app.updateXrayMetrics(null, null);
            app.setStatus("比例尺已修改，请重新测算。", "#F59E0B");
        });

        el("status-bar").parentElement.hidden = true;
        setMode(app.mode);
        display(null, null, "", "");
        if (app.staticDemo) {
            for (const control of document.querySelectorAll("[data-proxy-import], .rr-scroll button, .rr-scroll input")) control.disabled = true;
            setText("workspace-drop-hint", "当前为网页展示版，完整测算请使用已部署的服务。");
        }
        return { setMode, display, swap, downloadTarget, updateCaption, measurements, audience,
            retire, status, showBatch, isReviewed, check };
    }
    return { mount };
})();
