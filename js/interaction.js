// ---------------------------------------------------------------
// interaction.js  -  Raycasting, selection, camera focus,
// orbit animation and the connection between the UI and the scene.
// OrbitControls itself is created in scene.js (createScene).
// ---------------------------------------------------------------

// Orbit speeds are visual only, not to scale. Jupiter's real year is
// about 12x Earth's, which would look almost still on screen.
const ORBIT_SPEED = {
    Mercury: 2.0, Venus: 1.4, Earth: 1.0, Mars: 0.8,
    Jupiter: 0.5, Saturn: 0.4, Uranus: 0.3, Neptune: 0.25
};
const SPIN_SPEED  = {
    Sun: 0.08, Mercury: 0.4, Venus: -0.3, Earth: 1.2, Mars: 1.1,
    Jupiter: 2.0, Saturn: 1.8, Uranus: 1.2, Neptune: 1.3
};
const BASE_ORBIT_RAD_PER_SEC = 0.3;

const ORIGIN = new THREE.Vector3(0, 0, 0);
const CLICK_DRAG_TOLERANCE = 5; // pixels

function createInteraction({ scene, camera, renderer, controls, solarSystem, ui }) {

    const bodies = [solarSystem.sun, ...solarSystem.planets];
    const DEFAULT_CAMERA_POS = camera.position.clone(); // whatever scene.js set
    const canvas = renderer.domElement;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const minDist = controls.minDistance;
    const maxDist = controls.maxDistance;

    let selected = null;
    let hovered = null;
    let paused = false;
    let speedMultiplier = 1;
    let goalDistance = null;   // smooth zoom target when a body is selected
    let goalCameraPos = null;  // smooth camera target for "Reset view"

    // Selection / hover halo around each body
    bodies.forEach(body => {
        const radius = body.geometry.parameters.radius;
        const halo = new THREE.Mesh(
            new THREE.SphereGeometry(radius * 1.06, 32, 32),
            new THREE.MeshBasicMaterial({
                color: 0x9fdada,
                side: THREE.BackSide,
                transparent: true,
                opacity: 0,
                depthWrite: false,
                blending: THREE.AdditiveBlending
            })
        );
        halo.raycast = () => {}; // the halo must never be hit by the raycaster
        body.add(halo);
        body.userData.halo = halo;
    });

    const setHalo = (body, opacity) => { body.userData.halo.material.opacity = opacity; };

    // ----- Raycasting -----
    function pickBody(event) {
        const rect = canvas.getBoundingClientRect();
        pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);

        // Recursive so Saturn's rings count as part of Saturn. Sprites (the Sun's
        // glow) are not meshes and the halos disable raycasting, so both are ignored.
        const hits = raycaster.intersectObjects(bodies, true);
        for (const hit of hits) {
            if (!hit.object.isMesh) continue;
            let obj = hit.object;
            while (obj && !bodies.includes(obj)) obj = obj.parent;
            if (obj) return obj;
        }
        return null;
    }

    // ----- Selection -----
    function select(body) {
        if (selected === body) return;
        if (selected) setHalo(selected, 0);

        selected = body;
        setHalo(body, 0.3);
        ui.showInfo(body.name);
        ui.hideTooltip();

        goalCameraPos = null;
        goalDistance = Math.max(minDist + 0.5, body.geometry.parameters.radius * 4 + 2);
    }

    function deselect() {
        if (!selected) return;
        setHalo(selected, 0);
        selected = null;
        ui.hideInfo();
    }

    function resetView() {
        deselect();
        goalDistance = null;
        goalCameraPos = DEFAULT_CAMERA_POS.clone();
    }

    // ----- Pointer events (click vs. drag) -----
    let downX = 0, downY = 0;

    canvas.addEventListener("pointerdown", e => {
        downX = e.clientX;
        downY = e.clientY;
        ui.hideTooltip();
    });

    canvas.addEventListener("pointerup", e => {
        const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
        if (moved > CLICK_DRAG_TOLERANCE) return; // it was an orbit drag, not a click

        const body = pickBody(e);
        if (body) select(body);
        else deselect();
    });

    canvas.addEventListener("pointermove", e => {
        if (e.buttons) return; // dragging the camera

        const body = pickBody(e);

        if (hovered && hovered !== selected) setHalo(hovered, 0);
        hovered = body;

        if (body) {
            if (body !== selected) setHalo(body, 0.15);
            canvas.style.cursor = "pointer";
            ui.showTooltip(body.name, e.clientX, e.clientY);
        } else {
            canvas.style.cursor = "";
            ui.hideTooltip();
        }
    });

    canvas.addEventListener("pointerleave", () => {
        if (hovered && hovered !== selected) setHalo(hovered, 0);
        hovered = null;
        ui.hideTooltip();
    });

    // User taking over the camera cancels automatic movement
    controls.addEventListener("start", () => {
        goalDistance = null;
        goalCameraPos = null;
    });

    window.addEventListener("keydown", e => {
        if (e.key === "Escape") deselect();
        if (e.code === "Space" && e.target === document.body) {
            e.preventDefault();
            paused = !paused;
            ui.setPaused(paused);
        }
    });

    // ----- UI callbacks -----
    ui.onClose = deselect;
    ui.onReset = resetView;
    ui.onSpeed = v => { speedMultiplier = v; };
    ui.onPause = p => { paused = p; };

    ui.onZoom = value => {
        goalDistance = null;
        goalCameraPos = null;
        const dist = maxDist - (value / 100) * (maxDist - minDist);
        const offset = camera.position.clone().sub(controls.target);
        camera.position.copy(controls.target).add(offset.setLength(dist));
    };

    // ----- Per-frame update -----
    function update(dt) {

        // Orbit and spin
        if (!paused) {
            const step = dt * speedMultiplier;

            solarSystem.planets.forEach(planet => {
                const d = planet.userData;
                d.angle += BASE_ORBIT_RAD_PER_SEC * (ORBIT_SPEED[d.name] || 1) * step;
                planet.position.x = Math.cos(d.angle) * RING_RADIUS_X * (d.orbit || 1);
                planet.position.z = -Math.sin(d.angle) * RING_RADIUS_Z * (d.orbit || 1);
                planet.rotation.y += (SPIN_SPEED[d.name] || 1) * step;
            });

            solarSystem.sun.rotation.y += SPIN_SPEED.Sun * step;
        }

        // Camera follows the selected body (or returns to the Sun)
        const desired = selected ? selected.position : ORIGIN;
        const follow = 1 - Math.exp(-6 * dt);
        const shift = desired.clone().sub(controls.target).multiplyScalar(follow);
        controls.target.add(shift);
        camera.position.add(shift);

        // Smooth zoom toward the selected body
        if (goalDistance !== null) {
            const offset = camera.position.clone().sub(controls.target);
            const len = offset.length();
            const next = len + (goalDistance - len) * (1 - Math.exp(-4 * dt));
            camera.position.copy(controls.target).add(offset.setLength(next));
            if (Math.abs(goalDistance - next) < 0.05) goalDistance = null;
        }

        // Smooth return to the default view
        if (goalCameraPos) {
            camera.position.lerp(goalCameraPos, 1 - Math.exp(-4 * dt));
            if (camera.position.distanceTo(goalCameraPos) < 0.05) goalCameraPos = null;
        }

        // Keep the zoom slider in sync with mouse-wheel zooming
        const dist = camera.position.distanceTo(controls.target);
        ui.setZoomSlider(((maxDist - dist) / (maxDist - minDist)) * 100);
    }

    return { update, select, deselect, resetView };
}
