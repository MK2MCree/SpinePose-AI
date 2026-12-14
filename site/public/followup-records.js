/* Presentation shared by the three follow-up pages. No cached patient state. */
(() => {
    "use strict";
    const kinds = new Map([
        ["checkin", ["打卡", "heart", "checkin"]],
        ["clinical", ["临床", "clip", "clinical"]],
        ["dr", ["影像", "scan", "imaging"]],
        ["rgb", ["体表", "image", "surface"]],
        ["surface", ["体表", "stack", "surface"]],
        ["video", ["步态", "gait", "walking"]],
    ]);
    const kind = entry => kinds.get(entry.kind) || ["档案", "doc", "clinical"];
    // Short labels keep the demo rows readable. Preserve the original titles in the detail and export.
    const demoNames = new Map([
        ["demo-clinical-aug", "临床复查"], ["demo-surface-cloud-aug", "体表三维点云"],
        ["demo-video-aug", "动作与步态采集"], ["demo-dr-jun", "侧位 DR 测算"],
        ["demo-rgb-jun", "体表 RGB 采集"], ["demo-dr-feb", "侧位 DR 基线测算"],
    ]);
    const rowTitle = entry => (window.MindSpineDemo?.isExplicit() && demoNames.get(entry.id)) || entry.title || kind(entry)[0];
    const escape = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[ch]);
    const icon = (name, size) => window.SpineShell.icon(name, size);
    const glyph = entry => `<span class="kind-ico ${kind(entry)[2]}">${icon(kind(entry)[1], 22)}</span>`;
    const present = value => value !== "" && value != null;
    function date(value, full = false) {
        const match = /^(\d{4})-(\d\d)-(\d\d)/.exec(String(value));
        if (!match) return "未注明日期";
        return `${full ? match[1] + "年" : ""}${Number(match[2])}月${Number(match[3])}日`;
    }
    function fields(entry) {
        const data = entry.payload || {};
        const result = [];
        function add(label, value, unit = "") {
            if (present(value) && typeof value !== "object") result.push([label, String(value) + unit]);
        }
        if (entry.kind === "dr" || entry.kind === "rgb") {
            if (data.detected === false) return [["状态", "未获得可测量关键点"]];
            const angles = data.angles || {};
            function angle(label, key) {
                const unit = data.metric_units?.[key] ?? data.unit ?? "°";
                if (["deg", "°", "rad"].includes(unit)) add(label, angles[key], unit === "rad" ? " rad" : "°");
            }
            angle("LL", "LL");
            for (const key of ["SSA", "SS", "HARRISON_A", "LCA"]) angle(key, key);
            // Legacy measurements do not imply a valid physical scale.
            if (present(angles.LCI)) {
                if (entry.kind === "dr" && data.calibration?.calibrated === true && (data.metric_units?.LCI ?? data.unit ?? "mm") === "mm") {
                    add("LCI", angles.LCI, " mm");
                } else add("LCI", `${angles.LCI}（未标定）`);
            }
        } else if (entry.kind === "clinical") {
            add("Cobb 角", data.cobb_angle, "°");
            add("ATR 角", data.atr_angle, "°");
            add("曲线位置", data.curve_location);
            add("医生结论", data.diagnosis);
            add("处理建议", data.treatment);
        } else if (entry.kind === "checkin") {
            add("疼痛自评", data.pain_score, " / 10");
            add("活动受限", data.activity_limit, " / 10");
            add("运动时长", data.exercise_minutes, " 分钟");
        } else if (entry.kind === "video") {
            add("时长", data.duration_seconds, " 秒");
            add("分辨率", data.resolution);
            add("协议质量", data.protocol_quality);
            add("素材检查", entry.status === "prepared" ? "已完成" : "已记录");
            add("筛查", data.screening_label);
        } else if (entry.kind === "surface") {
            add("采集质量", data.quality);
            add("使用边界", data.measurement_boundary);
        }
        return result;
    }
    const description = entry => fields(entry)[0]?.join(" ") || entry.summary || kind(entry)[0];
    const keyList = items => `<dl class="keylist">${items.map(([name, value]) =>
        `<div><dt>${escape(name)}</dt><dd>${escape(value)}</dd></div>`).join("")}</dl>`;
    const row = (entry, current = false) => `<button type="button" class="hist-row" data-record="${escape(entry.id)}"${current ? ' aria-current="true"' : ''}>
        ${glyph(entry)}<span class="hist-copy"><span class="grow">
        <strong>${escape(rowTitle(entry))}</strong><small>${escape(description(entry))}</small></span>
        <time datetime="${escape(entry.recorded_at)}">${date(entry.recorded_at)}</time>${icon("chevron", 14)}</span></button>`;

    // Only the identifier travels in the fragment. Resolve it again against the destination's current scope.
    const recordLink = (entry, page = "personal-case") =>
        `${page}.html#entry=${encodeURIComponent(entry.id)}`;
    const requested = () => new URLSearchParams(location.hash.slice(1)).get("entry");
    function dialog(title, body, footer = "") {
        const node = document.createElement("dialog");
        node.className = "record-sheet";
        node.setAttribute("aria-label", title);
        node.innerHTML = `<div class="sheet-head"><h2>${escape(title)}</h2>
            <button type="button" class="btn tiny" data-dismiss aria-label="关闭">${icon("close", 18)}</button></div>
            <div class="modal-body">${body}</div>${footer ? `<footer>${footer}</footer>` : ""}`;
        node.addEventListener("click", event => {
            if (event.target.closest("[data-dismiss]")) node.close();
        });
        node.addEventListener("close", () => node.remove(), {once: true});
        document.body.append(node);
        node.showModal();
        return node;
    }
    function inspect(entry) {
        const note = entry.payload?.note || entry.summary;
        const body = `<div class="row">${glyph(entry)}${kind(entry)[0]} · ${date(entry.recorded_at, true)}</div>
            ${keyList(fields(entry))}${note ? `<p class="rec-note">${escape(note)}</p>` : ""}`;
        return dialog(entry.title || "记录详情", body,
            `<a class="btn primary" href="${recordLink(entry)}">在档案中查看</a>`);
    }
    function clearDialogs() {
        document.querySelectorAll("dialog.record-sheet").forEach(node => { node.close(); node.remove(); });
    }
    window.Followup = {kind, rowTitle, escape, icon, glyph, date, fields, description, keyList, row, recordLink, requested, dialog, inspect, clearDialogs};
    document.querySelectorAll("[data-followup-icon]").forEach(host => {
        host.outerHTML = icon(host.dataset.followupIcon, Number(host.dataset.size) || 20);
    });
})();
