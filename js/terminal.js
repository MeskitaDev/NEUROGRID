// =========================================================
// TERMINAL HUD INTERATIVO (MOUSE TRACKING + TELEMETRIA AO VIVO)
// =========================================================
const mouseCoordsEl = document.getElementById('mouseCoords');
const hudClockEl = document.getElementById('hudClock');
const viewportResEl = document.getElementById('viewportRes');
const batteryStatusEl = document.getElementById('batteryStatus');
const netPingEl = document.getElementById('netPing');

// 1. Rastreamento contínuo das coordenadas X e Y do mouse
if (mouseCoordsEl) {
    window.addEventListener('mousemove', (e) => {
        const x = String(Math.round(e.clientX)).padStart(4, '0');
        const y = String(Math.round(e.clientY)).padStart(4, '0');
        mouseCoordsEl.textContent = `X: ${x} // Y: ${y}`;
    });
}

// 2. Relógio digital com centésimos de segundo
if (hudClockEl) {
    setInterval(() => {
        const agora = new Date();
        const h = String(agora.getHours()).padStart(2, '0');
        const m = String(agora.getMinutes()).padStart(2, '0');
        const s = String(agora.getSeconds()).padStart(2, '0');
        const cs = String(Math.floor(agora.getMilliseconds() / 10)).padStart(2, '0');
        hudClockEl.textContent = `${h}:${m}:${s}:${cs}`;
    }, 50);
}

// 3. Resolução dinâmica da tela ao redimensionar
function atualizarViewport() {
    if (viewportResEl) {
        viewportResEl.textContent = `${window.innerWidth} x ${window.innerHeight} PX`;
    }
}
atualizarViewport();
window.addEventListener('resize', atualizarViewport);

// 4. Leitura real da bateria do dispositivo (quando suportado pelo navegador)
if (batteryStatusEl) {
    if ('getBattery' in navigator) {
        navigator.getBattery().then((battery) => {
            const atualizarBateria = () => {
                const nivel = Math.round(battery.level * 100);
                const status = battery.charging ? 'CARREGANDO' : 'BATERIA';
                batteryStatusEl.textContent = `${nivel}% // ${status}`;
            };
            atualizarBateria();
            battery.addEventListener('levelchange', atualizarBateria);
            battery.addEventListener('chargingchange', atualizarBateria);
        });
    } else {
        batteryStatusEl.textContent = 'AC_POWER // 100%';
    }
}

// 5. Oscilação sutil de ping
if (netPingEl) {
    setInterval(() => {
        const ping = Math.floor(9 + Math.random() * 8);
        netPingEl.textContent = `${ping}ms // ESTÁVEL`;
    }, 2500);
}