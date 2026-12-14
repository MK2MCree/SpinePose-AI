// The snapshot above the detailed dashboard is scoped to the authenticated workspace.
// Keep protocol groups separate and only link measurements back to visible records.
function renderFollowupSummary(root, workspace) {
    const {date, row, inspect, icon, keyList, escape, dialog} = window.Followup;
    const entries = workspace.legacy_timeline || [];
    const byId = new Map(entries.map(item => [String(item.id), item]));
    const recent = entries.find(item => item.kind === "checkin");
    const plan = workspace.rehab_plans?.find(item => item.state === "active");
    const details = plan?.plan ?? plan?.plan_json ?? {};
    const total = details.planned_sessions;
    const done = details.completed_sessions;
    const hasGoal = Number.isSafeInteger(total) && Number.isSafeInteger(done) && total > 0 && done >= 0;
    const percent = hasGoal ? Math.min(100, done * 100 / total) : 0;
    const arrow = icon("chevron", 16);
    const progress = `<span class="plan-ring" aria-hidden="true"><svg viewBox="0 0 172 172">
 <defs>
  <linearGradient id="half1" gradientUnits="userSpaceOnUse" x1="86" y1="16" x2="86" y2="156"><stop stop-color="#ff355e"/><stop offset=".52" stop-color="#ff1f62"/><stop offset="1" stop-color="#fa2b7b"/></linearGradient>
  <linearGradient id="half2" gradientUnits="userSpaceOnUse" x1="86" y1="156" x2="16" y2="86"><stop stop-color="#fa2b7b"/><stop offset=".66" stop-color="#ff496a"/><stop offset="1" stop-color="#ff7052"/></linearGradient>
 </defs>
 <g stroke-width="26" fill="none" stroke-linecap="round">
 <circle cx="86" cy="86" r="70" class="ring-base"/>
 <path pathLength="50" stroke-dasharray="${Math.min(50, percent)} 50" d="M86 16A70 70 0 0 1 86 156" stroke="${percent ? 'url(#half1)' : 'none'}"/>
 <path pathLength="50" stroke-dasharray="${Math.max(0, percent - 50)} 50" d="M86 156A70 70 0 0 1 86 16" stroke="${percent > 50 ? 'url(#half2)' : 'none'}"/>
 </g>
 <path d="M78 16h16m-5.5-5.5L94 16l-5.5 5.5" fill="none" stroke="${percent ? 'white' : 'none'}" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>
 </svg><span class="num">${Math.round(percent)}<small>%</small></span></span>`;
    function planView() {
        if (!hasGoal) return `<a class="plan-entry plan-empty" href="${plan ? "health-agent.html" : "personal-case.html?modal=questionnaire"}">
            ${icon(plan ? "calendar" : "clip", 34)}<span class="plan-text"><span class="summary-label">${plan ? "查看本期计划" : "健康问卷"}</span>
            <span class="status">${plan ? "计划未设置次数" : workspace.questionnaire ? "查看或更新问卷" : "填写问卷，建立随访记录"}</span></span>${arrow}</a>`;
        return `<button class="plan-entry" data-plan aria-label="本期计划完成 ${done} 次，共 ${total} 次，进度 ${Math.round(percent)}%，查看计划">
            ${progress}<span class="plan-text"><span class="summary-label">本期计划</span>
            <span class="score num">${done}<small> / ${total} 次</small></span>
            <span class="status plan-left">剩余 ${Math.max(0, total - done)} 次</span></span>${arrow}</button>`;
    }
    function checkinView() {
        if (!recent) return `<a class="latest latest-empty" href="personal-case.html?modal=checkin">
            <span class="latest-head"><span class="summary-label">${icon("heart",19)}状态打卡</span><span class="status">添加记录</span>${arrow}</span>
            <span class="latest-note">还没有打卡记录。可以记录运动时长、疼痛感和日常活动情况。</span></a>`;
        const p = recent.payload || {};
        const values = [["运动时长", p.exercise_minutes, "分钟"], ["疼痛自评", p.pain_score, "/ 10"], ["活动受限", p.activity_limit, "/ 10"]];
        return `<button class="latest" data-record="${escape(recent.id)}">
            <span class="latest-head"><span class="summary-label">${icon("heart",19)}${escape((recent.title || "状态打卡").replace("周状态打卡","周打卡"))}</span>
            <span class="status">${date(recent.recorded_at)}</span>${arrow}</span>
            <span class="latest-values">${values.map(([k, value, unit]) =>
                `<span><span class="muted">${k}</span><span class="score num">${value == null ? "—" : escape(value)}<small>${value == null ? "" : " " + unit}</small></span></span>`).join("")}</span>
            <span class="latest-note">${escape(p.note || recent.summary)}</span></button>`;
    }

    const definitions = [
        ["LL", "腰椎前凸角", "dr", "LL", "DR", 60, p => p.angles?.LL],
        ["疼痛", "疼痛自评", "checkin", "pain_score", "状态打卡", 10, p => p.pain_score],
        ["活动", "活动受限", "checkin", "activity_limit", "状态打卡", 10, p => p.activity_limit],
        ["Cobb", "Cobb 角", "clinical", "cobb_angle", "临床记录", 40, p => p.cobb_angle],
    ];
    function measurements([key, label, kind, metric, source, max, extract]) {
        const unit = kind === "checkin" ? " / 10" : "°";
        const series = (workspace.insights?.series || []).filter(s => s.kind === kind &&
            s.metric === metric && (kind === "checkin" ? s.unit === "分" : ["deg","°"].includes(s.unit)));
        const groups = workspace.demo ? [entries.filter(e => e.kind === kind)
            .map(e => ({entry: e, value: extract(e.payload || {})}))] :
            series.map(s => s.points.map(p => ({entry: byId.get(String(p.entry_id)), value: p.value})));
        // The timeline is newest first, including the order of repeated measurements on a single day.
        const order = new Map(entries.map((item, index) => [item, index]));
        const ordered = groups.map(group => group.filter(p => p.entry?.kind === kind && Number.isFinite(p.value))
            .sort((a, b) => order.get(a.entry) - order.get(b.entry)));
        const latestGroup = ordered.filter(points => points.length)
            .sort((a, b) => order.get(a[0].entry) - order.get(b[0].entry))[0] || [];
        return {key, label, source, unit, max, points: latestGroup.slice(0, 2).reverse()};
    }
    const metrics = definitions.map(measurements);
    let active = metrics.find(s => s.points.length) || metrics[0];
    let point = active.points.at(-1);
    function chart() {
        const {key, label, source, unit, points} = active;
        const tabs = metrics.map(m =>
            `<button type="button" class="btn" data-metric="${m.key}" aria-pressed="${m === active}">${m.key}</button>`).join("");
        const head = `<div class="chart-head between wrap"><h2>随访指标</h2><div class="seg metric-tabs" role="group" aria-label="选择随访指标">${tabs}</div></div>`;
        if (!point) return head + `<div class="surface chart-content quiet-empty">
            ${icon("chart", 32)}<h3>暂无${label}记录</h3><a class="btn link" href="personal-case.html">查看健康档案</a></div>`;
        const step = key === "LL" ? 20 : key === "Cobb" ? 10 : 2;
        const max = Math.max(active.max, Math.ceil(Math.max(...points.map(p => p.value)) / step) * step);
        const min = Math.min(0, Math.floor(Math.min(...points.map(p => p.value)) / step) * step);
        const y = n => (n - min) * 100 / (max - min);
        const tickStep = step * Math.ceil((max - min) / step / 5);
        const ticks = Array.from({length: 6}, (_, i) => min + i * tickStep).filter(n => n <= max);
        const note = points.length === 1 ? "这一组只有一条记录。" : "分开显示最近两次记录，点按柱形查看原值。";
        return head + `<div class="surface chart-content">
            <div class="plot-head">
              <div aria-live="polite"><div class="plot-kind">${label}<span> · ${source}</span></div>
              <strong class="plot-main num">${point.value}<small class="${unit === "°" ? "" : "out-of"}">${unit}</small></strong></div>
              <button type="button" class="plot-go" data-record="${escape(point.entry.id)}">
                <span>查看原记录 ${icon("chevron", 13)}</span><time>${date(point.entry.recorded_at, true)}</time></button>
            </div>
            <div class="plot" role="group" aria-label="${label}，点按柱形选择记录">
              ${ticks.map(t => `<div class="tick" style="bottom:${y(t)}%"><span class="num">${t}</span></div>`).join("")}
              <div class="plot-bars">${points.map((p, i) =>
                  `<button type="button" class="plot-bar" data-point="${i}" aria-pressed="${p === point}"
                    aria-label="${date(p.entry.recorded_at, true)} ${p.value}${unit}">
                    <span class="bar" aria-hidden="true" style="height:${Math.abs(y(p.value) - y(0))}%;bottom:${Math.min(y(p.value), y(0))}%">
                      <span class="num">${p.value}${unit === "°" ? "°" : ""}</span>
                    </span><small>${date(p.entry.recorded_at)}</small></button>`).join("")}
              </div>
            </div>
            <button type="button" class="chart-note" data-info>${icon("info", 16)}<span>${note}</span></button>
          </div>`;
    }
    root.innerHTML = `<section class="summary-panel surface" aria-label="最近进度">${planView()}${checkinView()}</section>
        <div class="health-bottom"><section id="chartCard">${chart()}</section>
        <section class="recent"><div class="between"><h2>近期记录</h2>
            <a href="personal-case.html" class="btn link trail">${icon("chevron", 14)}全部 ${entries.length} 条</a></div>
            <div class="surface timeline">${entries.length ? entries.slice(0, 4).map(e => row(e)).join("") :
                '<div class="quiet-empty"><h3>还没有记录</h3><a class="btn link" href="personal-case.html?modal=checkin">添加状态打卡</a></div>'}</div>
        </section></div>`;
    root.hidden = false;
    root.onclick = event => {
        const button = event.target.closest("button");
        if (!button) return;
        const action = button.dataset;
        if (action.record && byId.has(action.record)) inspect(byId.get(action.record));
        if ("plan" in action) {
            const rows = [["已完成", done + " 次"], ["计划总数", total + " 次"], ["剩余", Math.max(0, total - done) + " 次"]];
            if (typeof details.next_session === "string") rows.push(["下一次", details.next_session]);
            dialog("本期计划", keyList(rows) + "<p>计划次数与打卡时长分别记录。</p>");
        }
        if ("info" in action) dialog(active.label, "<p>仅列出本病例最近同组记录。体表 RGB 不进入 DR 序列。完整记录与比较条件请查看下方数据表。</p>" +
            keyList(active.points.map(p => [date(p.entry.recorded_at, true), p.value + active.unit])));
        if (action.metric || "point" in action) {
            if (action.metric) {
                active = metrics.find(s => s.key === action.metric);
                point = active.points.at(-1);
            } else point = active.points[Number(action.point)];
            const card = root.querySelector("#chartCard");
            card.innerHTML = chart();
            card.querySelector(action.metric ? ".metric-tabs [aria-pressed=true]" : ".plot-bar[aria-pressed=true]")?.focus({preventScroll:true});
        }
    };
}

const healthHub = {
    demoMode: false,
    activeCaseId: "",
    accessState: "full",
    el(id) { return document.getElementById(id); },
    async request(url) {
        const response = await fetch(url, { credentials: "same-origin" });
        const data = await response.json().catch(() => ({}));
        if (!response.ok || data.code !== 200) throw new Error(data.message || data.detail || "病例工作台暂时无法读取。");
        return data;
    },
    formatDate(value) {
        if (!value) return "刚刚";
        if (typeof value === "number") return new Date(value * 1000).toLocaleDateString("zh-CN", { month: "numeric", day: "numeric" });
        const [year, month, day] = String(value).split("-");
        return year && month && day ? `${month}.${day}` : String(value);
    },
    timeValue(value) {
        if (typeof value === "number") return value > 100000000000 ? value : value * 1000;
        const parsed = Date.parse(String(value || ""));
        return Number.isFinite(parsed) ? parsed : 0;
    },
    latest(entries, kind) { return (entries || []).find((entry) => entry.kind === kind) || null; },
    setText(id, value) { const node = this.el(id); if (node) node.textContent = value; },
    pill(label, icon, color) {
        const item = document.createElement("span");
        item.className = "tag";
        item.innerHTML = `<i class="fa-solid ${icon}" style="color:${color}"></i> ${label}`;
        return item;
    },
    evidenceCard(definition) {
        const card = document.createElement("article");
        card.className = "evidence";
        const top = document.createElement("div");
        top.className = "evidence-top";
        const icon = document.createElement("span");
        icon.className = "evidence-icon";
        icon.innerHTML = `<i class="fa-solid ${definition.icon}"></i>`;
        const source = document.createElement("span");
        source.className = "source";
        source.textContent = definition.source;
        top.append(icon, source);
        const title = document.createElement("h3"); title.textContent = definition.title;
        const state = document.createElement("strong"); state.textContent = definition.state;
        const note = document.createElement("p"); note.textContent = definition.note;
        card.append(top, title, state, note);
        if (definition.asset) {
            const media = document.createElement("figure");
            media.className = "evidence-media";
            const image = document.createElement("img");
            image.src = definition.asset;
            image.alt = definition.assetAlt || `${definition.title} 可视化资料`;
            image.loading = "lazy";
            const caption = document.createElement("figcaption");
            caption.textContent = definition.assetLabel || "本地可视化资料";
            media.append(image, caption);
            card.append(media);
        }
        card.append(this.pill(definition.tag, definition.tagIcon, definition.color));
        return card;
    },
    renderEvidence(workspace) {
        const entries = workspace.legacy_timeline || [];
        const questionnaire = workspace.questionnaire?.triage;
        const dr = this.latest(entries, "dr");
        const rgb = this.latest(entries, "rgb");
        const video = (workspace.gait_jobs || [])[0] || this.latest(entries, "video");
        const demoAsset = (key) => workspace.demo ? window.MindSpineDemo?.asset?.(key) || "" : "";
        const advancedTasks = (workspace.assessments || []).filter((item) => ["ctmr", "multicam", "surface", "motion"].some((term) => String(item.kind).includes(term)));
        const advanced = advancedTasks[0];
        const definitions = [
            questionnaire ? {
                title: "安全分流", icon: "fa-clipboard-check", source: workspace.demo ? "演示规则引擎" : "规则引擎", state: this.triageName(questionnaire.risk_level),
                note: questionnaire.message || "仅反映本问卷覆盖的规则。", tag: questionnaire.data_complete ? "资料完整" : "待补全", tagIcon: questionnaire.data_complete ? "fa-check" : "fa-triangle-exclamation", color: questionnaire.data_complete ? "#61d6a2" : "#f8c56a", available: true,
            } : { title: "安全分流", icon: "fa-clipboard-check", source: "规则引擎", state: "尚未建立", note: "需要先完成最小安全分流。", tag: "待开始", tagIcon: "fa-circle", color: "#9299a8", available: false },
            dr ? {
                title: "DR / X 光", icon: "fa-x-ray", source: workspace.demo ? "本地授权资料" : "既有影像链路", state: dr.status === "completed" ? "已有测量结果" : "资料已归档", note: dr.status === "completed" ? "原始 DR 与算法可视化分开保存；LL、SS/SA、LCA、LCI 为独立病例事实。" : dr.summary || "等待可用影像结果。", tag: dr.status === "completed" ? (workspace.demo ? "演示记录 · 非诊断" : "原链路") : "待处理", tagIcon: "fa-ruler-combined", color: "#8f9cff", asset: demoAsset("real_lateral_dr"), assetAlt: "本地原始侧位 DR 图像", assetLabel: "原始侧位 DR / X 光 · 本地", available: true,
            } : { title: "DR / X 光", icon: "fa-x-ray", source: "既有影像链路", state: "尚未添加", note: "可导入已有影像；系统不会自动开检查。", tag: "可选资料", tagIcon: "fa-plus", color: "#9299a8", available: false },
            rgb ? {
                title: "体表 RGB", icon: "fa-person", source: workspace.demo ? "本地授权体表资料" : "既有 RGB 链路", state: rgb.status === "completed" ? "已有分析资料" : "资料已归档", note: rgb.summary || "体表资料与影像测量保持独立。", tag: rgb.status === "completed" ? (workspace.demo ? "演示记录 · 非诊断" : "原链路") : "待处理", tagIcon: "fa-camera", color: "#b6a4ff", asset: demoAsset("surface_rgb"), assetAlt: "本地体表 RGB 图像", assetLabel: "体表 RGB · 本地", available: true,
            } : { title: "体表 RGB", icon: "fa-person", source: "既有 RGB 链路", state: "尚未添加", note: "体表照片不能替代 X 光或临床测量。", tag: "可选资料", tagIcon: "fa-plus", color: "#9299a8", available: false },
            video ? {
                title: "动作 / 步态视频", icon: "fa-person-walking", source: workspace.demo ? "本地视频流程素材" : "独立 Worker", state: workspace.demo ? "协议任务已完成" : ({completed:"分析完成",queued:"等待计算",running:"正在分析",rejected:"需调整素材",failed:"分析失败",cancelled:"已取消",prepared:"素材已保存"}[video.status] || "已归档"), note: workspace.demo ? "采集质量与协议完整性为界面示例。" : (video.message || "打开步态工作区查看轮廓、跟踪与三类模型分数。"), tag: workspace.demo ? "演示任务 · 非诊断" : "ScoNet · V2.0.1", tagIcon: workspace.demo ? "fa-flask" : "fa-clock", color: "#f8c56a", asset: demoAsset("video_pose"), assetAlt: "视频姿态叠加帧", assetLabel: "视频姿态叠加帧 · 静态预览", available: true,
            } : { title: "动作 / 步态视频", icon: "fa-person-walking", source: "独立 Worker", state: "尚未添加", note: "导入行走视频，开始轮廓与跟踪分析。", tag: "可添加", tagIcon: "fa-lock", color: "#9299a8", available: false },
            advanced ? {
                title: "专业 / 三维任务", icon: "fa-cubes", source: workspace.demo ? "本地点云可视化" : "隔离复现工具", state: workspace.demo ? `${advancedTasks.length} 项任务已完成` : this.assessmentState(advanced.state), note: workspace.demo ? "体表点云为视觉档案；非尺度测量，不与原始 X 光或医学分割混同。" : "CT/MR、三维或多相机任务均需独立验收和人工复核。", tag: workspace.demo ? "演示任务 · 非诊断" : (advanced.tool_version || "受控任务"), tagIcon: "fa-shield-halved", color: "#f8c56a", asset: demoAsset("torso_point_cloud"), assetAlt: "体表点云可视化", assetLabel: "体表点云 · 视觉档案", available: true,
            } : { title: "专业 / 三维任务", icon: "fa-cubes", source: "隔离复现工具", state: "尚未申请", note: "未验收工具不能生成患者可用结论。", tag: "人工复核", tagIcon: "fa-user-doctor", color: "#9299a8", available: false },
        ];
        const grid = this.el("hub-evidence-grid");
        grid.replaceChildren(...definitions.map((item) => this.evidenceCard(item)));
        const covered = definitions.filter((item) => item.available).length;
        this.setText("hub-coverage-title", `${covered} / ${definitions.length} 模态`);
        this.setText("hub-coverage-note", covered ? "已记录的资料会保留各自来源与边界。" : "先从安全分流或已有资料开始。" );
        this.setText("hub-quality-state", workspace.demo ? "演示：只比较协议与质量均匹配的数据" : (covered ? "不把不同条件的数据强行比较" : "等待首项病例事实"));
    },
    triageName(risk) {
        return { routine: "常规随访", attention: "谨慎随访", soon: "尽快线下复核", urgent: "优先线下评估", incomplete: "信息不完整" }[risk] || "待完成";
    },
    assessmentState(state) {
        return { draft: "等待确认", queued: "已排队", running: "正在处理", completed: "已完成", needs_review: "等待人工复核", failed: "处理失败", cancelled: "已取消" }[state] || "状态待确认";
    },
    renderTriage(workspace) {
        const triage = workspace.questionnaire?.triage || {};
        const risk = String(triage.risk_level || "unknown");
        const view = {
            urgent: ["优先线下评估", triage.message || "筛查提示需要优先线下评估。", "health-agent.html?prompt=我需要申请人工复核", "查看复核任务", "fa-circle-exclamation", "出现高优先级规则"],
            soon: ["尽快安排线下复核", triage.message || "筛查提示需要尽快咨询线下专业人员。", "health-agent.html?prompt=我需要申请人工复核", "查看复核任务", "fa-triangle-exclamation", "当前不生成自动计划"],
            attention: ["补齐资料后谨慎随访", triage.message || "当前资料提示需要谨慎随访。", "personal-case.html?modal=questionnaire", "更新安全分流", "fa-circle-info", "仅提供资料整理与安全提醒"],
            routine: ["选择下一项有价值的资料", triage.message || "本问卷未触发覆盖规则中的高优先级信号。", "personal-workspace.html", "添加评估资料", "fa-circle-check", "不等于排除疾病"],
            incomplete: ["补全安全分流", triage.message || "必填主观评分尚未完成。", "personal-case.html?modal=questionnaire", "补全问卷", "fa-circle-question", "自动计划保持关闭"],
            unknown: ["先建立安全边界", "在解释资料或提出计划前，需要先填写本次健康问卷。", "personal-case.html?modal=questionnaire", "完成安全分流", "fa-circle-question", "需要两项必填主观评分"],
        }[risk] || ['重新核对问卷', '分流状态需复核。', 'personal-case.html?modal=questionnaire', '查看问卷', 'fa-circle-question', '待复核'];
        if (workspace.demo && risk === "routine") {
            view[0] = "本轮随访已完成，等待下一次同协议复测";
            view[1] = "演示病例已整合问卷、影像、动作质控、体表档案与康复打卡；下一步是保留可比较条件下的复测。";
            view[2] = "personal-case.html?demo=1";
            view[3] = "查看完整演示档案";
            view[5] = "已完成 · 演示分流";
        }
        this.setText("hub-next-title", view[0]); this.setText("hub-next-note", view[1]);
        const action = this.el("hub-next-action"); action.hidden = false; action.href = view[2]; action.innerHTML = `${view[3]} <i class="fa-solid fa-arrow-right"></i>`;
        this.setText("hub-triage-title", this.triageName(risk)); this.setText("hub-triage-note", triage.analysis || triage.message || "问卷尚未建立安全分流边界。"); this.setText("hub-triage-state", view[5]);
        this.el("hub-triage-icon").className = `fa-solid ${view[4]} ${risk === "urgent" || risk === "soon" ? "text-si-danger" : risk === "routine" ? "text-si-success" : "text-si-accent"}`;
    },
    activityItem(item) {
        const row = document.createElement("article"); row.className = "feed-item";
        const icon = document.createElement("span"); icon.className = "feed-icon"; icon.innerHTML = `<i class="fa-solid ${item.icon}"></i>`;
        const body = document.createElement("div"); const title = document.createElement("strong"); title.textContent = item.title; const note = document.createElement("p"); note.textContent = item.note; body.append(title, note);
        const date = document.createElement("time"); date.textContent = this.formatDate(item.date);
        row.append(icon, body, date); return row;
    },
    renderFeed(workspace) {
        const source = [
            ...(workspace.legacy_timeline || []).map((item) => ({ date: item.created_at || item.recorded_at, icon: { dr: "fa-x-ray", rgb: "fa-camera", video: "fa-person-walking", surface: "fa-cubes", clinical: "fa-stethoscope", checkin: "fa-heart-pulse" }[item.kind] || "fa-file", title: item.title || "病例资料", note: item.summary || "已写入个人病例。" })),
            ...(workspace.assessments || []).map((item) => ({ date: item.created_at, icon: "fa-gears", title: item.kind || "受控评估任务", note: `${this.assessmentState(item.state)} · ${item.tool_version || "工具版本待确认"}` })),
            ...(workspace.review_tasks || []).map((item) => ({ date: item.created_at, icon: "fa-user-doctor", title: "人工复核任务", note: item.summary || "等待受邀医生或病例所有者处理。" })),
        ].sort((a, b) => this.timeValue(b.date) - this.timeValue(a.date)).slice(0, 6);
        const feed = this.el("hub-feed"); feed.replaceChildren();
        if (!source.length) {
            const empty = document.createElement("p"); empty.className = "mt-4 text-sm text-si-muted"; empty.textContent = "还没有病例事实。先完成安全分流，或添加一项已有资料。"; feed.append(empty); return;
        }
        feed.append(...source.map((item) => this.activityItem(item)));
    },
    renderInsights(workspace) {
        this.activeCaseId = workspace.demo ? "demo" : String(workspace.case?.id || "");
        window.MindSpineDashboardContext = {
            caseId: this.activeCaseId,
            demo: Boolean(workspace.demo),
            role: workspace.case?.role,
            initialInsights: workspace.demo ? undefined : workspace.insights,
            demoCase: workspace.demo ? window.MindSpineDemo?.personalCase?.() : undefined,
        };
        window.dispatchEvent(new CustomEvent("spineinsight:dashboard-context"));
    },
    applyAccessState(detail) {
        if (this.demoMode || !detail || detail.caseId !== this.activeCaseId || !["denied", "restricted"].includes(detail.state)) return;
        const restricted = detail.state === "restricted";
        this.accessState = detail.state;
        this.setText("hub-date", "");
        const banner = document.querySelector(".briefing");
        if (banner) { banner.hidden = false; banner.classList.remove("priority"); }
        const root = this.el("followup-view");
        if (root) root.onclick = null;
        window.Followup?.clearDialogs();
        this.setText("hub-case-title", restricted ? "授权研究病例" : "病例访问已失效");
        this.setText("hub-next-title", restricted ? "当前为研究只读视图" : "当前账号已无权查看此病例");
        this.setText("hub-next-note", restricted ? "这里只展示授权范围内的统计与测量记录，不提供资料编辑、问卷填写或病例成员管理。" : "页面中的病例资料已清除。请重新登录，或联系病例所有者核实访问权限。");
        // Remove the legacy DOM as well as the React data; hidden personal content
        // must not survive a permission revocation or a downgrade to research access.
        for (const selector of [".briefing-footer", ".summary-stack", ".matrix", ".activity-grid", "#followup-view", ".quick-check"]) {
            const section = document.querySelector(selector);
            if (section) { section.replaceChildren(); section.hidden = true; section.style.display = "none"; }
        }
        document.querySelectorAll(".si-topnav a:not([aria-current='page'])").forEach((link) => {
            link.removeAttribute("href"); link.setAttribute("aria-disabled", "true"); link.setAttribute("tabindex", "-1");
        });
    },
    render(workspace) {
        if (!workspace.demo && workspace.case?.role === "researcher") {
            this.renderInsights(workspace);
            this.applyAccessState({ caseId: this.activeCaseId, state: "restricted" });
            return;
        }
        const legacy = workspace.legacy_overview || {};
        const recent = workspace.legacy_timeline?.[0];
        const heading = this.el("hub-date");
        heading.textContent = recent ? Followup.date(recent.recorded_at, true) : "";
        const risk = workspace.questionnaire?.triage?.risk_level;
        const banner = document.querySelector(".briefing");
        banner.classList.toggle("priority", risk === "urgent" || risk === "soon");
        // The current triage always stays above routine follow-up when there is an alert.
        banner.hidden = risk === "routine";
        document.querySelector(".overview").classList.toggle("example", Boolean(workspace.demo));
        renderFollowupSummary(this.el("followup-view"), workspace);
        const count = workspace.insights?.summary?.total_records ?? legacy.total_entries ?? 0;
        this.setText("hub-case-title", workspace.case?.title || "我的脊柱健康病例");
        this.setText("hub-fact-count", `${count} 条档案记录`);
        this.renderTriage(workspace); this.renderEvidence(workspace); this.renderInsights(workspace); this.renderFeed(workspace);
        const open = workspace.insights?.summary?.open_reviews ??
            (workspace.review_tasks || []).filter((item) => !["completed", "resolved", "approved", "cancelled"].includes(item.state || item.status)).length;
        this.setText("hub-review-title", open ? `${open} 项待复核` : "暂无待复核");
        this.setText("hub-review-note", open ? "高优先级信号和未验收任务将在人工队列中保留。" : (workspace.demo ? "演示病例没有待复核任务。" : "出现需复核状态时，这里会形成可追踪任务。"));
        this.setText("hub-consent-state", workspace.demo ? "演示模式 · 未发送数据" : (workspace.consent?.external_ai_allowed ? "AI 病例解读已开启" : "仅本地运行"));
        this.setText("hub-agent-state", workspace.demo ? "本地合成数据；不调用外部模型" : (workspace.consent?.external_ai_allowed ? "结合病例上下文与检索知识进行解读" : "没有向外部模型发送病例资料"));
    },
    async init() {
        try {
            this.demoMode = Boolean(window.MindSpineDemo?.useWorkspace?.());
            const selectedCase = new URLSearchParams(window.location.search).get("case_id");
            const data = this.demoMode ? {} : await this.request(`/api/cases/${selectedCase ? encodeURIComponent(selectedCase) : "default"}/workspace`);
            const workspace = this.demoMode ? window.MindSpineDemo.workspace() : (data.workspace || {});
            if (!this.demoMode) {
                if (!workspace.case?.id || (selectedCase && selectedCase !== workspace.case.id) ||
                    (workspace.insights && (workspace.insights.case_id !== workspace.case.id ||
                    workspace.insights.case?.role !== workspace.case.role))) {
                    throw new Error("所选病例或访问范围已变化，请重新载入。");
                }
                window.MindSpineCaseContext?.setCaseId?.(workspace.case.id);
            }
            window.MindSpineDemo?.decorateLinks?.();
            if (this.demoMode) window.MindSpineDemo.revealBanner();
            this.render(workspace);
        }
        catch (error) {
            this.setText("hub-next-title", "病例工作台暂时不可用"); this.setText("hub-next-note", error.message); this.setText("hub-case-title", "请登录后继续");
            window.MindSpineDashboardContext = { caseId: "", demo: false, error: error.message || "病例载入失败，请刷新页面。" };
            window.dispatchEvent(new CustomEvent("spineinsight:dashboard-context"));
        }
    },
};
window.addEventListener("spineinsight:case-access-state", (event) => healthHub.applyAccessState(event.detail));
document.addEventListener("DOMContentLoaded", () => healthHub.init());
