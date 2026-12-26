// Extra objects: a comet on a stretched orbit and a small space station around Earth.
// Returns an object with update(simDelta), called every frame from main.js.
function createExtras(solarSystem, scene) {

    const earth = solarSystem.planets.find(p => p.name === "Earth");

    // Space station orbiting Earth 
    const stationPivot = new THREE.Group();
    stationPivot.rotation.x = 0.7;                        // tilted orbit
    const station = new THREE.Group();
    station.name = "SpaceStation";

    const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0xdddddd, metalness: 0.6, roughness: 0.4 });
    const panelMaterial = new THREE.MeshStandardMaterial({ color: 0x2a5cff, emissive: 0x112266, metalness: 0.3, roughness: 0.5 });
    station.add(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.05), bodyMaterial));
    [-1, 1].forEach(side => {
        const panel = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.004, 0.16), panelMaterial);
        panel.position.z = side * 0.14;
        station.add(panel);
    });
    station.position.x = 1.5;
    station.scale.setScalar(1.6);
    stationPivot.add(station);
    scene.add(stationPivot);

    // Comet 
    const cometPivot = new THREE.Group();
    cometPivot.rotation.set(0.35, 0.5, 0);                // tilt the comet's orbit
    scene.add(cometPivot);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 16), new THREE.MeshBasicMaterial({ color: 0xdff0ff }));
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: createGlowTexture(), color: 0x88c8ff,
        blending: THREE.AdditiveBlending, transparent: true, depthWrite: false
    }));
    glow.scale.set(2.2, 2.2, 1);
    head.add(glow);
    head.name = "Comet";
    cometPivot.add(head);

    // The tail is a stream of points that always points away from the Sun
    const TAIL = 120;
    const tailPositions = new Float32Array(TAIL * 3);
    const tailColors = new Float32Array(TAIL * 3);
    const tailJitter = [];
    for (let i = 0; i < TAIL; i++) {
        const fade = 1 - i / TAIL;
        tailColors.set([0.55 * fade, 0.8 * fade, fade], i * 3);
        tailJitter.push(new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(0.5));
    }
    const tailGeometry = new THREE.BufferGeometry();
    tailGeometry.setAttribute("position", new THREE.BufferAttribute(tailPositions, 3));
    tailGeometry.setAttribute("color", new THREE.BufferAttribute(tailColors, 3));
    const tail = new THREE.Points(tailGeometry, new THREE.PointsMaterial({
        size: 0.22, vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false
    }));
    tail.frustumCulled = false;
    scene.add(tail);

    // Orbit shape (ellipse, Sun at one focus): r = p / (1 + e cos(theta)); speed ~ 1 / r^2
    const e = 0.8, p = 12.24, k = 28;
    let theta = 2.5;
    const worldPos = new THREE.Vector3();
    const away = new THREE.Vector3();

    return {
        update(dt) {
            // Station follows Earth and circles it
            stationPivot.position.copy(earth.position);
            stationPivot.rotation.y += 2.6 * dt;

            // Comet moves fast near the Sun and slowly far away (Kepler's 2nd law)
            const r = p / (1 + e * Math.cos(theta));
            theta += (k / (r * r)) * dt;
            head.position.set(r * Math.cos(theta), 0, -r * Math.sin(theta));

            // Tail: longer when the comet is close to the Sun
            head.getWorldPosition(worldPos);
            away.copy(worldPos).normalize();
            const length = Math.min(14, 90 / worldPos.length());
            for (let i = 0; i < TAIL; i++) {
                const t = i / TAIL;
                tailPositions[i * 3]     = worldPos.x + away.x * t * length + tailJitter[i].x * t;
                tailPositions[i * 3 + 1] = worldPos.y + away.y * t * length + tailJitter[i].y * t;
                tailPositions[i * 3 + 2] = worldPos.z + away.z * t * length + tailJitter[i].z * t;
            }
            tailGeometry.attributes.position.needsUpdate = true;
        }
    };
}