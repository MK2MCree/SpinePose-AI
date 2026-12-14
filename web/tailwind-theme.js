/* Bridges the Tailwind runtime to the theme tokens in theme.css.
   `white` / `black` become the theme ink and ground, so translucent overlays such as
   bg-white/5 or border-white/10 invert correctly in the light theme. */
tailwind.config = {
    theme: {
        extend: {
            colors: {
                white: "rgb(var(--si-ink-rgb) / <alpha-value>)",
                black: "rgb(var(--si-ground-rgb) / <alpha-value>)",
                si: {
                    bg: "rgb(var(--si-bg-rgb) / <alpha-value>)",
                    surface: "rgb(var(--si-surface-rgb) / <alpha-value>)",
                    "surface-2": "rgb(var(--si-surface-2-rgb) / <alpha-value>)",
                    text: "rgb(var(--si-text-rgb) / <alpha-value>)",
                    "text-2": "rgb(var(--si-text-2-rgb) / <alpha-value>)",
                    muted: "rgb(var(--si-muted-rgb) / <alpha-value>)",
                    faint: "rgb(var(--si-faint-rgb) / <alpha-value>)",
                    line: "rgb(var(--si-line-rgb) / <alpha-value>)",
                    primary: "rgb(var(--si-primary-rgb) / <alpha-value>)",
                    "primary-hover": "rgb(var(--si-primary-hover-rgb) / <alpha-value>)",
                    accent: "rgb(var(--si-accent-rgb) / <alpha-value>)",
                    success: "rgb(var(--si-success-rgb) / <alpha-value>)",
                    warning: "rgb(var(--si-warning-rgb) / <alpha-value>)",
                    danger: "rgb(var(--si-danger-rgb) / <alpha-value>)",
                    "on-primary": "rgb(255 255 255 / <alpha-value>)",
                },
            },
            boxShadow: {
                "si-1": "var(--si-shadow-1)",
                "si-2": "var(--si-shadow-2)",
                "si-3": "var(--si-shadow-3)",
            },
        },
    },
};
