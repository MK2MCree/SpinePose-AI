/* Theme preference: light (white-violet), dark, or follow the system.
   Load synchronously in <head> so the first paint already uses the right theme.
   Any element with [data-theme-switch] receives the three-way switch. */
(() => {
    "use strict";
    const KEY = "spineinsight.theme";
    const OPTIONS = [
        { value: "light", label: "浅色", icon: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>' },
        { value: "dark", label: "深色", icon: '<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/>' },
        { value: "system", label: "跟随系统", icon: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>' },
    ];
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
    const write = (value) => { try { localStorage.setItem(KEY, value); } catch { /* storage unavailable */ } };
    const valid = (value) => OPTIONS.some((option) => option.value === value);
    const forced = new URLSearchParams(window.location.search).get("theme");
    let preference = valid(forced) ? forced : (valid(read()) ? read() : "system");

    const resolved = () => (preference === "system" ? (media.matches ? "dark" : "light") : preference);

    function apply() {
        const theme = resolved();
        document.documentElement.dataset.theme = theme;
        document.querySelectorAll("[data-theme-option]").forEach((button) => {
            button.setAttribute("aria-pressed", String(button.dataset.themeOption === preference));
        });
        window.dispatchEvent(new CustomEvent("spineinsight:themechange", { detail: { theme, preference } }));
    }

    function renderSwitches(root = document) {
        root.querySelectorAll("[data-theme-switch]:not([data-theme-ready])").forEach((host) => {
            host.dataset.themeReady = "true";
            host.classList.add("si-theme-switch");
            host.setAttribute("role", "group");
            host.setAttribute("aria-label", "界面主题");
            host.innerHTML = OPTIONS.map((option) => (
                `<button type="button" data-theme-option="${option.value}" title="${option.label}" aria-label="${option.label}" aria-pressed="false">` +
                `<svg viewBox="0 0 24 24" aria-hidden="true">${option.icon}</svg></button>`
            )).join("");
        });
        apply();
    }

    function set(value) {
        if (!valid(value)) return;
        preference = value;
        write(value);
        apply();
    }

    apply();
    media.addEventListener("change", () => { if (preference === "system") apply(); });
    document.addEventListener("click", (event) => {
        const button = event.target.closest?.("[data-theme-option]");
        if (button) set(button.dataset.themeOption);
    });
    document.addEventListener("DOMContentLoaded", () => renderSwitches());
    window.addEventListener("storage", (event) => {
        if (event.key === KEY && valid(event.newValue)) { preference = event.newValue; apply(); }
    });

    window.SpineTheme = { get: () => preference, resolved, set, renderSwitches };
})();
