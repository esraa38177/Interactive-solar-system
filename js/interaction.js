// Click-to-select, hover feedback, camera zoom and the info panel.
// Call setupInteraction(...) once, then call the returned update(deltaTime) every frame.
function setupInteraction(camera, renderer, controls, solarSystem) {

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const pickables = [solarSystem.sun, ...solarSystem.planets];
    const canvas = renderer.domElement;

    // Page elements
    const hint = document.getElementById("hint");
    const panel = document.getElementById("info-panel");
    const tooltip = document.getElementById("tooltip");
    const elType = document.getElementById("info-type");
    const elName = document.getElementById("info-name");
    const elDesc = document.getElementById("info-desc");
    const elStats = document.getElementById("info-stats");
    const elFact = document.getElementById("info-fact");

    // Overview camera, remembered so we can return to it
    const HOME_POSITION = camera.position.clone();
    const HOME_TARGET = controls.target.clone();
    const DEFAULT_MIN_DISTANCE = controls.minDistance;

    let focused = null;      // the Sun or planet we are looking at
    let hovered = null;      // the body under the mouse
    let returning = false;   // flying back to the overview
    let focusDistance = 0;   // wanted camera distance from the focused body
    let settleTime = 0;      // how long we keep easing the zoom after a click
    let zoomGoal = null;     // wanted camera distance set by the zoom buttons

    const lastPos = new THREE.Vector3();
    const tmp = new THREE.Vector3();
    const offset = new THREE.Vector3();

    const nameOf = (body) => body.userData.name || body.name;

    // Finds the Sun or planet under the mouse (or null)
    function pick(event) {
        const rect = canvas.getBoundingClientRect();
        pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);

        // Not recursive, so the Sun's glow sprites are ignored
        const hits = raycaster.intersectObjects(pickables, false);
        return hits.length ? hits[0].object : null;
    }

    // ---------- Hover feedback ----------

    function setHover(body) {
        if (hovered === body) return;

        // Remove the glow from the previous body
        if (hovered && hovered.material.emissive) {
            hovered.material.emissive.setHex(0x000000);
        }

        hovered = body;

        // Planets get a soft glow (the Sun is already self-lit)
        if (body && body.material.emissive) {
            body.material.emissive.setHex(0x1a1f33);
        }

        canvas.style.cursor = body ? "pointer" : "default";
    }

    function showTooltip(body, event) {
        if (!body || body === focused) {
            tooltip.classList.add("hidden");
            return;
        }
        tooltip.textContent = nameOf(body);
        tooltip.style.left = event.clientX + 14 + "px";
        tooltip.style.top = event.clientY + 14 + "px";
        tooltip.classList.remove("hidden");
    }

    function clearHover() {
        setHover(null);
        tooltip.classList.add("hidden");
    }

    // ---------- Info panel ----------

    function showPanel(name) {
        const info = PLANET_INFO[name];

        elName.textContent = name;
        elType.textContent = info ? info.type : "";
        elDesc.textContent = info ? info.description : "";
        elFact.textContent = info ? "Did you know? " + info.fact : "";

        elStats.innerHTML = "";
        if (info) {
            info.stats.forEach(([label, value]) => {
                const row = document.createElement("div");
                const dt = document.createElement("dt");
                const dd = document.createElement("dd");
                dt.textContent = label;
                dd.textContent = value;
                row.append(dt, dd);
                elStats.appendChild(row);
            });
        }

        panel.classList.remove("hidden");
        hint.classList.add("hidden");
    }

    function hidePanel() {
        panel.classList.add("hidden");
        hint.classList.remove("hidden");
    }

    // ---------- Camera actions ----------

    // Zoom toward a body and open its panel
    function focusOn(body) {
        const radius = body.geometry.parameters.radius;

        focused = body;
        returning = false;
        zoomGoal = null;
        focusDistance = radius * 4;
        settleTime = 1.5;

        // Allow the camera to get closer than in the overview
        controls.minDistance = radius * 1.8;
        controls.enablePan = false;

        body.getWorldPosition(lastPos);
        showPanel(nameOf(body));
        tooltip.classList.add("hidden");
    }

    // Fly back to the full Solar System view (also works as "reset view")
    function goHome() {
        focused = null;
        returning = true;
        zoomGoal = null;
        hidePanel();
    }

    // Zoom in (factor < 1) or out (factor > 1) by a smooth step
    function zoomBy(factor) {
        offset.copy(camera.position).sub(controls.target);
        const current = zoomGoal !== null ? zoomGoal : offset.length();

        zoomGoal = THREE.MathUtils.clamp(
            current * factor,
            controls.minDistance,
            controls.maxDistance
        );
        returning = false;
        settleTime = 0;
    }

    // The user took over the camera, so stop any automatic movement
    function userTookControl() {
        returning = false;
        zoomGoal = null;
        settleTime = 0;
    }

    // ---------- Per-frame update ----------

    function update(deltaTime) {
        const dt = Math.min(deltaTime, 0.05);
        const k = 1 - Math.exp(-4 * dt);   // smoothing factor

        if (focused) {
            focused.getWorldPosition(tmp);

            // 1. Follow the body as it orbits
            offset.copy(tmp).sub(lastPos);
            camera.position.add(offset);
            controls.target.add(offset);
            lastPos.copy(tmp);

            // 2. Ease the view center onto the body
            offset.copy(tmp).sub(controls.target).multiplyScalar(k);
            controls.target.add(offset);
            camera.position.add(offset);

            // 3. Ease the zoom (only right after the click, so the user can still zoom freely)
            if (settleTime > 0) {
                settleTime -= dt;
                offset.copy(camera.position).sub(controls.target);
                const dist = offset.length();
                offset.setLength(dist + (focusDistance - dist) * k);
                camera.position.copy(controls.target).add(offset);
            }

        } else if (returning) {
            controls.target.lerp(HOME_TARGET, k);
            camera.position.lerp(HOME_POSITION, k);

            if (camera.position.distanceTo(HOME_POSITION) < 0.05 &&
                controls.target.distanceTo(HOME_TARGET) < 0.05) {
                returning = false;
            }
        }

        // Smooth zoom from the zoom buttons / keys
        if (zoomGoal !== null) {
            offset.copy(camera.position).sub(controls.target);
            const dist = offset.length();
            const next = dist + (zoomGoal - dist) * k;
            offset.setLength(next);
            camera.position.copy(controls.target).add(offset);

            if (Math.abs(zoomGoal - next) < 0.02) zoomGoal = null;
        }

        // Back in the overview: restore the normal limits once the camera is far enough
        if (!focused && !returning &&
            (controls.minDistance !== DEFAULT_MIN_DISTANCE || !controls.enablePan)) {
            const dist = camera.position.distanceTo(controls.target);
            if (dist >= DEFAULT_MIN_DISTANCE) {
                controls.minDistance = DEFAULT_MIN_DISTANCE;
                controls.enablePan = true;
            }
        }
    }

    // ---------- Events ----------

    // Click detection: ignore clicks that were really camera drags
    let downX = 0, downY = 0;

    canvas.addEventListener("pointerdown", (e) => {
        downX = e.clientX;
        downY = e.clientY;
        userTookControl();
        clearHover();
    });

    canvas.addEventListener("pointerup", (e) => {
        if (Math.hypot(e.clientX - downX, e.clientY - downY) > 5) return;
        const body = pick(e);
        if (body && body !== focused) focusOn(body);
    });

    canvas.addEventListener("pointermove", (e) => {
        if (e.buttons !== 0) return;       // dragging the camera
        const body = pick(e);
        setHover(body);
        showTooltip(body, e);
    });

    canvas.addEventListener("pointerleave", clearHover);
    canvas.addEventListener("wheel", userTookControl, { passive: true });

    // Panel buttons and keyboard
    document.getElementById("info-close").addEventListener("click", goHome);
    document.getElementById("info-back").addEventListener("click", goHome);
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") goHome();
    });

    return { update, focusOn, goHome, zoomBy };
}
