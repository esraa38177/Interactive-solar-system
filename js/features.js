// Global state shared with main.js 
let timeDirection = 1;          // 1 = forward, -1 = reverse
let glowEnabled = true;         // bloom effect on/off

// Extra learning features: guided tour, weight calculator, photo and fullscreen buttons.
function setupFeatures(interaction, solarSystem, renderer, scene, camera) {

    const bodies = [solarSystem.sun, ...solarSystem.planets];

    // Guided tour: visits every body for a few seconds each
    const tourBtn = document.getElementById("btn-tour");
    const TOUR_SECONDS = 9;
    let tourTimer = null;
    let tourIndex = 0;

    function stopTour(returnHome) {
        clearTimeout(tourTimer);
        tourTimer = null;
        tourBtn.textContent = "🚀 Tour";
        if (returnHome) interaction.goHome();
    }

    function tourStep() {
        if (tourIndex >= bodies.length) { stopTour(true); return; }
        interaction.focusOn(bodies[tourIndex++]);
        tourTimer = setTimeout(tourStep, TOUR_SECONDS * 1000);
    }

    tourBtn.addEventListener("click", () => {
        if (tourTimer) { stopTour(true); return; }
        tourIndex = 0;
        tourBtn.textContent = "⏹ Stop tour";
        tourStep();
    });
    // Touching the scene or pressing Esc ends the tour so the user stays in control
    renderer.domElement.addEventListener("pointerdown", () => { if (tourTimer) stopTour(false); });
    window.addEventListener("keydown", e => { if (e.key === "Escape" && tourTimer) stopTour(false); });

    // Weight calculator (uses each body's surface gravity) 
    const nameEl = document.getElementById("info-name");
    const weightInput = document.getElementById("weight-input");
    const weightResult = document.getElementById("weight-result");

    function updateWeight() {
        const name = nameEl.textContent;
        const gravity = PLANET_GRAVITY[name];
        const weight = parseFloat(weightInput.value);
        if (!gravity || !(weight > 0)) { weightResult.textContent = ""; return; }
        weightResult.textContent = "On " + name + " you would weigh " + (weight * gravity).toFixed(1) +
            " kg (" + gravity + "× Earth gravity).";
    }
    weightInput.addEventListener("input", updateWeight);
    new MutationObserver(updateWeight).observe(nameEl, { childList: true, characterData: true, subtree: true });

    // Photo: saves the current view as a PNG 
    document.getElementById("btn-shot").addEventListener("click", () => {
        if (composer && glowEnabled) composer.render(); else renderer.render(scene, camera);       // render right before capture so the image is not blank
        const link = document.createElement("a");
        link.download = "solar-system.png";
        link.href = renderer.domElement.toDataURL("image/png");
        link.click();
    });

    //  Toggle buttons: reverse time, trails, glow, zodiac, sparkles 
    const toggle = (id, onChange) => {
        const button = document.getElementById(id);
        button.addEventListener("click", () => {
            const on = button.getAttribute("aria-pressed") !== "true";
            button.setAttribute("aria-pressed", String(on));
            onChange(on);
        });
    };
    toggle("btn-reverse", on => { timeDirection = on ? -1 : 1; });
    toggle("btn-trails", on => missions.setTrails(on));
    toggle("btn-glow", on => { glowEnabled = on; });
    toggle("btn-zodiac", on => zodiac.setVisible(on));
    toggle("btn-sparkles", on => dreamy.setSparkles(on));

    // Fullscreen 
    document.getElementById("btn-full").addEventListener("click", () => {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen();
    });
}
