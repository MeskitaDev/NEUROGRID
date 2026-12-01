(function () {
    const storageKey = "neurogrid-theme";

    function getPreferredTheme() {
        const savedTheme = localStorage.getItem(storageKey);
        if (savedTheme === "dark" || savedTheme === "light") {
            return savedTheme;
        }
        return "dark";
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem(storageKey, theme);

        const button = document.querySelector("#themeToggle");
        if (!button) return;

        const icon = button.querySelector(".material-symbols-outlined");
        const label = button.querySelector(".theme-label");
        const isLight = theme === "light";

        button.setAttribute("aria-label", isLight ? "Ativar modo escuro" : "Ativar modo claro");
        button.setAttribute("title", isLight ? "Ativar modo escuro" : "Ativar modo claro");
        button.setAttribute("aria-pressed", String(isLight));
        if (icon) icon.textContent = isLight ? "dark_mode" : "light_mode";
        if (label) label.textContent = isLight ? "ESCURO" : "CLARO";
    }

    const initialTheme = getPreferredTheme();
    applyTheme(initialTheme);

    document.addEventListener("DOMContentLoaded", function () {
        applyTheme(document.documentElement.getAttribute("data-theme") || initialTheme);

        const button = document.querySelector("#themeToggle");
        if (!button) return;

        button.addEventListener("click", function () {
            const currentTheme = document.documentElement.getAttribute("data-theme");
            applyTheme(currentTheme === "light" ? "dark" : "light");
        });
    });
})();
