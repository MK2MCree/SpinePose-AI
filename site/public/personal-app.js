const personalApp = {
    rgbFile: null,
    drFile: null,
    videoFile: null,
    rgbImageId: null,
    drImageId: null,
    videoObjectUrl: null,
    videoMetadata: null,
    activeTab: "rgb",
    processing: false,
    processingCaseId: null,
    photoUrl: null,
    caseId() {
        return window.MindSpineCaseContext?.id?.() || new URLSearchParams(window.location.search).get("case_id");
    },
    resetPhoto() {
        if (this.photoUrl) URL.revokeObjectURL(this.photoUrl);
        this.photoUrl = null;
        for (const id of ["personal-main-image", "personal-sub-image"]) this.el(id)?.removeAttribute("src");
        this.el("personal-image-grid")?.classList.add("hidden");
        this.el("personal-placeholder")?.classList.remove("hidden");
        this.showAlternate(false);
        this.el("personal-view-toggle").hidden = true;
        this.resetMetrics();
    },
    previewFile(file, label) {
        this.resetPhoto();
        if (file?.type?.startsWith("image/")) {
            this.photoUrl = URL.createObjectURL(file);
            this.showDisplay(this.photoUrl, null, label, "");
        }
    },
    demoMode: false,

    el(id) {
        return document.getElementById(id);
    },

    init() {
        this.demoMode = Boolean(window.MindSpineDemo?.usePersonalCase?.());
        document.querySelectorAll("[data-personal-icon]").forEach((element) => {
            if (window.SpineShell?.icon) element.innerHTML = window.SpineShell.icon(element.dataset.personalIcon);
        });
        this.bindTabs();
        this.bindClick("personal-more", () => this.el("personal-options").showModal());
        this.bindClick("personal-info", () => this.el("personal-about").showModal());
        this.bindClick("personal-view-toggle", () => this.showAlternate(this.el("personal-sub-card").hidden));
        this.bindClick("demo-personal-reveal", () => {
            this.renderDemoVisual(this.activeTab, !this.hasMetrics);
            this.el("personal-stage-title").focus();
        });
        document.querySelectorAll("[data-close]").forEach((button) => {
            button.addEventListener("click", () => button.closest("dialog").close());
        });
        this.el("personal-progress-overlay").addEventListener("cancel", (event) => event.preventDefault());
        if (this.demoMode) {
            window.MindSpineDemo.revealBanner();
        } else {
            this.bindFileInputs();
            this.bindClick("personal-choose", () => this.el(`btn-personal-${this.activeTab}-import`).click());
            this.bindClick("btn-personal-rgb-analyze", () => this.analyzeRgb());
            this.bindClick("btn-personal-dr-analyze", () => this.analyzeDr());
            this.bindClick("btn-personal-video-prepare", () => this.prepareVideo());
        }
        this.setTab(this.demoMode ? "dr" : "rgb");
        window.MindSpineDemo?.decorateLinks?.();
    },

    renderDemoVisual(name, reveal = false) {
        const rgb = name === "rgb";
        const asset = (key) => window.MindSpineDemo.asset(key);
        this.showDisplay(asset(rgb ? "surface_rgb" : "real_lateral_dr"),
            reveal ? asset("lateral_pseudo_dr") : null,
            rgb ? "侧位 RGB 照片" : "腰椎侧位 DR", "类 DR · 算法生成图");
        if (reveal) {
            const record = window.MindSpineDemo.workspace().legacy_timeline.find((row) => row.kind === name);
            this.updateMetrics({ ...record.payload.angles, LCI: null }, []);
            this.el("personal-result-source").textContent = "示例记录 · 无已确认的物理尺度";
            this.el("personal-slip-container").textContent = "";
        } else {
            this.resetMetrics();
        }
        this.syncStage();
    },

    syncStage() {
        const rgb = this.activeTab === "rgb";
        const file = rgb ? this.rgbFile : this.drFile;
        const selected = !!file;
        const done = this.hasMetrics;
        const demo = this.demoMode;
        const dicom = !rgb && /\.(dcm|dicom)$/i.test(file?.name);
        const step = 1 + Number(selected) + Number(done);
        this.el("personal-step").textContent = `第 ${step} 步，共 3 步`;
        document.querySelectorAll(".wizard-state i").forEach((dot, i) => dot.classList.toggle("filled", i < step));
        document.querySelector(".wizard-state").classList.toggle("done", done);
        const kind = rgb ? "侧位 RGB 照片" : "腰椎侧位 DR";
        const title = done ? "测量结果" : selected || demo ? "确认影像" : "选择检测方式";
        const description = done
            ? demo ? "以下为预设的演示数值，仅用于了解检测流程。" : "自动测量结果请交由专业人员复核，不能单独用于诊断。"
            : demo ? `本次使用项目自带的${kind} 样片，不需要上传个人资料。`
            : selected ? "请确认所选资料。开始后将上传文件，并尝试将结果写入当前健康档案。"
            : rgb ? "选择一张清晰的侧位照片，生成类 DR 图并进行辅助测量。"
            : "选择一张侧位 DR 或 X 光影像，定位关键点并进行辅助测量。";
        this.el("personal-stage-title").textContent = title;
        this.el("personal-stage-description").textContent = description;
        this.el("personal-placeholder-description").textContent = dicom ? "开始测量后读取 DICOM 预览" : `将${kind}拖到这里`;
        this.el("personal-choose").hidden = demo || selected;
        this.el("personal-modes").hidden = demo;
        this.el("personal-input-attributes").hidden = done;
        this.el("personal-film").classList.toggle("dicom-file", dicom && !done);
        this.el("personal-source").textContent = demo ? rgb ? "独立样片 02" : "独立样片 01" : file?.name || "本机文件";
        const format = file?.type?.split("/")[1] || file?.name?.split(".").pop() || "";
        this.el("personal-format").textContent = demo ? rgb ? "PNG" : "JPEG" : dicom ? "DICOM"
            : selected ? format.toUpperCase() : rgb ? "JPEG、PNG、WebP" : "常用图片、DICOM";
        this.el("personal-spacing").parentElement.hidden = !demo;
        this.el("personal-scale-row").title = dicom ? "优先读取 DICOM 信息" : "未核对时不显示毫米值";
        this.el("personal-scale-row").hidden = demo || !selected || rgb || done;
        this.el("personal-dr-summary").hidden = !done;
        this.el("personal-archive").hidden = !done;
        this.el("demo-personal-reveal").hidden = !demo;
        this.el("demo-personal-reveal").textContent = done ? "返回样片" : "查看测量结果";
        this.el("demo-personal-reveal").classList.toggle("primary", !done);
        for (const key of ["dr", "rgb"]) {
            const active = key === this.activeTab;
            this.el(`tab-personal-${key}`).setAttribute("aria-pressed", String(active));
            this.el(`panel-personal-${key}`).hidden = demo || !active;
            if (!active || demo) continue;
            const pick = this.el(`btn-personal-${key}-import`);
            const run = this.el(`btn-personal-${key}-analyze`);
            pick.classList.toggle("primary", !selected);
            pick.classList.toggle("link", selected);
            pick.textContent = selected ? "更换文件" : rgb ? "选择侧位照片" : "选择 DR 影像";
            run.hidden = !selected || done;
            run.disabled = !selected || this.processing;
        }
    },

    bindClick(id, handler) {
        const element = this.el(id);
        if (element) {
            element.addEventListener("click", handler);
        }
    },

    bindTabs() {
        for (const name of ["rgb", "dr", "video"]) {
            this.bindClick(`tab-personal-${name}`, () => this.setTab(name));
        }
        this.el("personal-options").querySelectorAll("[data-mode]").forEach((button) => {
            button.addEventListener("click", () => {
                this.el("personal-options").close();
                this.setTab(button.dataset.mode);
            });
        });
    },

    setTab(name) {
        if (this.processing) return;
        if (name === "video") {
            const destination = new URL("gait-workspace.html", window.location.href);
            const caseId = this.caseId();
            if (caseId) destination.searchParams.set("case_id", caseId);
            window.location.assign(destination.pathname + destination.search);
            return;
        }
        if (this.initialized && this.activeTab === name) return;
        this.initialized = true;
        this.activeTab = name;
        this.setStatus("");
        if (this.demoMode) {
            this.renderDemoVisual(name);
            return;
        }
        this.el("personal-main-label").textContent = name === "rgb" ? "侧位 RGB 照片" : "侧位 DR / X 光";
        this.previewFile(name === "rgb" ? this.rgbFile : this.drFile, "待分析资料");
        this.syncStage();
    },

    bindFileInputs() {
        this.el("personal-film").addEventListener("dragover", (event) => event.preventDefault());
        this.el("personal-film").addEventListener("drop", (event) => {
            event.preventDefault();
            if (this.processing) return;
            const file = event.dataTransfer?.files?.[0];
            if (file) this.importFile(file, this.activeTab);
        });
        this.bindFileControl({
            buttonId: "btn-personal-rgb-import",
            dropzoneId: "rgb-dropzone",
            accept: "image/jpeg,image/png,image/webp",
            validate: (file) => file.type.startsWith("image/"),
            onPick: (file) => this.setRgbFile(file),
        });
        this.bindFileControl({
            buttonId: "btn-personal-dr-import",
            dropzoneId: "dr-dropzone",
            accept: "image/*,.dcm,.dicom",
            validate: (file) => file.type.startsWith("image/") || /\.(dcm|dicom)$/i.test(file.name),
            onPick: (file) => this.setDrFile(file),
        });
        this.bindFileControl({
            buttonId: "btn-personal-video-import",
            dropzoneId: "video-dropzone",
            accept: "video/mp4,video/quicktime,.mp4,.mov",
            validate: (file) => file.type.startsWith("video/") || /\.(mp4|mov)$/i.test(file.name),
            onPick: (file) => this.setVideoFile(file),
        });
    },

    bindFileControl({ buttonId, dropzoneId, accept, validate, onPick }) {
        const button = this.el(buttonId);
        const dropzone = this.el(dropzoneId);
        const choose = () => this.chooseFile(accept, validate, onPick);
        button?.addEventListener("click", (event) => {
            event.stopPropagation();
            choose();
        });
        dropzone?.addEventListener("click", choose);
        ["dragenter", "dragover"].forEach((type) => dropzone?.addEventListener(type, (event) => {
            event.preventDefault();
            dropzone.classList.add("is-dragging");
        }));
        ["dragleave", "drop"].forEach((type) => dropzone?.addEventListener(type, (event) => {
            event.preventDefault();
            dropzone.classList.remove("is-dragging");
        }));
        dropzone?.addEventListener("drop", (event) => {
            const file = event.dataTransfer?.files?.[0];
            if (!file) return;
            if (!validate(file)) {
                this.setStatus("所选文件格式不受支持，请重新选择。", "#EF4444");
                return;
            }
            onPick(file);
        });
    },

    chooseFile(accept, validate, onPick) {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = accept;
        input.addEventListener("change", () => {
            const file = input.files?.[0];
            if (!file) return;
            if (!validate(file)) {
                this.setStatus("所选文件格式不受支持，请重新选择。", "#EF4444");
                return;
            }
            onPick(file);
        }, { once: true });
        input.click();
    },

    importFile(file, mode) {
        if (mode === "rgb" && file.type.startsWith("image/")) return this.setRgbFile(file);
        if (mode === "dr" && (file.type.startsWith("image/") || /\.(dcm|dicom)$/i.test(file.name))) return this.setDrFile(file);
        this.setStatus("所选文件格式不受支持，请重新选择。", "#EF4444");
    },

    setRgbFile(file) {
        if (this.processing || this.demoMode) return;
        this.setTab("rgb");
        this.rgbFile = file;
        this.rgbImageId = null;
        this.el("rgb-file-name").textContent = file.name;
        this.el("rgb-dropzone").classList.add("is-ready");
        this.el("btn-personal-rgb-analyze").disabled = false;
        this.previewFile(file, "待分析的 RGB 照片");
        this.el("personal-result-source").textContent = "RGB 待分析";
        this.setStatus("");
        this.syncStage();
    },

    setDrFile(file) {
        if (this.processing || this.demoMode) return;
        this.setTab("dr");
        this.drFile = file;
        this.drImageId = null;
        this.el("dr-file-name").textContent = file.name;
        this.el("dr-dropzone").classList.add("is-ready");
        this.el("btn-personal-dr-analyze").disabled = false;
        this.el("personal-main-label").textContent = "侧位 DR / X 光";
        this.previewFile(file, "待分析的 DR / X 光图像");
        this.el("personal-result-source").textContent = "DR 待分析";
        this.setStatus("");
        this.syncStage();
    },

    setVideoFile(file) {
        if (this.processing) return;
        this.videoFile = file;
        this.videoMetadata = { file_size_bytes: file.size };
        this.el("video-file-name").textContent = file.name;
        this.el("video-dropzone").classList.add("is-ready");
        this.el("btn-personal-video-prepare").disabled = false;
        this.el("personal-video-summary").hidden = true;
        if (this.videoObjectUrl) URL.revokeObjectURL(this.videoObjectUrl);
        this.videoObjectUrl = URL.createObjectURL(file);
        const video = this.el("personal-video-preview");
        const card = this.el("video-meta-card");
        video.src = this.videoObjectUrl;
        card.classList.remove("hidden");
        video.onloadedmetadata = () => {
            if (this.videoFile !== file) return;
            const duration = Number.isFinite(video.duration) ? `${video.duration.toFixed(1)} 秒` : "时长读取中";
            this.videoMetadata = {
                ...this.videoMetadata,
                duration_seconds: Number.isFinite(video.duration) ? Number(video.duration.toFixed(1)) : null,
                resolution: video.videoWidth && video.videoHeight ? `${video.videoWidth} × ${video.videoHeight}` : "",
            };
            this.el("video-meta").textContent = `${file.name} · ${video.videoWidth} × ${video.videoHeight} · ${duration}`;
        };
        this.setStatus("视频已在本地加载，可预览并检查素材。", "#22C55E");
        this.el("personal-result-source").textContent = "视频待准备";
    },

    async analyzeRgb() {
        if (this.processing) return;
        if (this.demoMode) { this.setStatus("演示数据已完成载入；不会在演示模式运行真实分析。", "#FDE68A"); return; }
        if (!this.rgbFile) {
            this.setStatus("请先导入侧位 RGB 照片。", "#EF4444");
            return;
        }
        const steps = [
            "上传并读取 RGB 照片",
            "判断朝向并统一为朝左",
            "定位、标注并裁剪 ROI",
            "生成类 DR 图像",
            "调用 DR 模块完成测算",
        ];
        this.openProgress("正在进行 RGB 一键分析", steps);
        this.resetMetrics();
        this.setButtonBusy("btn-personal-rgb-analyze", true, "分析进行中...");
        try {
            this.setProgress(0, "active", "正在上传照片...");
            const upload = await this.uploadImage(this.rgbFile, "rgb");
            this.rgbImageId = upload.id;
            this.showDisplay(upload.preview_b64, null, "已读取 RGB 照片", "");
            this.setProgress(0, "done", "照片已安全写入当前本地会话。");

            this.setProgress(1, "active", "正在判断人体朝向...");
            this.setProgress(1, "done", "已按统一侧位规范完成朝向处理。");

            this.setProgress(2, "active", "正在寻找脊柱 ROI...");
            const roi = await this.requestJson("/api/rgb", this.jsonOptions({ id: this.rgbImageId }));
            this.assertOk(roi);
            this.showDisplay(roi.main_img_b64, roi.sub_img_b64, "RGB ROI 标注", "朝向校正后的原图");
            if (!roi.rgb_metrics?.box) {
                this.setProgress(2, "failed", "未在当前照片中定位到可用 ROI。");
                const caseSaved = await this.saveCaseEntry({
                    kind: "rgb",
                    status: "no_measurement",
                    title: "RGB 个人检测",
                    summary: "未定位到可用 ROI，未生成测算指标。",
                    source_filename: this.rgbFile.name,
                    payload: { detected: false, roi_found: false, pipeline: "rgb_to_pseudo_dr" },
                });
                this.setStatus(`未定位到可用 ROI，已保留图像预览，测算指标保持为空。${caseSaved ? " 已记入病例。" : " 病例记录未保存。"}`, "#F59E0B");
                this.el("personal-result-source").textContent = "未定位 ROI";
                await this.closeProgress(false);
                return;
            }
            const crop = await this.requestJson("/api/crop", this.jsonOptions({ id: this.rgbImageId }));
            this.assertOk(crop);
            this.showDisplay(crop.main_img_b64, crop.sub_img_b64, "ROI 裁剪结果", "ROI 标注图");
            this.setProgress(2, "done", "ROI 已标注并完成裁剪。");

            this.setProgress(3, "active", "正在通过生成模型推理类 DR 图...");
            const form = new FormData();
            form.append("file", this.rgbFile, this.rgbFile.name);
            form.append("mode", "transfer");
            const generated = await this.requestJson("/api/pseudoct/single", { method: "POST", body: form });
            this.assertOk(generated);
            if (!generated.item?.generated_url) throw new Error("类 DR 图未生成");
            this.showDisplay(generated.item.generated_url, generated.item.display_input_url, "生成的类 DR 图", "生成模型的 ROI 输入");
            this.setProgress(3, "done", "类 DR 图已生成。");

            this.setProgress(4, "active", "正在调用 DR 关键点测算...");
            const result = await this.requestJson("/api/pseudoct/loop_to_xray", this.jsonOptions({ generated_url: generated.item.generated_url, scale: 1.5 }));
            this.assertOk(result);
            this.showDisplay(result.main_img_b64, result.sub_img_b64, "类 DR 测算结果", "生成的类 DR 图");
            const measured = result.detected !== false && !!result.angles;
            const caseSaved = await this.saveCaseEntry({
                kind: "rgb",
                status: measured ? "completed" : "no_measurement",
                title: "RGB 个人检测",
                summary: measured ? "RGB 照片已生成类 DR 图并完成影像测算。" : (result.message || "未检出可测量关键点，未生成指标。"),
                source_filename: this.rgbFile.name,
                payload: {
                    detected: measured,
                    angles: result.angles || {},
                    slips: Array.isArray(result.slips) ? result.slips : [],
                    pipeline: "rgb_to_pseudo_dr", generated_image: true,
                },
            });
            if (result.detected === false || !result.angles) {
                this.resetMetrics();
                this.el("personal-result-source").textContent = "未检出关键点";
                this.setStatus(`${result.message || "未检出可测量关键点，指标保持为空。"}${caseSaved ? " 已记入病例。" : " 病例记录未保存。"}`, "#F59E0B");
            } else {
                this.updateMetrics({ ...result.angles, LCI: null }, []);
                this.el("personal-slip-container").textContent = "缺少已核对的物理尺度，暂不展示毫米值。";
                this.el("personal-result-source").textContent = "RGB → 类 DR → 测算";
                this.setStatus(`${result.message || "RGB 一键分析完成。"}${caseSaved ? " 已记入病例。" : " 病例记录未保存。"}`, "#22C55E");
            }
            this.setProgress(4, "done", result.detected === false ? "未检出关键点，已保留空白指标。" : "DR 测算完成。");
            await this.closeProgress(true);
        } catch (error) {
            this.setCurrentProgressFailed(error.message || "分析失败，请稍后重试。");
            this.resetMetrics();
            this.el("personal-result-source").textContent = "分析未完成";
            this.setStatus(error.message || "RGB 一键分析失败，请稍后重试。", "#EF4444");
            await this.closeProgress(false);
        } finally {
            this.setButtonBusy("btn-personal-rgb-analyze", false, "开始分析");
        }
    },

    async analyzeDr() {
        if (this.processing) return;
        if (this.demoMode) { this.setStatus("演示数据已完成载入；不会在演示模式运行真实分析。", "#FDE68A"); return; }
        if (!this.drFile) {
            this.setStatus("请先导入 DR 或 X 光影像。", "#EF4444");
            return;
        }
        if (!this.el("personal-scale-input").reportValidity()) return;
        const steps = ["上传并读取影像", "朝向校正", "关键点定位", "整理测量结果"];
        this.openProgress("正在进行 DR 智能测算", steps);
        this.resetMetrics();
        this.setButtonBusy("btn-personal-dr-analyze", true, "测算进行中...");
        try {
            this.setProgress(0, "active", "正在上传影像...");
            const upload = await this.uploadImage(this.drFile, "xray");
            this.drImageId = upload.id;
            this.showDisplay(upload.preview_b64, null, "已读取 DR / X 光图像", "");
            this.setProgress(0, "done", "影像已安全写入当前本地会话。");
            this.setProgress(1, "active", "正在统一影像朝向...");
            this.setProgress(1, "done", "朝向校正已进入测算管线。");
            this.setProgress(2, "active", "正在定位椎体与骶骨关键点...");
            const parsed = Number.parseFloat(this.el("personal-scale-input").value);
            const dicomScale = Number(upload.dicom_info?.auto_scale);
            const useDicom = Number(upload.dicom_info?.ww) > 0 && Number.isFinite(dicomScale) && dicomScale >= 0.1 && dicomScale <= 10;
            const scale = useDicom ? dicomScale : parsed;
            if (!Number.isFinite(scale) || scale < 0.1 || scale > 10) throw new Error("请检查比例尺，范围为 0.1 到 10 px/mm。");
            const result = await this.requestJson("/api/xray", this.jsonOptions({ id: this.drImageId, scale }));
            this.assertOk(result);
            this.showDisplay(result.main_img_b64, result.sub_img_b64, "DR 测算结果", "朝向标准化后的影像");
            const measured = result.detected !== false && !!result.angles;
            const caseSaved = await this.saveCaseEntry({
                kind: "dr",
                status: measured ? "completed" : "no_measurement",
                title: "DR / X 光测算",
                summary: measured ? "DR / X 光影像已完成关键点测算。" : (result.message || "未检出可测量关键点，未生成指标。"),
                source_filename: this.drFile.name,
                payload: {
                    detected: measured,
                    angles: result.angles || {},
                    slips: Array.isArray(result.slips) ? result.slips : [],
                    scale: result.calibration?.pixels_per_mm ?? null,
                    scale_source: result.calibration?.source || "unavailable",
                    calibration: result.calibration || { calibrated: false },
                },
            });
            this.setProgress(2, "done", result.detected === false ? "未检出可用关键点。" : "关键点定位完成。");
            this.setProgress(3, "active", "正在整理测量结果...");
            if (result.detected === false || !result.angles) {
                this.resetMetrics();
                this.el("personal-result-source").textContent = "未检出关键点";
                this.setStatus(`${result.message || "未检出可测量关键点，指标保持为空。"}${caseSaved ? " 已记入病例。" : " 病例记录未保存。"}`, "#F59E0B");
            } else {
                const verified = result.calibration?.calibrated === true;
                this.updateMetrics(verified ? result.angles : { ...result.angles, LCI: null }, verified ? result.slips : []);
                if (!verified) this.el("personal-slip-container").textContent = "节段位移未测量。当前物理尺度未核对。";
                this.el("personal-result-source").textContent = verified
                    ? `DR 智能测算 · DICOM ${Number(result.calibration.pixels_per_mm).toFixed(3)} px/mm`
                    : "DR 智能测算 · 比例尺未核对";
                this.setStatus(`${result.message || "DR 智能测算完成。"}${caseSaved ? " 已记入病例。" : " 病例记录未保存。"}`, "#22C55E");
            }
            this.setProgress(3, "done", result.detected === false ? "未生成指标。" : "测量结果已整理。");
            await this.closeProgress(true);
        } catch (error) {
            this.setCurrentProgressFailed(error.message || "DR 测算失败，请稍后重试。");
            this.resetMetrics();
            this.el("personal-result-source").textContent = "分析未完成";
            this.setStatus(error.message || "DR 测算失败，请稍后重试。", "#EF4444");
            await this.closeProgress(false);
        } finally {
            this.setButtonBusy("btn-personal-dr-analyze", false, "开始测量");
        }
    },

    async prepareVideo() {
        if (this.processing) return;
        if (this.demoMode) { this.setStatus("演示中的视频协议任务已完成；不会在演示模式上传或处理视频。", "#FDE68A"); return; }
        if (!this.videoFile) {
            this.setStatus("请先导入单人侧位步态视频。", "#EF4444");
            return;
        }
        const steps = ["读取视频", "检查素材", "完成准备"];
        this.openProgress("正在准备视频素材", steps);
        this.setButtonBusy("btn-personal-video-prepare", true, "检查中...");
        try {
            this.setProgress(0, "active");
            const meta = this.videoMetadata || {};
            if (!(meta.duration_seconds > 0) || !meta.resolution || !(meta.file_size_bytes > 0)) {
                throw new Error("尚未读取到完整的视频时长与尺寸，请等待预览就绪或更换文件。");
            }
            this.setProgress(0, "done", "已读取视频元数据。");
            this.setProgress(1, "done", "已检查时长与画面尺寸。");
            this.setProgress(2, "active", "正在保存素材信息。");
            const caseSaved = await this.saveCaseEntry({
                kind: "video",
                status: "prepared",
                title: "侧位步态视频素材",
                summary: "视频已完成本地素材检查并归入病例；独立视频 Worker 未验收，当前不输出步态或侧弯筛查结果。",
                source_filename: this.videoFile.name,
                payload: this.videoMetadata || {},
            });
            if (!caseSaved) throw new Error("视频信息未写入病例，请重试。");
            this.setProgress(2, "done", "素材信息已保存。");
            this.el("personal-result-source").textContent = "视频信息已归档";
            this.setStatus("已记录视频时长和尺寸，未上传视频文件。", "#22C55E");
            await this.closeProgress(true);
        } catch (error) {
            this.setCurrentProgressFailed(error.message || "视频准备失败。");
            this.setStatus(error.message || "视频准备失败。", "#EF4444");
            await this.closeProgress(false);
        } finally {
            this.setButtonBusy("btn-personal-video-prepare", false, "检查并准备素材");
        }
    },

    async uploadImage(file, mode) {
        const form = new FormData();
        form.append("file", file, file.name);
        form.append("mode", mode);
        const data = await this.requestJson("/api/upload", { method: "POST", body: form });
        this.assertOk(data);
        return data;
    },

    jsonOptions(body) {
        return { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) };
    },

    async saveCaseEntry(entry) {
        try {
            const caseId = this.caseId();
            if (this.processing && caseId !== this.processingCaseId) return false;
            const imageId = entry.kind === "dr" ? this.drImageId : entry.kind === "rgb" ? this.rgbImageId : null;
            const body = { ...entry, ...(caseId ? { case_id: caseId } : {}), payload: { ...entry.payload, ...(imageId ? { image_id: imageId } : {}) } };
            const data = await this.requestJson("/api/personal-case/entries", this.jsonOptions(body));
            this.assertOk(data);
            if (data.entry?.case_id && this.caseId() === caseId) window.MindSpineCaseContext?.setCaseId?.(data.entry.case_id);
            return true;
        } catch (error) {
            console.warn("病例记录未保存", error);
            return false;
        }
    },

    async requestJson(url, options = {}) {
        const response = await fetch(url, options);
        let data = {};
        try {
            data = await response.json();
        } catch (_) {
            // A gateway error can return a plain-text body; preserve the HTTP status below.
        }
        if (!response.ok) {
            throw new Error(data.message || data.detail || `请求未成功（HTTP ${response.status}）`);
        }
        return data;
    },

    assertOk(data) {
        if (!data || data.code !== 200) {
            throw new Error(data?.message || "请求未成功，请稍后重试。");
        }
    },

    showDisplay(mainSrc, subSrc, mainLabel, subLabel) {
        const placeholder = this.el("personal-placeholder");
        const grid = this.el("personal-image-grid");
        const main = this.el("personal-main-image");
        const sub = this.el("personal-sub-image");
        placeholder.classList.add("hidden");
        grid.classList.remove("hidden");
        main.src = mainSrc || "";
        main.alt = this.el("personal-main-label").textContent = mainLabel || "结果图像";
        if (subSrc) {
            sub.src = subSrc;
            sub.alt = this.el("personal-sub-label").textContent = subLabel || "输入图像";
        } else {
            sub.removeAttribute("src");
        }
        this.el("personal-view-toggle").hidden = !subSrc;
        this.showAlternate(false);
    },

    showAlternate(showSub) {
        this.el("personal-main-card").hidden = this.el("personal-main-label").hidden = showSub;
        this.el("personal-sub-card").hidden = this.el("personal-sub-label").hidden = !showSub;
        this.el("personal-view-toggle").textContent = this.demoMode
            ? showSub ? "查看原始资料" : "查看生成图"
            : showSub ? "查看主图" : "查看对照图";
    },

    resetMetrics() {
        this.hasMetrics = false;
        this.el("personal-dr-summary").hidden = true;
        this.el("personal-result-source").textContent = "";
        for (const key of ["ll", "ss", "lca", "lci"]) this.el(`personal-val-${key}`).textContent = "";
        this.el("personal-slip-container").textContent = "";
    },

    updateMetrics(angles, slips) {
        this.hasMetrics = true;
        const value = (id, number, unit) => {
            const valid = Number.isFinite(number);
            this.el(id).textContent = valid ? `${number}${unit}` : "未测量";
            this.el(id).classList.toggle("unmeasured", !valid);
        };
        value("personal-val-ll", angles.LL, "°");
        value("personal-val-ss", angles.SSA ?? angles.SS, "°");
        value("personal-val-lca", angles.HARRISON_A ?? angles.LCA, "°");
        value("personal-val-lci", angles.LCI, "mm");
        const container = this.el("personal-slip-container");
        container.replaceChildren();
        if (!Array.isArray(slips) || slips.length === 0) {
            container.textContent = "本次没有可用的节段位移结果。";
            return;
        }
        slips.forEach((slip) => {
            const row = document.createElement("div");
            row.className = "between";
            const segment = document.createElement("span");
            segment.textContent = `节段 ${slip.segment ?? "--"}`;
            const distance = document.createElement("span");
            const signed = Number(slip.distance) > 0 ? "+" : "";
            distance.className = "num";
            distance.textContent = `${signed}${slip.distance ?? "--"} mm`;
            row.append(segment, distance);
            container.append(row);
        });
    },

    openProgress(title, steps) {
        this.processing = true;
        this.processingCaseId = this.caseId();
        const overlay = this.el("personal-progress-overlay");
        overlay.showModal();
        this.el("personal-progress-title").textContent = title;
        this.el("personal-progress-message").textContent = "请保持此页面打开，正在按步骤处理。";
        this.el("personal-progress-bar").style.width = "0%";
        this.el("personal-progress-list").replaceChildren(...steps.map((step) => {
            const row = document.createElement("li");
            row.textContent = step;
            return row;
        }));
        this.progressCount = steps.length;
        this.currentProgressIndex = -1;
    },

    setProgress(index, state, detail = "") {
        this.currentProgressIndex = index;
        this.el("personal-progress-list").children[index].dataset.state = state;
        const percent = Math.max(0, Math.min(100, ((index + (state === "done" ? 1 : .45)) / this.progressCount) * 100));
        this.el("personal-progress-bar").style.width = `${percent}%`;
        this.el("personal-progress-message").textContent = detail || (state === "failed" ? "处理未完成，请检查输入后重试。" : "正在处理，请稍候。");
    },

    setCurrentProgressFailed(detail) {
        if (Number.isInteger(this.currentProgressIndex) && this.currentProgressIndex >= 0) {
            this.setProgress(this.currentProgressIndex, "failed", detail);
        }
    },

    async closeProgress(success) {
        const message = success ? "处理完成，正在展示结果。" : "处理未完成，已保留可用预览与空白指标。";
        this.el("personal-progress-message").textContent = message;
        if (!success) await this.wait(550);
        this.el("personal-progress-overlay").close();
    },

    setButtonBusy(id, busy, idleLabel) {
        if (!busy) {
            this.processing = false;
            this.processingCaseId = null;
        }
        const button = this.el(id);
        if (!button) return;
        button.disabled = busy || (id.includes("rgb") && !this.rgbFile) || (id.includes("dr") && !this.drFile) || (id.includes("video") && !this.videoFile);
        button.textContent = busy ? "处理中…" : idleLabel;
        if (!busy) {
            this.syncStage();
            if (this.hasMetrics) this.el("personal-stage-title").focus();
        }
    },

    setStatus(message, color) {
        const status = this.el("personal-status");
        status.textContent = message;
        const tones = { "#EF4444": "danger", "#22C55E": "success", "#86EFAC": "success", "#F59E0B": "warning", "#FDE68A": "warning" };
        status.dataset.tone = tones[String(color).toUpperCase()] || "muted";
    },

    wait(milliseconds) {
        return new Promise((resolve) => window.setTimeout(resolve, milliseconds));
    },
};

document.addEventListener("DOMContentLoaded", async () => {
    if (window.MindSpineDemo?.isExplicit?.()) { personalApp.init(); return; }
    const canUseWorkspace = await window.MindSpineAuth?.requireUser?.();
    if (!canUseWorkspace) return;
    personalApp.init();
});
