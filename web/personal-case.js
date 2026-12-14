const personalCaseApp = {
    data: null,
    agentWorkspace: null,
    agentActionTokens: new Map(),
    activeTrend: "dr_ll",
    activeFilter: "all",
    demoMode: false,

    el(id) {
        return document.getElementById(id);
    },

    init() {
        this.setupArchive();
        this.bindClick("btn-case-edit-profile", () => this.openModal("profile"));
        this.bindClick("btn-case-new-clinical", () => this.openModal("clinical"));
        this.bindClick("btn-case-new-checkin", () => this.openModal("checkin"));
        this.bindClick("btn-agent-questionnaire", () => this.openModal("questionnaire"));
        this.bindClick("btn-case-view-questionnaire", () => this.openModal("questionnaire"));
        this.bindClick("btn-agent-toggle-consent", () => this.toggleAgentConsent());
        this.bindClick("btn-case-print", () => window.print());
        this.bindClick("btn-case-modal-close", () => this.closeModal());

        this.el("case-modal-layer")?.addEventListener("click", (event) => {
            if (event.target === this.el("case-modal-layer")) this.closeModal();
        });
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") this.closeModal();
        });

        this.el("case-trend-tabs")?.addEventListener("click", (event) => {
            const button = event.target.closest("button[data-trend]");
            if (!button) return;
            this.activeTrend = button.dataset.trend;
            this.renderTrend();
        });
        this.el("case-filter-tabs")?.addEventListener("click", (event) => {
            const button = event.target.closest("button[data-filter]");
            if (!button) return;
            this.drill = false;
            this.activeFilter = button.dataset.filter;
            this.renderEntries();
        });

        this.el("case-profile-form")?.addEventListener("submit", (event) => this.saveProfile(event));
        this.el("case-clinical-form")?.addEventListener("submit", (event) => this.saveClinical(event));
        this.el("case-checkin-form")?.addEventListener("submit", (event) => this.saveCheckin(event));
        this.el("case-questionnaire-form")?.addEventListener("submit", (event) => this.saveQuestionnaire(event));
        this.el("agent-chat-form")?.addEventListener("submit", (event) => this.sendAgentMessage(event));
        this.requestedModal = new URLSearchParams(window.location.search).get("modal");
        this.load();
    },

    bindClick(id, handler) {
        this.el(id)?.addEventListener("click", handler);
    },

    readOnlyDemo() {
        if (!this.demoMode) return false;
        this.flash("演示病例为只读数据；不会修改你的真实档案。", "success");
        return true;
    },

    async request(url, options = {}) {
        const response = await fetch(url, { credentials: "same-origin", ...options });
        let data = {};
        try {
            data = await response.json();
        } catch (_) {
            // Let the HTTP error below provide a safe message for non-JSON gateway responses.
        }
        if (!response.ok || data.code !== 200) {
            throw new Error(data.message || data.detail || `请求未成功（HTTP ${response.status}）`);
        }
        return data;
    },

    unavailable() {
        this.data = null;
        this.agentWorkspace = null;
        Followup.clearDialogs();
        this.agentActionTokens.clear();
        this.requestedModal = null;
        this.closeModal();
        const shell = document.querySelector("main");
        if (!shell) return;
        const panel = document.createElement("section");
        panel.setAttribute("role", "alert");
        panel.className = "case-card ledger-error";
        const heading = document.createElement("h1");
        heading.textContent = "所选病例不可用";
        const hint = document.createElement("p");
        hint.textContent = "档案未显示。请核对病例和协作权限。如果连接中断，请在恢复后重试。";
        const retry = document.createElement("button");
        retry.type = "button";
        retry.textContent = "重新载入";
        retry.className = "si-btn si-btn-primary";
        retry.addEventListener("click", () => window.location.reload());
        const back = document.createElement("button");
        back.type = "button";
        back.textContent = "返回健康中心";
        back.className = "si-btn si-btn-secondary";
        // The default navigation decorator inherits case_id. Leave that context explicitly.
        back.addEventListener("click", () => window.location.assign("health-home.html?mode=real"));
        panel.append(heading, hint, retry, back);
        shell.replaceChildren(panel);
    },

    async load() {
        const epoch = this.ledgerEpoch = (this.ledgerEpoch || 0) + 1;
        const search = new URLSearchParams(window.location.search);
        const selected = search.get("case_id");
        try {
            this.demoMode = Boolean(window.MindSpineDemo?.usePersonalCase?.());
            this.scoped = !this.demoMode && Boolean(selected) && search.get("scope") !== "account";
            const url = this.scoped ? `/api/personal-case?case_id=${encodeURIComponent(selected)}` : "/api/personal-case";
            const data = this.demoMode ? window.MindSpineDemo.personalCase() : (await this.request(url)).case;
            if (epoch !== this.ledgerEpoch) return;
            if (this.scoped && (data?.case_id !== selected || !["patient", "owner", "clinician"].includes(data.role))) {
                this.unavailable();
                return;
            }
            // Check both responses before showing the timeline, including changes of role in flight.
            this.data = data;
            this.shared = this.scoped && data.role !== "owner";
            if (this.shared && this.requestedModal === "profile") this.requestedModal = null;
            const ready = await this.loadAgentWorkspace(epoch);
            if (epoch !== this.ledgerEpoch || !ready) return;
            this.el("btn-case-edit-profile").hidden = this.shared;
            if (!this.demoMode) this.el("ledger-context").append(document.querySelector(".case-actions"));
            window.MindSpineDemo?.decorateLinks?.();
            if (this.demoMode) window.MindSpineDemo.revealBanner();
            this.render();
            if (!this.demoMode) this.showLedgerContext();
        } catch (error) {
            if (epoch !== this.ledgerEpoch) return;
            if (selected && !this.demoMode) this.unavailable();
            else this.flash(error.message || "病例档案暂时无法读取。", "error");
            return;
        }
        if (this.requestedModal && ["profile", "clinical", "checkin", "questionnaire"].includes(this.requestedModal)) {
            this.openModal(this.requestedModal);
            this.requestedModal = null;
            const cleanUrl = new URL(window.location.href);
            cleanUrl.searchParams.delete("modal");
            window.history.replaceState({}, "", cleanUrl.pathname + cleanUrl.search);
        }
    },

    showLedgerContext() {
        const target = new URL(window.location.href);
        const title = this.agentWorkspace?.case?.title || "所选病例";
        const count = this.data.entries.length;
        const panel = this.el("ledger-context");
        const link = this.el("ledger-switch");
        if (!panel || !link) return;
        panel.hidden = false;
        this.el("ledger-scope").textContent = this.scoped
            ? `当前仅列出“${title}”最近 ${count} 条记录，趋势按此范围计算。`
            : this.agentWorkspace ? `此处列出本人账号最近 ${count} 条记录。新记录会写入“${title}”。`
            : `此处列出本人账号最近 ${count} 条记录。当前检查未就绪，暂时无法新增记录。`;
        if (this.scoped) target.searchParams.set("scope", "account");
        else target.searchParams.delete("scope");
        target.searchParams.delete("modal");
        target.hash = "";
        link.textContent = this.scoped ? "查看本人账号记录" : "只看当前病例";
        link.href = target.pathname + target.search;
        link.hidden = !target.searchParams.has("case_id");
    },

    async loadAgentWorkspace(epoch = this.ledgerEpoch) {
        if (this.demoMode) {
            this.agentWorkspace = window.MindSpineDemo.workspace();
            this.renderAgent();
            return true;
        }
        const caseId = new URLSearchParams(window.location.search).get("case_id");
        try {
            const data = await this.request(`/api/cases/${caseId ? encodeURIComponent(caseId) : "default"}/workspace`);
            if (epoch !== this.ledgerEpoch) return false;
            const current = data.workspace?.case;
            if (!current?.id || (caseId && current.id !== caseId) ||
                current.role === "researcher" || (this.scoped && current.role !== this.data?.role)) {
                this.unavailable();
                return false;
            }
            this.agentWorkspace = data.workspace;
            window.MindSpineCaseContext?.setCaseId?.(current.id);
            this.renderAgent();
            return true;
        } catch (error) {
            if (epoch !== this.ledgerEpoch) return false;
            if (caseId) {
                this.unavailable();
                return false;
            }
            this.agentWorkspace = null;
            const node = this.el("agent-chat-log");
            if (node) node.textContent = error.message || "Agent 工作台暂时无法读取。";
            return true;
        }
    },

    render() {
        if (!this.data) return;
        this.renderProfile();
        this.renderOverview();
        this.renderTrend();
        this.renderEntries();
        this.renderQuestionnaireSummary();
    },

    renderAgent() {
        const workspace = this.agentWorkspace;
        if (!workspace) return;
        const questionnaire = workspace.questionnaire;
        const triage = questionnaire?.triage || {};
        const riskNames = { routine: "常规随访", attention: "谨慎随访", soon: "尽快线下复核", urgent: "优先线下评估", incomplete: "信息不完整", unknown: "待完成问卷" };
        const risk = triage.risk_level || "unknown";
        this.el("agent-triage-status").textContent = riskNames[risk] || "待完成问卷";
        this.el("agent-triage-note").textContent = triage.message || "完成问卷后才会开启相应的自动化范围。";
        const consentEnabled = Boolean(workspace.consent?.external_ai_allowed);
        this.el("agent-consent-status").textContent = workspace.demo ? "演示本地只读" : (consentEnabled ? "AI 病例解读已开启" : "仅本地");
        this.el("agent-consent-button-label").textContent = workspace.demo ? "演示数据不外发" : (consentEnabled ? "关闭 AI 同意" : "开启 AI 病例解读");
        const reviews = workspace.review_tasks || [];
        this.el("agent-review-count").textContent = `${reviews.length} 项`;
        this.el("agent-kb-status").textContent = `知识库 ${workspace.knowledge?.source_count || 0} 个来源`;
        this.renderAgentMessages(workspace.messages || []);
        this.renderAgentActions(workspace.actions || [], Boolean(workspace.demo));
        this.renderGaitAssessments(workspace.gait_jobs || [], workspace.case?.id);
        this.renderCurrentExam(workspace);
        this.renderThirdPartyStatus(workspace.third_party_reproduction || []);
        this.renderQuestionnaireSummary();
    },

    renderCurrentExam(workspace) {
        const title = this.el("case-current-exam-title");
        if (title) title.textContent = workspace.case?.title || "本次检查资料";
        const list = this.el("case-current-exam-entries");
        if (!list) return;
        list.replaceChildren();
        const entries = workspace.legacy_timeline || [];
        this.el("case-current-exam-count").textContent = String(entries.length);
        for (const entry of entries) {
            list.insertAdjacentHTML("beforeend", Followup.row(entry));
            list.lastElementChild.onclick = () => Followup.inspect(entry);
        }
        if (!entries.length) { const empty = document.createElement("p"); empty.className = "ms-note"; empty.textContent = "当前检查尚无影像或随访记录。"; list.append(empty); }
    },

    renderGaitAssessments(jobs, caseId) {
        const list = this.el("case-gait-list");
        if (!list) return;
        list.replaceChildren();
        const labels = { completed: "已完成", queued: "排队中", running: "分析中", rejected: "需调整素材", failed: "失败", cancelled: "已取消" };
        jobs.forEach((job) => {
            const row = document.createElement("article"); row.className = "ms-panel ms-panel-body";
            const top = document.createElement("div"); top.className = "ms-row between";
            const title = document.createElement("h3"); title.textContent = job.filename || "步态评估";
            const badge = document.createElement("span"); badge.className = `ms-chip ${job.review?.selected ? "good" : ""}`;
            badge.textContent = job.review?.selected ? "本次采用结果" : labels[job.status] || job.status;
            top.append(title, badge);
            const notes = document.createElement("p"); notes.className = "ms-note"; notes.style.marginTop = "8px"; notes.textContent = job.review?.notes || job.message || "";
            const link = document.createElement("a"); link.className = "ms-button"; link.style.marginTop = "12px";
            link.href = `gait-workspace.html?job_id=${encodeURIComponent(job.id || job.job_id)}&case_id=${encodeURIComponent(job.case_id || caseId)}`;
            link.textContent = "查看结果与过程 ↗"; row.append(top, notes, link); list.append(row);
        });
        if (!jobs.length) { const empty = document.createElement("p"); empty.className = "ms-note"; empty.textContent = "当前病例尚无步态评估。"; list.append(empty); }
        const report = this.el("case-gait-report");
        if (report) { report.hidden = !caseId || this.demoMode; report.href = `/api/cases/${encodeURIComponent(caseId)}/report.pdf`; }
    },

    renderQuestionnaireSummary() {
        const questionnaire = this.agentWorkspace?.questionnaire;
        const answers = questionnaire?.answers || {};
        const triage = questionnaire?.triage || {};
        const riskNames = { routine: "常规随访", attention: "谨慎随访", soon: "尽快线下复核", urgent: "优先线下评估", incomplete: "信息不完整" };
        const redFlags = Array.isArray(answers.red_flags) ? answers.red_flags : [];
        const available = Boolean(questionnaire);
        this.el("case-questionnaire-status").textContent = available ? `${riskNames[triage.risk_level] || "已完成"} · ${this.displayDate(questionnaire.created_at)}` : "尚未填写";
        this.el("case-questionnaire-adult-status").textContent = answers.consent_confirmed || answers.adult_confirmed ? "已确认填写" : "待确认";
        const hasPain = answers.pain_score != null && answers.pain_score !== "" && Number.isFinite(Number(answers.pain_score));
        const hasActivityLimit = answers.activity_limit != null && answers.activity_limit !== "" && Number.isFinite(Number(answers.activity_limit));
        this.el("case-questionnaire-pain-status").textContent = hasPain ? `${answers.pain_score} / 10` : "--";
        const functions = answers.daily_function || {};
        const impacted = Object.values(functions).filter(v => !["none", "unknown"].includes(v)).length;
        this.el("case-questionnaire-activity-status").textContent = Object.keys(functions).length ? `${impacted} 项生活活动受影响（逐项记录）` : hasActivityLimit ? `${answers.activity_limit} / 10（旧版自评）` : "--";
        this.el("case-questionnaire-redflag-status").textContent = available ? (redFlags.length ? `${redFlags.length} 项需优先复核` : triage.missing_or_uncertain?.length ? "仍有信息未确认" : "0 项命中（问卷范围内）") : "--";
        this.el("case-questionnaire-analysis").textContent = triage.analysis || triage.message || "尚未建立问卷记录。完成最小安全分流后，这里会展示规则范围、填写情况和后续限制。";
    },

    renderAgentMessages(messages) {
        const log = this.el("agent-chat-log");
        if (!log) return;
        log.replaceChildren();
        if (!messages.length) {
            const empty = document.createElement("p");
            empty.className = "text-sm leading-relaxed text-si-muted";
            empty.textContent = "可以先完成健康问卷，或询问下一步该补充什么资料。";
            log.append(empty);
            return;
        }
        messages.forEach((message) => {
            const card = document.createElement("article");
            const isAssistant = message.role === "assistant";
            card.className = `rounded-xl border p-3 text-sm leading-relaxed ${isAssistant ? "border-si-primary/25 bg-si-primary/[.09] text-si-text" : "border-white/10 bg-white/[.035] text-si-accent"}`;
            const heading = document.createElement("div");
            heading.className = "mb-1 text-[10px] opacity-70";
            heading.textContent = isAssistant ? "Spine health agent" : "你";
            const content = document.createElement("p");
            content.textContent = message.content;
            card.append(heading, content);
            if (isAssistant && Array.isArray(message.evidence) && message.evidence.length) {
                const references = document.createElement("div");
                references.className = "mt-3 flex flex-wrap gap-2";
                message.evidence.forEach((evidence) => {
                    const source = document.createElement("a");
                    source.className = "rounded-lg border border-white/10 bg-black/20 px-2 py-1 text-[10px] text-si-text hover:border-si-accent";
                    source.textContent = evidence.title || "依据来源";
                    source.target = "_blank";
                    source.rel = "noreferrer";
                    source.href = String(evidence.source_url || "#").startsWith("https://") ? evidence.source_url : "#";
                    references.append(source);
                });
                card.append(references);
            }
            log.append(card);
        });
        log.scrollTop = log.scrollHeight;
    },

    renderAgentActions(actions, demo = false) {
        const list = this.el("agent-action-list");
        if (!list) return;
        list.replaceChildren();
        const draftActions = actions.filter((action) => action.state === "draft");
        const completedActions = demo ? actions.filter((action) => action.state === "completed") : [];
        if (!draftActions.length && !completedActions.length) {
            const empty = document.createElement("p");
            empty.className = "text-sm text-si-muted";
            empty.textContent = "暂无待确认动作。已确认的任务和复核状态会保留在病例时间线中。";
            list.append(empty);
            return;
        }
        completedActions.forEach((action) => {
            const card = document.createElement("article");
            card.className = "rounded-xl border border-si-success/25 bg-si-success/[.06] p-3";
            const title = document.createElement("strong");
            title.className = "block text-xs text-si-success";
            title.textContent = `${this.agentActionLabel(action.kind)} · 已完成`;
            const reason = document.createElement("p");
            reason.className = "mt-1 text-[11px] leading-relaxed text-si-success";
            reason.textContent = action.reason || "已写入演示病例时间线。";
            card.append(title, reason);
            list.append(card);
        });
        draftActions.forEach((action) => {
            const card = document.createElement("article");
            card.className = "rounded-xl border border-si-accent/20 bg-si-accent/[.07] p-3";
            const title = document.createElement("strong");
            title.className = "block text-xs text-si-text";
            title.textContent = this.agentActionLabel(action.kind);
            const reason = document.createElement("p");
            reason.className = "mt-1 text-[11px] leading-relaxed text-si-text-2";
            reason.textContent = action.reason;
            const button = document.createElement("button");
            button.type = "button";
            button.className = "mt-3 rounded-lg border border-si-accent/35 bg-si-primary/20 px-3 py-2 text-xs text-white hover:bg-si-primary/35 transition-all";
            const token = this.agentActionTokens.get(action.id);
            if (!token) {
                button.disabled = true;
                button.classList.add("opacity-45", "cursor-not-allowed");
                button.textContent = "请在当前对话中重新发起确认";
            } else {
                button.textContent = "确认并继续";
                button.addEventListener("click", () => this.confirmAgentAction(action, token));
            }
            card.append(title, reason, button);
            list.append(card);
        });
    },

    renderThirdPartyStatus(projects) {
        const node = this.el("agent-third-party-status");
        if (!node) return;
        const enabled = projects.filter((project) => String(project.status).includes("implemented")).length;
        node.textContent = `${projects.length} 个上游项目已登记；${enabled} 个基线能力可用，其余保持隔离复现或人工复核状态。`;
    },

    agentActionLabel(kind) {
        return {
            run_video_screening: "运行视频动作/步态评估",
            build_surface_archive: "建立近似体表视觉档案",
            run_ctmr_segmentation: "创建 CT/MR 专业影像任务",
            run_multicam_kinematics: "创建多相机运动学任务",
            save_rehab_plan: "保存个性化康复计划",
            request_clinical_review: "创建人工复核任务",
            export_case: "导出病例资料",
        }[kind] || "执行病例动作";
    },

    renderProfile() {
        const profile = this.data.profile || {};
        const name = this.shared ? (this.data.case_title || "协作病例") : profile.display_name || "我的个人病例";
        this.el("case-title").textContent = name;
        this.el("case-avatar").textContent = name.trim().slice(0, 1) || "我";

        const pieces = [];
        const age = this.ageFromDate(profile.birth_date);
        if (age !== null) pieces.push(`${age} 岁`);
        const sexNames = { female: "女", male: "男", other: "其他" };
        if (sexNames[profile.sex]) pieces.push(sexNames[profile.sex]);
        if (profile.height_cm) pieces.push(`${this.number(profile.height_cm)} cm`);
        if (profile.weight_kg) pieces.push(`${this.number(profile.weight_kg)} kg`);
        this.el("case-profile-meta").textContent = pieces.length
            ? pieces.join(" · ")
            : this.shared ? "协作病例不显示所有者个人资料。" : "完善资料后，可开始建立长期随访记录。";
    },

    renderOverview() {
        const overview = this.data.overview || {};
        const latest = overview.latest_entry;
        this.el("case-total-entries").textContent = String(overview.total_entries || 0);
        this.el("case-latest-date").textContent = latest ? this.displayDate(latest.recorded_at) : "--";
        this.el("case-latest-title").textContent = latest ? latest.title : "尚未建立记录";

        const cobb = this.lastSeriesValue("clinical_cobb");
        this.el("case-latest-cobb").innerHTML = cobb ? `${this.number(cobb.value)}<small class="text-sm opacity-60">°</small>` : "--<small class=\"text-sm opacity-60\">°</small>";
        this.el("case-cobb-change").textContent = this.changeText("clinical_cobb", "°", "等待临床复查记录");

        const pain = this.lastSeriesValue("checkin_pain");
        this.el("case-latest-pain").innerHTML = pain ? `${this.number(pain.value)}<small class="text-sm opacity-60">/10</small>` : "--<small class=\"text-sm opacity-60\">/10</small>";
        this.el("case-pain-date").textContent = pain ? `${this.displayDate(pain.date)} 记录` : "等待状态打卡";
    },

    renderTrend() {
        const definitions = {
            dr_ll: { label: "DR · LL", unit: "°" },
            clinical_cobb: { label: "临床 · Cobb 角", unit: "°" },
            checkin_pain: { label: "状态 · 疼痛评分", unit: "/10" },
            video_positive: { label: this.demoMode ? "视频 · 协议质量" : "视频 · 模型分数", unit: "%", percent: true },
        };
        const definition = definitions[this.activeTrend] || definitions.dr_ll;
        const points = (this.data.trends?.[this.activeTrend] || []).map((point) => ({
            ...point,
            value: definition.percent && Number(point.value) <= 1 ? Number(point.value) * 100 : Number(point.value),
        }));
        this.el("case-trend-label").textContent = definition.label;
        this.el("case-trend-latest").textContent = points.length
            ? `${this.number(points.at(-1).value)}${definition.unit}`
            : "--";
        this.el("case-trend-delta").textContent = this.seriesChange(points, definition.unit, "等待同类记录");

        this.el("case-trend-tabs").querySelectorAll("button[data-trend]").forEach((button) => {
            button.setAttribute("aria-selected", String(button.dataset.trend === this.activeTrend));
        });
        const hasChart = points.length > 0;
        this.el("case-trend-empty").classList.toggle("hidden", hasChart);
        this.el("case-trend-chart").classList.toggle("hidden", !hasChart);
        if (hasChart) this.drawTrend(points, definition.unit);
    },

    niceTicks(minimum, maximum) {
        // Round axis bounds to a 1/2/2.5/5 x 10^n step so labels read as whole values.
        const span = Math.max(maximum - minimum, Math.abs(maximum) * 0.05, Math.abs(maximum) >= 2 ? 1 : 0.05);
        const raw = span / 3;
        const power = 10 ** Math.floor(Math.log10(raw));
        const step = [1, 2, 2.5, 5, 10].map((factor) => factor * power).find((candidate) => candidate >= raw);
        let low = Math.floor(minimum / step) * step;
        let high = Math.ceil(maximum / step) * step;
        if (minimum - low < step * 0.15) low -= step;
        if (high - maximum < step * 0.15) high += step;
        const ticks = [];
        for (let value = low; value <= high + step / 2; value += step) ticks.push(Number(value.toFixed(6)));
        return ticks;
    },

    drawTrend(points, unit) {
        const width = 700;
        const height = 220;
        const padding = { left: 52, right: 20, top: 18, bottom: 35 };
        const values = points.map((point) => point.value);
        const ticks = this.niceTicks(Math.min(...values), Math.max(...values));
        const step = ticks[1] - ticks[0];
        const tickLabel = (value) => (step < 1 ? value.toFixed(1) : String(Math.round(value)));
        const low = ticks[0];
        const high = ticks[ticks.length - 1];
        const times = points.map((point) => Date.parse(point.date));
        const span = times.at(-1) - times[0];
        const chronological = Number.isFinite(span) && span > 0 && times.every(Number.isFinite);
        const x = (index) => {
            const position = chronological
                ? (times[index] - times[0]) / span
                : points.length === 1 ? 0.5 : index / (points.length - 1);
            return padding.left + (width - padding.left - padding.right) * position;
        };
        const y = (value) => padding.top + ((high - value) / (high - low)) * (height - padding.top - padding.bottom);
        const svg = "http://www.w3.org/2000/svg";
        const grid = this.el("case-trend-grid");
        const labels = this.el("case-trend-labels");
        const pointsLayer = this.el("case-trend-points");
        grid.replaceChildren();
        labels.replaceChildren();
        pointsLayer.replaceChildren();

        for (const value of ticks) {
            const yy = y(value);
            const line = document.createElementNS(svg, "line");
            line.setAttribute("x1", String(padding.left));
            line.setAttribute("x2", String(width - padding.right));
            line.setAttribute("y1", String(yy));
            line.setAttribute("y2", String(yy));
            line.style.stroke = "var(--si-line)";
            line.setAttribute("stroke-dasharray", "4 5");
            grid.append(line);
            const label = document.createElementNS(svg, "text");
            label.setAttribute("x", "0");
            label.setAttribute("y", String(yy + 4));
            label.style.fill = "var(--si-muted)";
            label.setAttribute("font-size", "11");
            label.textContent = `${tickLabel(value)}${unit}`;
            labels.append(label);
        }
        const comparable = points.length >= 2 && points.every((point) => point.comparable === true);
        this.el("case-trend-line").setAttribute("points", comparable ? points.map((point, index) => `${x(index)},${y(point.value)}`).join(" ") : "");
        points.forEach((point, index) => {
            const dot = document.createElementNS(svg, "circle");
            dot.setAttribute("class", "trend-point");
            dot.setAttribute("cx", String(x(index)));
            dot.setAttribute("cy", String(y(point.value)));
            dot.setAttribute("r", "5");
            const title = document.createElementNS(svg, "title");
            title.textContent = `${this.displayDate(point.date)}：${this.number(point.value)}${unit}`;
            dot.append(title);
            pointsLayer.append(dot);
        });
        const labelIndexes = [...new Set([0, Math.round((points.length - 1) / 2), points.length - 1])];
        labelIndexes.forEach((index) => {
            const label = document.createElementNS(svg, "text");
            label.setAttribute("x", String(x(index)));
            label.setAttribute("y", String(height - 8));
            label.setAttribute("text-anchor", index === 0 ? "start" : index === points.length - 1 ? "end" : "middle");
            label.style.fill = "var(--si-muted)";
            label.setAttribute("font-size", "11");
            label.textContent = this.displayDate(points[index].date);
            labels.append(label);
        });
    },

    setupArchive() {
        this.focusedId = Followup.requested();
        this.drill = Boolean(this.focusedId);
        this.narrow = window.matchMedia("(max-width:760px)");
        this.el("searchbox").addEventListener("input", () => { this.drill = false; this.renderEntries(); });
        this.bindClick("case-reset", () => {
            this.el("searchbox").value = "";
            this.activeFilter = "all";
            this.renderEntries();
            this.el("searchbox").focus();
        });
        this.bindClick("case-export", () => this.exportList());
        this.el("caseList").addEventListener("click", event => {
            const button = event.target.closest("button");
            if (!button || !this.data) return;
            const action = button.dataset;
            if (action.record) {
                this.listTop = window.scrollY;
                this.selectEntry(action.record);
            } else if ("back" in action) this.returnList();
            else if (action.step) this.stepEntry(Number(action.step));
            else if (action.remove) {
                const entry = this.data.entries.find(row => String(row.id) === action.remove);
                if (entry && this.canDelete(entry)) this.deleteEntry(entry);
            } else if ("source" in action) {
                const entry = this.data.entries.find(row => String(row.id) === this.focusedId);
                if (entry) this.showSource(entry);
            }
        });
        this.el("caseList").addEventListener("keydown", event => {
            if (event.ctrlKey || event.metaKey || event.altKey) return;
            if (event.key === "Escape" && this.drill && this.narrow.matches) {
                event.preventDefault();
                this.returnList();
            }
            if (event.key === "ArrowUp" || event.key === "ArrowDown") {
                event.preventDefault();
                this.stepEntry(event.key === "ArrowDown" ? 1 : -1);
            }
        });
        window.addEventListener("hashchange", () => {
            const id = Followup.requested();
            if (!id || !this.data) return;
            this.activeFilter = "all";
            this.el("searchbox").value = "";
            this.selectEntry(id);
        });
        window.addEventListener("beforeprint", () => this.preparePrint());
        window.addEventListener("afterprint", () => this.el("case-print-records")?.replaceChildren());
    },

    selectedEntries() {
        const search = this.el("searchbox").value.trim().toLowerCase();
        return (this.data?.entries || []).filter(entry => {
            if (this.activeFilter !== "all" && !this.activeFilter.split(",").includes(entry.kind)) return false;
            if (!search) return true;
            return [entry.recorded_at, Followup.date(entry.recorded_at, true), entry.title, Followup.rowTitle(entry), entry.summary,
                entry.payload?.note, entry.id, entry.kind, Followup.kind(entry)[0], ...Followup.fields(entry).flat()]
                .join(" ").toLowerCase().includes(search);
        });
    },

    canDelete(entry) {
        return !this.demoMode && !this.shared && !(this.agentWorkspace?.case?.role &&
            this.agentWorkspace.case.role !== "owner" && entry.case_id === this.agentWorkspace.case.id);
    },

    selectEntry(id) {
        this.focusedId = id;
        this.drill = true;
        this.renderEntries();
        if (this.narrow.matches) {
            window.scrollTo(0, 0);
            this.el("recordDetail").focus({preventScroll:true});
        } else {
            const selected = this.el("case-entry-list").querySelector("[aria-current]");
            selected?.focus({preventScroll:true});
            selected?.scrollIntoView({block:"nearest"});
        }
    },

    returnList() {
        this.drill = false;
        this.renderEntries();
        const selected = this.el("case-entry-list").querySelector("[aria-current]");
        selected?.focus({preventScroll:true});
        if (this.listTop == null) {
            window.scrollTo(0, 0);
            this.el("content").focus({preventScroll:true});
        } else {
            window.scrollTo(0, this.listTop);
            selected?.scrollIntoView({block:"nearest"});
        }
    },

    stepEntry(delta) {
        const entries = this.selectedEntries();
        const index = entries.findIndex(e => String(e.id) === this.focusedId);
        if (entries[index + delta]) this.selectEntry(String(entries[index + delta].id));
    },

    renderEntries() {
        const {escape, icon, row, date} = Followup;
        const list = this.el("case-entry-list");
        const detail = this.el("recordDetail");
        const entries = this.selectedEntries();
        let index = entries.findIndex(entry => String(entry.id) === this.focusedId);
        if (index < 0) {
            if (this.drill && this.focusedId) this.flash("原记录不在当前档案范围内，已返回列表。", "error");
            this.drill = false;
            index = 0;
        }
        const selected = entries[index];
        this.focusedId = selected ? String(selected.id) : null;
        const total = this.data?.entries?.length || 0;
        this.el("recCount").textContent = entries.length === total ? `${total} 条记录` : `匹配 ${entries.length} 条，共 ${total} 条`;
        this.el("case-export").disabled = !entries.length;
        const empty = this.el("case-entry-empty");
        empty.hidden = Boolean(entries.length);
        if (!entries.length) {
            empty.querySelector("h2").textContent = total ? "没有匹配的记录" : "暂无记录";
            empty.querySelector("p").textContent = total ? "可以按日期、项目或数值查找。" : "添加状态打卡、临床复查或影像资料后，会在这里显示。";
            this.el("case-reset").hidden = !total;
        }
        document.querySelector(".casepage").classList.toggle("drill", this.drill);
        this.el("case-filter-tabs").querySelectorAll("[data-filter]").forEach(button => {
            button.setAttribute("aria-pressed", String(button.dataset.filter === this.activeFilter));
        });
        const years = new Set(entries.map(e => String(e.recorded_at).slice(0,4)));
        let month = null;
        list.innerHTML = entries.map(entry => {
            const key = String(entry.recorded_at).slice(0,7);
            const heading = key !== month ? `<h3>${escape(date(entry.recorded_at, years.size > 1).replace(/\d+日$/, ""))}</h3>` : "";
            month = key;
            const button = row(entry, entry === selected);
            return heading + (this.canDelete(entry)
                ? `<div class="case-cell">${button}<button class="mobile-remove" data-remove="${escape(entry.id)}" aria-label="删除" title="删除记录">删除</button></div>`
                : button);
        }).join("");
        detail.hidden = !selected;
        detail.replaceChildren();
        if (!selected) return;
        detail.innerHTML = `<div class="case-turn between">
            <button class="case-back" data-back>${icon("left", 16)}记录</button>
            <span class="small muted">第 ${index + 1} 条，共 ${entries.length} 条</span>
            <div class="row">
              <button class="btn tiny" aria-label="上一条" data-step="-1" ${index === 0 ? "disabled" : ""}>${icon("left")}</button>
              <button class="btn tiny" aria-label="下一条" data-step="1" ${index === entries.length - 1 ? "disabled" : ""}>${icon("chevron")}</button>
            </div></div>`;
        detail.append(this.entryElement(selected));
    },

    entryElement(entry, printing = false) {
        const {glyph, kind, date, keyList, fields, icon, escape, recordLink} = Followup;
        const card = document.createElement("article");
        card.className = "record";
        const rows = fields(entry);
        const text = entry.payload?.note || entry.summary || this.defaultSummary(entry);
        card.innerHTML = `<div class="rec-intro">
            <div class="row">${glyph(entry)}<span>${kind(entry)[0]}</span><i></i>
            <time>${date(entry.recorded_at, true)}</time></div>
            <h2>${escape(entry.title)}</h2></div>
            ${rows.length ? keyList(rows) : ""}
            <p class="rec-note">${escape(text)}</p>`;
        if (printing) {
            if (entry.source_filename) card.append(document.createTextNode(entry.source_filename));
            return card;
        }
        const media = this.entryMedia(entry);
        if (media) card.querySelector(".rec-intro").after(media);
        const canReference = this.demoMode || this.agentWorkspace?.legacy_timeline?.some(row => row.id === entry.id);
        card.insertAdjacentHTML("beforeend", `<button type="button" class="origin" data-source>
            ${icon("link",15)}<span>${escape(entry.id)}</span>${icon("info",15)}</button>
            <div class="rec-tools row wrap">
                ${canReference ? `<a class="btn secondary" href="${recordLink(entry, "health-agent")}">${icon("chat")}引用到助手</a>` : ""}
                <button type="button" class="btn link" data-source>查看来源</button>
                ${this.canDelete(entry) ? `<button type="button" class="btn plain remove" data-remove="${escape(entry.id)}">删除</button>` : ""}
            </div>`);
        return card;
    },

    showSource(entry) {
        const fields = [["日期", Followup.date(entry.recorded_at, true)], ["记录编号", entry.id],
            ["来源", this.demoMode ? "演示档案" : entry.source_filename || (entry.status === "manual" ? "手工录入" : Followup.kind(entry)[0])],
            ["采集协议", entry.payload?.protocol_version || "未注明"],
            ["模型版本", entry.payload?.model_version || "未注明"]];
        Followup.dialog("记录来源", Followup.keyList(fields));
    },

    preparePrint() {
        if (!this.data) return;
        const content = this.el("case-print-records");
        content.replaceChildren(...this.selectedEntries().map(entry => this.entryElement(entry, true)));
    },

    exportList() {
        const entries = this.selectedEntries();
        if (!entries.length) return;
        const rows = [["资料范围", "日期", "记录", "类型", "原始字段", "记录编号"],
            ...entries.map(entry => [this.demoMode ? "演示档案" : this.scoped ? "当前病例" : "本人账号",
                entry.recorded_at, entry.title, Followup.kind(entry)[0],
                Followup.fields(entry).map(pair => pair.join(" ")).join(" | "), entry.id])];
        const cell = value => {
            const text = String(value ?? "");
            const safe = /^[\s\uFEFF]*[=+@\-\t\r]/.test(text) ? "'" + text : text;
            return '"' + safe.replaceAll('"', '""') + '"';
        };
        const csv = rows.map(row => row.map(cell).join(",")).join("\r\n");
        const url = URL.createObjectURL(new Blob(["\uFEFF", csv], {type:"text/csv;charset=utf-8"}));
        const link = document.createElement("a");
        link.href = url;
        link.download = `${this.demoMode ? "演示-" : ""}健康档案-${entries.length}条.csv`;
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    },

    entryMedia(entry) {
        const items = Array.isArray(entry.media) ? entry.media.filter(item => item?.src) : [];
        if (!items.length) return null;
        const {escape, icon, dialog} = Followup;
        const wrap = document.createElement("section");
        for (const item of items) {
            let url;
            try { url = new URL(item.src, location.href); } catch { continue; }
            if (url.origin !== location.origin || !["http:", "https:", "file:"].includes(url.protocol)) continue;
            const title = escape(item.label || "病例可视化资料");
            const picture = `<img src="${escape(url.href)}" alt="${escape(item.alt || item.label)}" loading="lazy">`;
            const figure = document.createElement("figure");
            figure.innerHTML = `<button class="record-media" aria-label="放大${title}">
                ${picture}${icon("searchplus",19)}</button>
                <figcaption><strong>${title}</strong>${escape(item.caption)}</figcaption>`;
            figure.querySelector("button").onclick = () => {
                const sheet = dialog(item.label || "查看配图", `<figure class="rec-zoom">${picture}<figcaption>${escape(item.caption)}</figcaption></figure>`);
                sheet.classList.add("asset-sheet");
            };
            wrap.append(figure);
        }
        return wrap;
    },

    defaultSummary(entry) {
        const defaults = {
            rgb: "已完成 RGB 个人检测。",
            dr: "已完成 DR / X 光测算。",
            video: "已记录侧位步态视频素材。",
            surface: "已保存体表三维视觉档案。",
            clinical: "已保存一次临床复查。",
            checkin: "已保存一次个人状态打卡。",
        };
        return defaults[entry.kind] || "已保存病例记录。";
    },

    openModal(kind) {
        if (!this.data || (kind === "profile" && this.shared)) return;
        if (kind !== "profile" && !this.agentWorkspace?.case?.id && !this.demoMode) {
            this.flash("当前检查尚未就绪，请重新载入后再填写。", "error");
            return;
        }
        if (kind === "questionnaire" && window.MindSpineQuestionnaire) {
            const record = this.agentWorkspace?.questionnaire;
            window.MindSpineQuestionnaire.open({
                caseId: this.agentWorkspace?.case?.id,
                answers: record?.answers,
                protocolVersion: record?.protocol_version,
                demoMode: this.demoMode,
                onSaved: async () => { await this.loadAgentWorkspace(); },
            });
            return;
        }
        const configuration = {
            profile: ["个人资料", "资料"],
            clinical: ["录入临床复查", "临床复查"],
            checkin: ["添加状态打卡", "状态打卡"],
            questionnaire: ["健康与功能问卷", "健康问卷"],
        }[kind];
        this.el("case-modal-title").textContent = configuration[0];
        this.el("case-modal-eyebrow").textContent = configuration[1];
        ["profile", "clinical", "checkin", "questionnaire"].forEach((name) => this.el(`case-${name}-form`).classList.toggle("hidden", name !== kind));
        if (kind === "profile") this.fillProfileForm();
        if (kind === "clinical") this.el("case-clinical-date").value = this.today();
        if (kind === "checkin") this.el("case-checkin-date").value = this.today();
        if (kind === "questionnaire") this.fillQuestionnaireForm();
        this.el("case-modal-layer").classList.remove("hidden");
        this.el("case-modal-layer").classList.add("flex");
        this.focusBeforeModal = document.activeElement;
        this.el("chrome").inert = true;
        this.el("content").inert = true;
        this.el("case-modal-layer").querySelector("form:not(.hidden) input")?.focus();
    },

    closeModal() {
        const layer = this.el("case-modal-layer");
        if (layer.classList.contains("hidden")) return;
        this.el("chrome").inert = false;
        this.el("content").inert = false;
        this.focusBeforeModal?.focus({preventScroll:true});
        this.focusBeforeModal = null;
        layer.classList.add("hidden");
        layer.classList.remove("flex");
    },

    fillProfileForm() {
        const profile = this.data.profile || {};
        this.el("case-profile-name").value = profile.display_name || "";
        this.el("case-profile-birth-date").value = profile.birth_date || "";
        this.el("case-profile-sex").value = profile.sex || "undisclosed";
        this.el("case-profile-height").value = profile.height_cm ?? "";
        this.el("case-profile-weight").value = profile.weight_kg ?? "";
        this.el("case-profile-note").value = profile.clinician_note || "";
    },

    fillQuestionnaireForm() {
        const form = this.el("case-questionnaire-form");
        if (!form) return;
        form.reset();
        const answers = this.agentWorkspace?.questionnaire?.answers || {};
        this.el("case-questionnaire-adult").checked = Boolean(answers.consent_confirmed || answers.adult_confirmed);
        this.el("case-questionnaire-pain").value = answers.pain_score ?? "";
        this.el("case-questionnaire-activity").value = answers.activity_limit ?? "";
        const flags = new Set(Array.isArray(answers.red_flags) ? answers.red_flags : []);
        form.querySelectorAll("input[data-red-flag]").forEach((input) => { input.checked = flags.has(input.dataset.redFlag); });
        ["symptom_location", "function_impacts"].forEach((name) => {
            const values = new Set(Array.isArray(answers[name]) ? answers[name] : []);
            form.querySelectorAll(`input[data-intake="${name}"]`).forEach((input) => { input.checked = values.has(input.value); });
        });
        ["duration", "history", "treatment", "goals"].forEach((name) => {
            const field = this.el(`case-questionnaire-${name}`);
            if (field) field.value = answers[name] || "";
        });
        const submit = form.querySelector("button[type=submit]");
        if (submit) {
            submit.disabled = this.demoMode;
            submit.classList.toggle("opacity-50", this.demoMode);
            submit.classList.toggle("cursor-not-allowed", this.demoMode);
            submit.textContent = this.demoMode ? "演示问卷已完成（只读）" : (this.agentWorkspace?.questionnaire ? "更新问卷并重新分流" : "提交问卷并建立分流记录");
        }
    },

    async saveProfile(event) {
        event.preventDefault();
        const body = {
            display_name: this.el("case-profile-name").value,
            birth_date: this.el("case-profile-birth-date").value || null,
            sex: this.el("case-profile-sex").value,
            height_cm: this.optionalNumber("case-profile-height"),
            weight_kg: this.optionalNumber("case-profile-weight"),
            clinician_note: this.el("case-profile-note").value,
        };
        await this.save("/api/personal-case/profile", "PUT", body, "个人资料已保存。");
    },

    async saveClinical(event) {
        event.preventDefault();
        const payload = {
            cobb_angle: this.optionalNumber("case-clinical-cobb"),
            atr_angle: this.optionalNumber("case-clinical-atr"),
            curve_location: this.el("case-clinical-location").value.trim(),
            diagnosis: this.el("case-clinical-diagnosis").value.trim(),
            treatment: this.el("case-clinical-treatment").value.trim(),
        };
        const summary = payload.diagnosis || (payload.cobb_angle !== null ? `临床 Cobb 角 ${this.number(payload.cobb_angle)}°` : "已录入临床复查信息。");
        await this.save("/api/personal-case/entries", "POST", {
            kind: "clinical", status: "manual", recorded_at: this.el("case-clinical-date").value || this.today(),
            title: "临床复查记录", summary, payload,
        }, "临床复查记录已保存。");
    },

    async saveCheckin(event) {
        event.preventDefault();
        const payload = {
            pain_score: this.optionalNumber("case-checkin-pain"),
            activity_limit: this.optionalNumber("case-checkin-activity"),
            exercise_minutes: this.optionalNumber("case-checkin-exercise"),
            note: this.el("case-checkin-note").value.trim(),
        };
        const summary = payload.note || (payload.pain_score !== null ? `疼痛评分 ${this.number(payload.pain_score)} / 10` : "已完成一次个人状态打卡。");
        await this.save("/api/personal-case/entries", "POST", {
            kind: "checkin", status: "manual", recorded_at: this.el("case-checkin-date").value || this.today(),
            title: "个人状态打卡", summary, payload,
        }, "状态打卡已保存。");
    },

    async saveQuestionnaire(event) {
        event.preventDefault();
        if (this.readOnlyDemo()) { this.closeModal(); return; }
        if (!this.el("case-questionnaire-form").reportValidity()) return;
        const caseId = this.agentWorkspace?.case?.id;
        if (!caseId) {
            this.flash("病例工作台尚未加载完成。", "error");
            return;
        }
        const redFlags = [...this.el("case-questionnaire-form").querySelectorAll("input[data-red-flag]:checked")]
            .map((input) => input.dataset.redFlag);
        const answers = {
            consent_confirmed: this.el("case-questionnaire-adult").checked,
            pain_score: this.optionalNumber("case-questionnaire-pain"),
            activity_limit: this.optionalNumber("case-questionnaire-activity"),
            red_flags: redFlags,
            symptom_location: [...this.el("case-questionnaire-form").querySelectorAll('input[data-intake="symptom_location"]:checked')].map((input) => input.value),
            function_impacts: [...this.el("case-questionnaire-form").querySelectorAll('input[data-intake="function_impacts"]:checked')].map((input) => input.value),
            duration: this.el("case-questionnaire-duration")?.value || "",
            history: this.el("case-questionnaire-history")?.value.trim() || "",
            treatment: this.el("case-questionnaire-treatment")?.value.trim() || "",
            goals: this.el("case-questionnaire-goals")?.value.trim() || "",
        };
        try {
            const data = await this.request(`/api/cases/${encodeURIComponent(caseId)}/questionnaire`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ answers, protocol_version: "spine-intake-v2" }),
            });
            this.closeModal();
            await this.loadAgentWorkspace();
            const risk = data.questionnaire?.triage?.risk_level;
            const requiresReview = risk === "urgent" || risk === "soon";
            this.flash(requiresReview ? "问卷已保存，系统已停止自动康复并创建复核提示。" : risk === "incomplete" ? "问卷信息不完整，未开启自动计划。" : "问卷已保存，分流状态已更新。", requiresReview ? "error" : "success");
        } catch (error) {
            this.flash(error.message || "问卷提交失败，请检查填写内容。", "error");
        }
    },

    async toggleAgentConsent() {
        if (this.readOnlyDemo()) return;
        const workspace = this.agentWorkspace;
        const caseId = workspace?.case?.id;
        if (!caseId) return this.flash("病例工作台尚未加载完成。", "error");
        const nextValue = !Boolean(workspace.consent?.external_ai_allowed);
        const prompt = nextValue
            ? "开启后，Agent 会将当前问题、近期对话、检查摘要与检索知识发送给 DeepSeek，用于病例解读与问答。原始影像和视频文件不在本次文本请求中。是否开启？"
            : "关闭后，Agent 不再调用 DeepSeek，之后的回复完全使用本地规则与内容。是否继续？";
        if (!window.confirm(prompt)) return;
        try {
            await this.request(`/api/cases/${encodeURIComponent(caseId)}/consent`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ external_ai_allowed: nextValue }),
            });
            await this.loadAgentWorkspace();
            this.flash(nextValue ? "AI 病例解读已开启。" : "已关闭外部 AI 调用。", "success");
        } catch (error) {
            this.flash(error.message || "同意设置更新失败。", "error");
        }
    },

    async sendAgentMessage(event) {
        event.preventDefault();
        const caseId = this.agentWorkspace?.case?.id;
        const input = this.el("agent-chat-input");
        const message = input?.value.trim();
        if (!caseId || !message) return;
        if (this.demoMode) {
            this.agentWorkspace.messages.push({ id: `demo-case-user-${Date.now()}`, role: "user", content: message, created_at: "2026-08-26" });
            this.agentWorkspace.messages.push(window.MindSpineDemo.agentReply(message));
            input.value = "";
            this.renderAgent();
            this.flash("已生成本地演示回复；未调用外部模型。", "success");
            return;
        }
        try {
            const data = await this.request(`/api/cases/${encodeURIComponent(caseId)}/agent/messages`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message }),
            });
            (data.agent?.proposed_actions || []).forEach((action) => {
                if (action.confirmation_token) this.agentActionTokens.set(action.id, action.confirmation_token);
            });
            input.value = "";
            await this.loadAgentWorkspace();
        } catch (error) {
            this.flash(error.message || "Agent 暂时无法回应。", "error");
        }
    },

    async confirmAgentAction(action, confirmationToken) {
        if (this.readOnlyDemo()) return;
        const caseId = this.agentWorkspace?.case?.id;
        if (!caseId || !window.confirm(`确认“${this.agentActionLabel(action.kind)}”吗？确认后将创建可追踪任务；未验收适配器不会伪造分析结果。`)) return;
        try {
            const data = await this.request(`/api/agent-actions/${encodeURIComponent(action.id)}/confirm`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ case_id: caseId, confirmation_token: confirmationToken }),
            });
            this.agentActionTokens.delete(action.id);
            await this.loadAgentWorkspace();
            const state = data.action?.state;
            this.flash(state === "completed" ? "动作已完成。" : "动作已确认，并已进入受控复核流程。", "success");
        } catch (error) {
            this.agentActionTokens.delete(action.id);
            await this.loadAgentWorkspace();
            this.flash(error.message || "动作确认失败。", "error");
        }
    },

    async save(url, method, body, successMessage) {
        if (this.readOnlyDemo()) { this.closeModal(); return; }
        try {
            if (url === "/api/personal-case/entries") {
                const caseId = this.agentWorkspace?.case?.id;
                if (!caseId) throw new Error("当前检查尚未就绪，请重新载入。");
                body = { ...body, case_id: caseId };
            }
            await this.request(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
            this.closeModal();
            await this.load();
            if (this.data) this.flash(successMessage, "success");
        } catch (error) {
            this.flash(error.message || "保存失败，请稍后重试。", "error");
        }
    },

    async deleteEntry(entry) {
        if (this.readOnlyDemo() || this.shared) return;
        if (!window.confirm(`确定删除“${entry.title}”吗？此操作仅会移除此条病例记录。`)) return;
        try {
            await this.request(`/api/personal-case/entries/${encodeURIComponent(entry.id)}`, { method: "DELETE" });
            await this.load();
            this.flash("病例记录已删除。", "success");
        } catch (error) {
            this.flash(error.message || "删除失败，请稍后重试。", "error");
        }
    },

    lastSeriesValue(key) {
        const values = this.data.trends?.[key] || [];
        return values.length ? values.at(-1) : null;
    },

    changeText(key, unit, fallback) {
        return this.seriesChange(this.data.trends?.[key] || [], unit, fallback);
    },

    seriesChange(points, unit, fallback) {
        if (!points || points.length < 2) return fallback;
        if (!points.every((point) => point.comparable === true)) return "比较条件未确认，仅列原值";
        const previous = Number(points.at(-2).value);
        const current = Number(points.at(-1).value);
        const change = current - previous;
        const sign = change > 0 ? "+" : "";
        return `较上次 ${sign}${this.number(change)}${unit}`;
    },

    optionalNumber(id) {
        const value = this.el(id).value.trim();
        if (value === "") return null;
        const number = Number(value);
        return Number.isFinite(number) ? number : null;
    },

    withUnit(value, unit) {
        const number = Number(value);
        return Number.isFinite(number) ? `${this.number(number)}${unit}` : null;
    },

    number(value) {
        return Number(value).toLocaleString("zh-CN", { maximumFractionDigits: 2 });
    },

    displayDate(value) {
        if (!value) return "--";
        if (typeof value === "number" || /^\d{10,13}$/.test(String(value))) {
            const number = Number(value);
            const date = new Date(number < 1e12 ? number * 1000 : number);
            return Number.isNaN(date.getTime()) ? "--" : date.toLocaleDateString("zh-CN");
        }
        const [year, month, day] = String(value).slice(0, 10).split("-");
        return year && month && day ? `${year}.${month}.${day}` : String(value);
    },

    ageFromDate(value) {
        if (!value) return null;
        const birth = new Date(`${value}T00:00:00`);
        if (Number.isNaN(birth.getTime())) return null;
        const now = new Date();
        let age = now.getFullYear() - birth.getFullYear();
        const birthdayReached = now.getMonth() > birth.getMonth() || (now.getMonth() === birth.getMonth() && now.getDate() >= birth.getDate());
        if (!birthdayReached) age -= 1;
        return age >= 0 ? age : null;
    },

    today() {
        return new Date().toISOString().slice(0, 10);
    },

    flash(message, type) {
        let notice = this.el("case-flash");
        if (!notice) {
            notice = document.createElement("div");
            notice.id = "case-flash";
            notice.setAttribute("role", "status");
            notice.className = "case-no-print fixed bottom-5 left-1/2 z-[70] -translate-x-1/2 rounded-xl border px-4 py-3 text-sm shadow-2xl backdrop-blur-xl transition-all";
            document.body.append(notice);
        }
        notice.textContent = message;
        notice.className = `case-no-print fixed bottom-5 left-1/2 z-[70] -translate-x-1/2 rounded-xl border px-4 py-3 text-sm shadow-2xl backdrop-blur-xl transition-all ${type === "error" ? "border-si-danger/40 bg-si-surface text-si-danger" : "border-si-success/35 bg-si-surface text-si-success"}`;
        window.clearTimeout(this.flashTimer);
        this.flashTimer = window.setTimeout(() => notice.remove(), 3600);
    },
};

document.addEventListener("DOMContentLoaded", async () => {
    if (window.MindSpineDemo?.isExplicit?.()) { personalCaseApp.init(); return; }
    const canUseCase = await window.MindSpineAuth?.requireUser?.();
    if (!canUseCase) return;
    personalCaseApp.init();
});
