// Learning extras: explorer rank (gamification), comparison bars and keyboard shortcuts.
function setupExplorer(interaction, solarSystem) {

    const bodies = [solarSystem.sun, ...solarSystem.planets];
    const nameEl = document.getElementById("info-name");
    const app = document.getElementById("app");

    // Explorer rank: counts how many worlds were visited
    const hud = document.createElement("div");
    hud.id = "explorer";
    app.appendChild(hud);
    const toast = document.createElement("div");
    toast.id = "toast";
    app.appendChild(toast);

    const visited = new Set();
    const ranks = ["Cadet", "Pilot", "Navigator", "Commander", "Master Explorer"];

    function renderRank() {
        const n = visited.size, total = bodies.length;
        const rank = n >= total ? 4 : Math.min(3, Math.floor(n / 3));
        hud.innerHTML = "🪐 " + ranks[rank] + " · " + n + "/" + total + " explored" +
            '<div class="rank-bar"><i style="width:' + (n / total) * 100 + '%"></i></div>';
        return n >= total;
    }
    renderRank();

    //  Comparison bars in the info panel 
    const bars = document.createElement("div");
    bars.id = "stat-bars";
    const weightBox = document.getElementById("weight-box");
    weightBox.parentNode.insertBefore(bars, weightBox);

    const MAX = { diameter: 139820, distance: 39.5, gravity: 2.53 };   // Jupiter, Pluto, Jupiter
    function bar(label, value, max, text) {
        const pct = Math.min(1, value / max) * 100;
        return '<div class="bar"><span>' + label + '</span><div><i style="width:' + pct + '%"></i></div><b>' + text + "</b></div>";
    }

    function renderBars(name) {
        const s = PLANET_STATS[name];
        if (!s) { bars.innerHTML = ""; return; }
        bars.innerHTML =
            bar("Size", s.diameter, MAX.diameter, s.diameter.toLocaleString() + " km") +
            bar("Distance", s.distance, MAX.distance, s.distance + " AU") +
            bar("Gravity", s.gravity, MAX.gravity, s.gravity + "×");
    }

    // Runs whenever the info panel shows a new body
    new MutationObserver(() => {
        const name = nameEl.textContent;
        renderBars(name);
        if (bodies.some(b => b.name === name) && !visited.has(name)) {
            visited.add(name);
            if (renderRank()) {
                toast.textContent = "🏆 Master Explorer! You visited every world.";
                toast.classList.add("show");
                setTimeout(() => toast.classList.remove("show"), 5000);
            }
        }
    }).observe(nameEl, { childList: true, characterData: true, subtree: true });

    // Keyboard shortcuts: 0 = Sun, 1-9 = planets
    window.addEventListener("keydown", e => {
        if (e.target.tagName === "INPUT" || document.getElementById("intro").style.display !== "none") return;
        if (e.key >= "0" && e.key <= "9" && bodies[Number(e.key)]) interaction.focusOn(bodies[Number(e.key)]);
    });
}
