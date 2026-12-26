// NASA missions and orbit trails (ideas from NASA Eyes on the Solar System and KStars):
//  - Voyager 1 flying away from the Sun, Parker Solar Probe skimming close to it
//  - optional fading trails behind every planet
function createMissions(solarSystem, scene) {

    // Small spacecraft are hard to see, so each gets a tiny shining dot
    const glowTexture = createGlowTexture();
    const makeDot = () => {
        const dot = new THREE.Sprite(new THREE.SpriteMaterial({
            map: glowTexture, color: 0xffffff, blending: THREE.AdditiveBlending,
            transparent: true, depthWrite: false, opacity: 0.7
        }));
        dot.scale.set(1.1, 1.1, 1);
        return dot;
    };

    // Voyager 1: dish + boom + body, always facing the Sun 
    const voyager = new THREE.Group();
    voyager.name = "Voyager 1";
    const gold = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.7, roughness: 0.35, side: THREE.DoubleSide });
    const grey = new THREE.MeshStandardMaterial({ color: 0xbbbbbb, metalness: 0.5, roughness: 0.5 });
    const dish = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), gold);
    dish.rotation.x = -Math.PI / 2;                      // open side faces the Sun
    voyager.add(dish);
    const bus = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.07, 10), grey);
    bus.position.z = -0.04;
    voyager.add(bus);
    const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.5, 6), grey);
    boom.rotation.z = Math.PI / 2;
    boom.position.set(0.25, 0, -0.08);
    voyager.add(boom);
    voyager.add(makeDot());
    scene.add(voyager);

    // Parker Solar Probe: heat shield always facing the Sun 
    const parkerPivot = new THREE.Group();
    parkerPivot.rotation.x = 0.4;                         // tilted orbit
    const parker = new THREE.Group();
    parker.name = "Parker Solar Probe";
    const shield = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.015, 16), new THREE.MeshStandardMaterial({ color: 0xe8e8e8, roughness: 0.8 }));
    shield.rotation.x = Math.PI / 2;
    shield.position.z = 0.07;
    parker.add(shield);
    parker.add(new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.08), grey));
    [-1, 1].forEach(side => {
        const wing = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.004, 0.05), new THREE.MeshStandardMaterial({ color: 0x2a5cff, emissive: 0x112266 }));
        wing.position.x = side * 0.09;
        parker.add(wing);
    });
    parker.add(makeDot());
    parkerPivot.add(parker);
    scene.add(parkerPivot);
    let parkerAngle = 0, voyagerDistance = 22;

    // Planet trails 
    const TRAIL = 140;
    const trails = solarSystem.planets.map(planet => {
        const positions = new Float32Array(TRAIL * 3);
        const colors = new Float32Array(TRAIL * 3);
        const color = new THREE.Color(planet.userData.originalColor);
        for (let i = 0; i < TRAIL; i++) {
            const fade = 1 - i / TRAIL;                    // newest point is brightest
            colors.set([color.r * fade, color.g * fade, color.b * fade], i * 3);
        }
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
        const line = new THREE.Line(geometry, new THREE.LineBasicMaterial({
            vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false
        }));
        line.frustumCulled = false;
        line.visible = false;
        scene.add(line);
        return { planet, positions, geometry, line, started: false };
    });

    return {
        setTrails(on) { trails.forEach(t => { t.line.visible = on; }); },

        update(dt) {
            // Parker circles the Sun quickly
            parkerAngle += 2.4 * dt;
            parker.position.set(Math.cos(parkerAngle) * 4.3, 0, -Math.sin(parkerAngle) * 4.3);
            parker.lookAt(0, 0, 0);

            // Voyager drifts outward, then restarts (loops so it can always be found)
            voyagerDistance += 1.2 * dt;
            if (voyagerDistance > 75) voyagerDistance = 22;
            if (voyagerDistance < 22) voyagerDistance = 75;
            voyager.position.set(Math.cos(0.7) * voyagerDistance, 3 + voyagerDistance * 0.05, -Math.sin(0.7) * voyagerDistance);
            voyager.lookAt(0, 0, 0);

            // Trails only grow while time is running
            trails.forEach(t => {
                const p = t.planet.position;
                if (!t.started) {
                    for (let i = 0; i < TRAIL; i++) t.positions.set([p.x, p.y, p.z], i * 3);
                    t.started = true;
                }
                if (dt === 0) return;
                t.positions.copyWithin(3, 0, (TRAIL - 1) * 3);   // shift old points back
                t.positions.set([p.x, p.y, p.z], 0);              // newest point first
                t.geometry.attributes.position.needsUpdate = true;
            });
        }
    };
}