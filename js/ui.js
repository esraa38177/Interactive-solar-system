// Control panel: orbit speed, pause/play, zoom buttons and reset view.
// Returns getTimeScale(), which main.js uses to speed up or slow down the animation.
function setupUI(interaction, solarSystem) {

    const state = { speed: 1, paused: false };

    const slider = document.getElementById("speed-slider");
    const speedValue = document.getElementById("speed-value");
    const pauseBtn = document.getElementById("btn-pause");

    const ZOOM_IN = 0.75;    // each press moves the camera to 75% of the distance
    const ZOOM_OUT = 1 / ZOOM_IN;

    // Updates the labels so the user always sees the current state
    function refresh() {
        speedValue.textContent = state.paused
            ? "Paused"
            : Math.round(state.speed * 100) / 100 + "×";
        pauseBtn.textContent = state.paused ? "▶ Play" : "❚❚ Pause";
        pauseBtn.setAttribute("aria-pressed", String(state.paused));
    }

    function togglePause() {
        state.paused = !state.paused;
        refresh();
    }

    slider.addEventListener("input", () => {
        state.speed = parseFloat(slider.value);
        // Moving the slider resumes the animation
        state.paused = false;
        refresh();
    });

    pauseBtn.addEventListener("click", togglePause);
    document.getElementById("btn-zoom-in").addEventListener("click", () => interaction.zoomBy(ZOOM_IN));
    document.getElementById("btn-zoom-out").addEventListener("click", () => interaction.zoomBy(ZOOM_OUT));
    document.getElementById("btn-reset").addEventListener("click", () => interaction.goHome());

    // Keyboard shortcuts: Space = pause, + / - = zoom
    window.addEventListener("keydown", (e) => {
        const tag = e.target.tagName;
        if (tag === "INPUT") return;

        if (e.code === "Space" && tag !== "BUTTON") {
            e.preventDefault();
            togglePause();
        } else if (e.key === "+" || e.key === "=") {
            interaction.zoomBy(ZOOM_IN);
        } else if (e.key === "-" || e.key === "_") {
            interaction.zoomBy(ZOOM_OUT);
        }
    });

    // ---------- Quick menu: one button per body ----------
    const bodies = [solarSystem.sun, ...solarSystem.planets];
    const nav = document.getElementById("planet-nav");
    bodies.forEach(body => {
        const btn = document.createElement("button");
        btn.textContent = body.name;
        btn.addEventListener("click", () => interaction.focusOn(body));
        nav.appendChild(btn);
    });

    // ---------- Toggle buttons ----------
    function bindToggle(id, onChange) {
        const btn = document.getElementById(id);
        btn.addEventListener("click", () => {
            const on = btn.getAttribute("aria-pressed") !== "true";
            btn.setAttribute("aria-pressed", String(on));
            onChange(on);
        });
    }
    bindToggle("btn-orbits", on => {
        solarSystem.group.children
            .filter(child => child.name === "OrbitLine")
            .forEach(line => { line.visible = on; });
    });

    // ---------- Show / hide the whole menu (controls + planet bar) ----------
    const toggleMenu = () => document.body.classList.toggle("ui-hidden");
    document.getElementById("menu-toggle").addEventListener("click", toggleMenu);
    window.addEventListener("keydown", e => {
        if ((e.key === "h" || e.key === "H") && e.target.tagName !== "INPUT") toggleMenu();
    });
    if (window.innerWidth < 900) document.body.classList.add("ui-hidden");   // start clean on small screens

    refresh();

    return {
        getTimeScale: () => (state.paused ? 0 : state.speed)
    };
}
