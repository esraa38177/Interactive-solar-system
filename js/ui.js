// ---------------------------------------------------------------
// ui.js  -  Fills the info panel defined in style.css and builds the
// control bar and hover label. interaction.js assigns the callbacks
// (onZoom, onSpeed, onPause, onReset, onClose).
// ---------------------------------------------------------------

// Body data (BODY_INFO) is defined in planetInfo.js

// Creates the info panel only if index.html doesn't already contain it
function ensureInfoPanel() {
    if (document.getElementById("info-panel")) return;

    const panel = document.createElement("aside");
    panel.id = "info-panel";
    panel.className = "hidden";
    panel.innerHTML = `
        <button id="info-close" aria-label="Close">&times;</button>
        <p id="info-type"></p>
        <h2 id="info-name"></h2>
        <p id="info-desc"></p>
        <dl id="info-stats"></dl>
        <p id="info-fact"></p>
        <button id="info-back">Back to overview</button>
    `;
    document.body.appendChild(panel);
}

function createUI() {
    ensureInfoPanel();

    const panel = document.getElementById("info-panel");
    const hint = document.getElementById("hint"); // optional
    panel.classList.add("hidden"); // start with the panel closed
    const $ = id => document.getElementById(id);

    // Control bar and hover label
    const bar = document.createElement("div");
    bar.id = "controls-bar";
    bar.innerHTML = `
        <label>Zoom
            <input type="range" id="ctl-zoom" min="0" max="100" step="1" value="50">
        </label>
        <label>Orbit speed
            <input type="range" id="ctl-speed" min="0" max="5" step="0.1" value="1">
            <output id="ctl-speed-out">1.0x</output>
        </label>
        <button id="ctl-pause" aria-pressed="false">Pause</button>
        <button id="ctl-reset">Reset view</button>
    `;
    document.body.appendChild(bar);

    const tip = document.createElement("div");
    tip.id = "hover-label";
    document.body.appendChild(tip);

    const zoomInput = $("ctl-zoom");
    const speedInput = $("ctl-speed");
    const speedOut = $("ctl-speed-out");
    const pauseBtn = $("ctl-pause");

    const ui = {
        // Callbacks, set by interaction.js
        onZoom: null,    // (sliderValue 0..100)
        onSpeed: null,   // (multiplier)
        onPause: null,   // (isPaused)
        onReset: null,
        onClose: null,

        showInfo(name) {
            const info = BODY_INFO[name];
            if (!info) return;
            $("info-type").textContent = info.type;
            $("info-name").textContent = name;
            $("info-desc").textContent = info.desc;
            $("info-stats").innerHTML = info.facts
                .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
                .join("");
            $("info-fact").textContent = info.fun;
            panel.classList.remove("hidden");
            if (hint) hint.classList.add("hidden");
        },

        hideInfo() {
            panel.classList.add("hidden");
            if (hint) hint.classList.remove("hidden");
        },

        showTooltip(text, x, y) {
            tip.textContent = text;
            tip.style.left = x + 14 + "px";
            tip.style.top = y + 14 + "px";
            tip.classList.add("show");
        },

        hideTooltip() {
            tip.classList.remove("show");
        },

        // Moves the zoom slider without fighting the user's drag
        setZoomSlider(value) {
            if (document.activeElement !== zoomInput) zoomInput.value = value;
        },

        setPaused(paused) {
            pauseBtn.textContent = paused ? "Resume" : "Pause";
            pauseBtn.setAttribute("aria-pressed", String(paused));
        }
    };

    // Wire DOM events
    $("info-close").addEventListener("click", () => ui.onClose && ui.onClose());
    $("info-back").addEventListener("click", () => ui.onReset && ui.onReset());
    $("ctl-reset").addEventListener("click", () => ui.onReset && ui.onReset());

    zoomInput.addEventListener("input", () => ui.onZoom && ui.onZoom(Number(zoomInput.value)));

    speedInput.addEventListener("input", () => {
        const v = Number(speedInput.value);
        speedOut.textContent = v.toFixed(1) + "x";
        ui.onSpeed && ui.onSpeed(v);
    });

    pauseBtn.addEventListener("click", () => {
        const paused = pauseBtn.getAttribute("aria-pressed") !== "true";
        ui.setPaused(paused);
        ui.onPause && ui.onPause(paused);
    });

    return ui;
}
