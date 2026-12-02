
// =========================================================
// MODO CLARO E ESCURO
// =========================================================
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

// =========================================================
// CONTROLE GLOBAL DE TAMANHO DE FONTE
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
    const htmlEl = document.documentElement;
    const btnInc = document.getElementById('fontIncreaseBtn');
    const btnDec = document.getElementById('fontDecreaseBtn');
    const btnReset = document.getElementById('fontResetBtn');

    const MIN_SCALE = 90;   // 90% (14.4px)
    const MAX_SCALE = 125;  // 125% (20px)
    const STEP = 5;

    let currentScale = Number(localStorage.getItem('neurogrid_font_scale')) || 100;

    function aplicarEscala(scale) {
        currentScale = Math.min(Math.max(scale, MIN_SCALE), MAX_SCALE);
        htmlEl.style.fontSize = `${currentScale}%`;
        localStorage.setItem('neurogrid_font_scale', currentScale);

        if (btnDec) btnDec.disabled = currentScale <= MIN_SCALE;
        if (btnInc) btnInc.disabled = currentScale >= MAX_SCALE;
        if (btnReset) {
            btnReset.classList.toggle('active', currentScale !== 100);
            btnReset.textContent = currentScale === 100 ? 'A' : `${currentScale}%`;
        }
    }

    // Aplica imediatamente ao carregar qualquer página do site
    aplicarEscala(currentScale);

    if (btnInc) {
        btnInc.addEventListener('click', () => aplicarEscala(currentScale + STEP));
    }

    if (btnDec) {
        btnDec.addEventListener('click', () => aplicarEscala(currentScale - STEP));
    }

    if (btnReset) {
        btnReset.addEventListener('click', () => aplicarEscala(100));
    }
});
