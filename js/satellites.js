// Artificial satellites around Earth: the Hubble Space Telescope, a GPS-style constellation
// on a tilted orbit (with a faint orbit ring) and a "train" of small communication satellites.
// Zoom in on Earth to see them. Returns {update(dt)}.
function createSatellites(solarSystem, scene) {

    const earth = solarSystem.planets.find(p => p.name === "Earth");
    const root = new THREE.Group();          // follows Earth every frame
    root.name = "Satellites";
    scene.add(root);

    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe0e0e0, metalness: 0.7, roughness: 0.35 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.8, roughness: 0.3 });
    const panelMat = new THREE.MeshStandardMaterial({ color: 0x2a5cff, emissive: 0x0e1e66, metalness: 0.3, roughness: 0.5 });

    // A generic satellite: gold box with two solar panels
    function makeSatellite() {
        const sat = new THREE.Group();
        sat.add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.04), goldMat));
        [-1, 1].forEach(side => {
            const panel = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.002, 0.04), panelMat);
            panel.position.x = side * 0.07;
            sat.add(panel);
        });
        return sat;
    }

    // Hubble: silver tube with two panels
    function makeHubble() {
        const hubble = new THREE.Group();
        const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.13, 12), bodyMat);
        tube.rotation.z = Math.PI / 2;
        hubble.add(tube);
        [-1, 1].forEach(side => {
            const panel = new THREE.Mesh(new THREE.BoxGeometry(0.002, 0.07, 0.05), panelMat);
            panel.position.z = side * 0.06;
            hubble.add(panel);
        });
        return hubble;
    }

    const orbits = [];

    // Creates one orbit: a tilted pivot, a spinning group and the objects placed on it
    function addOrbit(radius, tilt, speed, objects, ring) {
        const pivot = new THREE.Group();
        pivot.rotation.set(tilt, 0, tilt * 0.4);
        const spinner = new THREE.Group();
        pivot.add(spinner);

        objects.forEach(({ object, angle }) => {
            object.position.set(Math.cos(angle) * radius, 0, -Math.sin(angle) * radius);
            spinner.add(object);
        });

        if (ring) {                                            // faint ring showing the orbit path
            const pts = [];
            for (let i = 0; i <= 96; i++) {
                const a = (i / 96) * Math.PI * 2;
                pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, -Math.sin(a) * radius));
            }
            pivot.add(new THREE.LineLoop(
                new THREE.BufferGeometry().setFromPoints(pts),
                new THREE.LineBasicMaterial({ color: 0x9fdada, transparent: true, opacity: 0.18 })
            ));
        }
        root.add(pivot);
        orbits.push({ spinner, speed });
    }

    // Hubble (low orbit)
    addOrbit(1.3, 0.5, 3.2, [{ object: makeHubble(), angle: 1 }], false);

    // GPS-style constellation: 6 satellites evenly spaced on a high, tilted orbit
    const gps = [];
    for (let i = 0; i < 6; i++) gps.push({ object: makeSatellite(), angle: (i / 6) * Math.PI * 2 });
    addOrbit(2.2, 0.96, 0.9, gps, true);

    // "Train" of 30 tiny satellites following each other
    const train = [];
    for (let i = 0; i < 30; i++) {
        const dot = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.012, 0.012), bodyMat);
        train.push({ object: dot, angle: 2 + i * 0.035 });
    }
    addOrbit(1.8, -0.9, 1.8, train, true);

    return {
        update(dt) {
            root.position.copy(earth.position);
            orbits.forEach(o => { o.spinner.rotation.y += o.speed * dt; });
        }
    };
}
