/* Image gestures and responsive shell, independent of inference/upload state. */
(function (root, factory) {
    const controls = factory();
    if (typeof module === "object" && module.exports) module.exports = controls;
    else {
        root.WorkspaceControls = controls;
        document.addEventListener("DOMContentLoaded", () => controls.mountShell(document));
    }
})(typeof window === "undefined" ? globalThis : window, function () {
    "use strict";

    function createViewport() {
        let state = { x: 0, y: 0, scale: 1 };
        const points = new Map();
        const snapshot = () => ({ ...state });
        const clampScale = (value) => Math.max(0.1, Math.min(10, value));
        const zoom = (factor, anchor = { x: 0, y: 0 }) => {
            if (!Number.isFinite(factor) || factor <= 0) return snapshot();
            const scale = clampScale(state.scale * factor);
            const ratio = scale / state.scale;
            state = { x: anchor.x - (anchor.x - state.x) * ratio, y: anchor.y - (anchor.y - state.y) * ratio, scale };
            return snapshot();
        };
        return {
            snapshot,
            zoom,
            pan(x, y) { state.x += x; state.y += y; return snapshot(); },
            reset() { points.clear(); state = { x: 0, y: 0, scale: 1 }; return snapshot(); },
            cancel() { points.clear(); },
            start(id, point) {
                if (points.size >= 2 || points.has(id)) return false;
                points.set(id, { ...point });
                return true;
            },
            end(id) { points.delete(id); },
            move(id, point) {
                if (!points.has(id)) return snapshot();
                const before = [...points.values()];
                const previous = points.get(id);
                points.set(id, { ...point });
                if (points.size === 1) {
                    state.x += point.x - previous.x;
                    state.y += point.y - previous.y;
                } else {
                    const after = [...points.values()];
                    const midpoint = (pair) => ({ x: (pair[0].x + pair[1].x) / 2, y: (pair[0].y + pair[1].y) / 2 });
                    const distance = (pair) => Math.hypot(pair[0].x - pair[1].x, pair[0].y - pair[1].y);
                    const oldCenter = midpoint(before), newCenter = midpoint(after);
                    const oldDistance = distance(before);
                    if (oldDistance > 0 && distance(after) > 0) zoom(distance(after) / oldDistance, oldCenter);
                    state.x += newCenter.x - oldCenter.x;
                    state.y += newCenter.y - oldCenter.y;
                }
                return snapshot();
            },
        };
    }

    function mountViewer({ container, wrapper, mirror = () => 1 }) {
        const doc = container.ownerDocument;
        const view = doc.defaultView;
        const viewport = createViewport();
        const output = doc.getElementById("workspace-zoom-value");
        const zoomIn = doc.getElementById("workspace-zoom-in");
        const zoomOut = doc.getElementById("workspace-zoom-out");
        const resetButton = doc.getElementById("workspace-view-reset");
        const cards = [doc.getElementById("main-image-card"), doc.getElementById("sub-image-card")].filter(Boolean);
        const split = doc.getElementById("splitter");
        const hasImage = () => cards.some(card => !card.classList.contains("hidden"));
        const render = () => {
            const { x, y, scale } = viewport.snapshot();
            // Both viewports share the image transform. Labels and the splitter remain fixed.
            wrapper.style.setProperty("--image-view", `translate(${x}px, ${y}px) scale(${scale}) scaleX(${mirror()})`);
            if (output) {
                output.textContent = `${Math.round(scale * 100)}%`;
                output.disabled = !hasImage();
                output.ariaLabel = `当前缩放 ${output.textContent}，适应窗口`;
            }
            if (zoomIn) zoomIn.disabled = !hasImage() || scale >= 10;
            if (zoomOut) zoomOut.disabled = !hasImage() || scale <= 0.1;
            if (resetButton) resetButton.disabled = !hasImage();
        };
        const fitImages = () => {
            const visible = cards.filter(card => card.getClientRects().length);
            const both = visible.length === 2;
            const twin = both && wrapper.dataset.layout === "twin";
            const gap = twin ? parseFloat(view.getComputedStyle(wrapper).columnGap) || 0 : 0;
            const room = Math.max(1, (container.clientWidth - gap) / (twin ? 2 : 1));
            const maxHeight = Math.max(1, container.clientHeight - (both ? 25 : 0));
            let tallest = 0;
            visible.forEach(card => {
                const img = card.querySelector("img");
                const ratio = (img.naturalWidth / img.naturalHeight) || 1;
                const w = Math.min(room, maxHeight * ratio);
                const h = w / ratio;
                card.style.width = w + "px";
                card.style.height = h + "px";
                tallest = Math.max(tallest, h);
            });
            // Leave room above both images for the orientation and role labels.
            wrapper.style.marginTop = both ? Math.max(0, tallest + 50 - container.clientHeight) + "px" : "";
            render();
        };
        let origin = null;
        const position = event => {
            const rect = origin || (event.target.closest(".plate") || container).getBoundingClientRect();
            return { x: event.clientX - rect.left - rect.width / 2, y: event.clientY - rect.top - rect.height / 2 };
        };
        const active = new Set();
        const setSplit = value => {
            const percent = Math.max(0, Math.min(100, Math.round(value)));
            wrapper.style.setProperty("--split", percent + "%");
            split.setAttribute("aria-valuenow", String(percent));
            split.setAttribute("aria-valuetext", `输入图 ${percent}%，标注 ${100 - percent}%`);
        };
        let sliding = null;
        const splitAt = event => {
            const bounds = wrapper.getBoundingClientRect();
            if (bounds.width) setSplit((event.clientX - bounds.x) * 100 / bounds.width);
        };
        split?.addEventListener("keydown", event => {
            const step = event.shiftKey ? 10 : 1;
            const increments = { ArrowLeft: -step, ArrowRight: step, ArrowDown: -step, ArrowUp: step, Home: -100, End: 100 };
            if (!Object.hasOwn(increments, event.key)) return;
            event.preventDefault();
            setSplit(Number(split.getAttribute("aria-valuenow")) + increments[event.key]);
        });
        const cancel = () => {
            active.clear();
            viewport.cancel();
            origin = sliding = null;
        };
        const reset = () => { cancel(); viewport.reset(); render(); };
        container.addEventListener("pointerdown", event => {
            if (!hasImage() || (event.pointerType === "mouse" && event.button !== 0)) return;
            if (!active.size) origin = (event.target.closest(".plate") || container).getBoundingClientRect();
            if (!viewport.start(event.pointerId, position(event))) return;
            active.add(event.pointerId);
            sliding = active.size === 1 && event.target.closest("#splitter") ? event.pointerId : null;
            event.preventDefault();
            (sliding !== null ? split : container).focus({ preventScroll: true });
            container.setPointerCapture(event.pointerId);
        });
        container.addEventListener("pointermove", event => {
            if (!container.hasPointerCapture(event.pointerId)) return;
            if (event.pointerId === sliding) { splitAt(event); return; }
            viewport.move(event.pointerId, position(event));
            render();
        });
        const release = event => {
            active.delete(event.pointerId);
            if (!active.size) sliding = origin = null;
            viewport.end(event.pointerId);
            if (container.hasPointerCapture(event.pointerId)) container.releasePointerCapture(event.pointerId);
        };
        container.addEventListener("pointerup", release);
        container.addEventListener("pointercancel", release);
        container.addEventListener("lostpointercapture", release);
        view.addEventListener("blur", cancel);
        container.addEventListener("wheel", event => {
            if (!hasImage() || event.ctrlKey || event.metaKey || event.deltaY === 0) return;
            event.preventDefault();
            viewport.zoom(event.deltaY < 0 ? 1.1 : 1 / 1.1, position(event));
            render();
        }, { passive: false });
        container.addEventListener("dblclick", reset);
        container.addEventListener("keydown", event => {
            if (event.target !== container || !hasImage() || event.ctrlKey || event.metaKey || event.altKey) return;
            const step = event.shiftKey ? 80 : 24;
            const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
            if (moves[event.key]) viewport.pan(...moves[event.key]);
            else if (event.key === "+" || event.key === "=") viewport.zoom(1.1);
            else if (event.key === "-") viewport.zoom(1 / 1.1);
            else if (event.key === "0" || event.key === "Home") viewport.reset();
            else return;
            event.preventDefault();
            render();
        });
        zoomIn?.addEventListener("click", () => { viewport.zoom(1.1); render(); });
        zoomOut?.addEventListener("click", () => { viewport.zoom(1 / 1.1); render(); });
        resetButton?.addEventListener("click", () => { reset(); if (split) setSplit(34); });
        output?.addEventListener("click", reset);
        const resizeObserver = new view.ResizeObserver(fitImages);
        resizeObserver.observe(container);
        const observer = new view.MutationObserver(fitImages);
        cards.forEach(card => {
            observer.observe(card, { attributes: true, attributeFilter: ["class"] });
            card.querySelector("img")?.addEventListener("load", fitImages);
        });
        observer.observe(wrapper, { attributes: true, attributeFilter: ["data-layout"] });
        fitImages();
        return { reset, refresh: render, fitImages, setSplit };
    }

    function mountShell(doc) {
        if (doc.body.dataset.page !== "workspace") return;
        const panel = doc.getElementById("workspace-settings");
        const toggle = doc.getElementById("workspace-settings-toggle");
        const close = doc.getElementById("workspace-settings-close");
        const backdrop = doc.getElementById("workspace-settings-backdrop");
        if (!panel || !toggle || !close || !backdrop) return;
        const narrow = doc.defaultView.matchMedia("(max-width: 960px)");
        const background = [...doc.querySelectorAll(".si-rail, .si-workbar, .workspace-viewer")];
        let opened = false;
        let returnFocus = null;
        const setOpen = (value, restore = true) => {
            opened = narrow.matches && value;
            panel.classList.toggle("is-open", opened);
            panel.inert = narrow.matches && !opened;
            toggle.setAttribute("aria-expanded", String(opened));
            backdrop.hidden = !opened;
            background.forEach(element => { element.inert = opened; });
            if (opened) {
                panel.setAttribute("role", "dialog");
                panel.setAttribute("aria-modal", "true");
                close.focus({ preventScroll: true });
            } else {
                panel.removeAttribute("role");
                panel.removeAttribute("aria-modal");
                if (restore && returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
                returnFocus = null;
            }
        };
        toggle.addEventListener("click", () => {
            if (opened) return;
            returnFocus = doc.activeElement;
            setOpen(true);
        });
        close.addEventListener("click", () => setOpen(false));
        backdrop.addEventListener("click", () => setOpen(false));
        doc.addEventListener("keydown", event => {
            if (!opened || doc.querySelector("dialog[open]")) return;
            if (event.key === "Escape") {
                event.preventDefault();
                setOpen(false);
            } else if (event.key === "Tab") {
                const focusable = [...panel.querySelectorAll('button, a[href], input, select, textarea, [tabindex="0"]')].filter(element => !element.disabled && element.getClientRects().length);
                const first = focusable[0] || panel, last = focusable[focusable.length - 1] || panel;
                if (!panel.contains(doc.activeElement)) { event.preventDefault(); (event.shiftKey ? last : first).focus(); }
                else if (event.shiftKey && (doc.activeElement === first || doc.activeElement === panel)) { event.preventDefault(); last.focus(); }
                else if (!event.shiftKey && doc.activeElement === last) { event.preventDefault(); first.focus(); }
            }
        });
        const dragHandle = (node, opening) => {
            let start = null;
            node.addEventListener("pointerdown", event => {
                if (event.button !== 0 || !narrow.matches) return;
                start = event.clientY;
                node.setPointerCapture(event.pointerId);
            });
            node.addEventListener("pointerup", event => {
                if (start === null || !node.hasPointerCapture(event.pointerId)) return;
                const delta = (start - event.clientY) * (opening ? 1 : -1);
                start = null;
                if (delta > 36) {
                    if (opening) returnFocus = toggle;
                    setOpen(opening);
                }
            });
            node.addEventListener("pointercancel", () => { start = null; });
        };
        dragHandle(toggle, true);
        dragHandle(close, false);
        const tablist = doc.querySelector('[role="tablist"][aria-label="分析模式"]');
        const tabs = [...tablist.querySelectorAll('[role="tab"]')];
        const syncTabs = () => tabs.forEach(tab => { tab.tabIndex = tab.getAttribute("aria-selected") === "true" ? 0 : -1; });
        tablist.addEventListener("keydown", event => {
            const index = tabs.indexOf(doc.activeElement);
            if (index < 0 || event.altKey || event.ctrlKey || event.metaKey) return;
            let next = index;
            const forward = narrow.matches ? "ArrowRight" : "ArrowDown";
            const back = narrow.matches ? "ArrowLeft" : "ArrowUp";
            if (event.key === forward) next = (index + 1) % tabs.length;
            else if (event.key === back) next = (index + tabs.length - 1) % tabs.length;
            else if (event.key === "Home") next = 0;
            else if (event.key === "End") next = tabs.length - 1;
            else return;
            event.preventDefault();
            tabs[next].focus();
            tabs[next].click();
        });
        new doc.defaultView.MutationObserver(syncTabs).observe(tablist, { attributes: true, subtree: true, attributeFilter: ["aria-selected"] });
        const updateLayout = () => {
            const wasInPanel = panel.contains(doc.activeElement);
            setOpen(false, false);
            tablist.setAttribute("aria-orientation", narrow.matches ? "horizontal" : "vertical");
            if (narrow.matches && wasInPanel) toggle.focus({ preventScroll: true });
            else if (wasInPanel && doc.activeElement === close) panel.focus({ preventScroll: true });
        };
        narrow.addEventListener("change", updateLayout);
        updateLayout();
        syncTabs();
    }

    return { createViewport, mountViewer, mountShell };
});
