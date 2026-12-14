/* Show / hide password toggles on the login and register forms. */
(() => {
    "use strict";
    document.querySelectorAll("[data-toggle-password]").forEach((button) => {
        const input = document.getElementById(button.dataset.togglePassword);
        if (!input) return;
        button.addEventListener("click", () => {
            const reveal = input.type === "password";
            input.type = reveal ? "text" : "password";
            button.setAttribute("aria-pressed", String(reveal));
            button.setAttribute("aria-label", reveal ? "隐藏密码" : "显示密码");
            input.focus({ preventScroll: true });
        });
    });
})();
