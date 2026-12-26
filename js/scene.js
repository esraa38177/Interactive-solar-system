
// Creates the scene and camera
function createScene() {

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050510);

    // Camera
    const camera = new THREE.PerspectiveCamera(
        50,
        window.innerWidth / window.innerHeight,
        0.1,
        2000
    );
    camera.position.set(0, 62, 40);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    document.getElementById("scene-container").appendChild(renderer.domElement);

   
// Lighting

// Soft ambient light
const ambientLight = new THREE.AmbientLight(
    0xffffff,
    0.30
);
scene.add(ambientLight);

// Main sunlight
const sunLight = new THREE.PointLight(
    0xffe8c8,
    2.2,
    200
);

sunLight.position.set(0, 0, 0);
sunLight.castShadow = true;

// Shadow quality
sunLight.shadow.mapSize.width = 2048;
sunLight.shadow.mapSize.height = 2048;

sunLight.shadow.camera.near = 0.5;
sunLight.shadow.camera.far = 100;

// Reduce shadow artifacts
sunLight.shadow.bias = -0.0001;

scene.add(sunLight);

// Soft blue fill light
const fillLight = new THREE.DirectionalLight(
    0xdde8ff,
    0.35
);

fillLight.position.set(-12, 10, 8);
scene.add(fillLight);

    // Camera controls
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 6;
    controls.maxDistance = 130;

    // Background stars
    createStarfield(scene);

    return { scene, camera, renderer, controls, effects: { update: createShootingStars(scene) } };
}

// Creates the stars in the background
function createStarfield(scene) {
    const makeLayer = (count, size) => {
        const positions = [];
        const colors = [];
        const tints = [0xffffff, 0xcfe0ff, 0xfff2d0];

        for (let i = 0; i < count; i++) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const radius = 300 + Math.random() * 500;

            positions.push(
                radius * Math.sin(phi) * Math.cos(theta),
                radius * Math.sin(phi) * Math.sin(theta),
                radius * Math.cos(phi)
            );

            const c = new THREE.Color(tints[Math.floor(Math.random() * tints.length)]);
            c.multiplyScalar(0.35 + Math.random() * 0.45);
            colors.push(c.r, c.g, c.b);
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
        geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

        const stars = new THREE.Points(geometry, new THREE.PointsMaterial({
            size: size,
            vertexColors: true,
            sizeAttenuation: false
        }));

        scene.add(stars);
        return stars;
    };

    makeLayer(10000, 1.3).name = "StarfieldSmall";
    makeLayer(700, 2.6).name = "StarfieldBright";

}

// Updates the scene when the window size changes
function handleResize(camera, renderer) {
    window.addEventListener("resize", () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// Soft cloud texture made of several overlapping colored blobs
function createNebulaTexture(hex) {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    const rgb = [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255].join(",");

    for (let i = 0; i < 9; i++) {
        const x = 70 + Math.random() * 116, y = 70 + Math.random() * 116, r = 40 + Math.random() * 70;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, "rgba(" + rgb + ",0.35)");
        g.addColorStop(1, "rgba(" + rgb + ",0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, size, size);
    }
    return new THREE.CanvasTexture(canvas);
}

// Occasional shooting stars. Returns an update(deltaTime) function.
function createShootingStars(scene) {
    const meteors = [];

    for (let i = 0; i < 3; i++) {
        const geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(0, 0, 8)]);
        geometry.setAttribute("color", new THREE.Float32BufferAttribute([1, 1, 1, 0, 0, 0], 3));   // bright head, fading tail
        const line = new THREE.Line(geometry, new THREE.LineBasicMaterial({
            vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false
        }));
        line.visible = false;
        scene.add(line);
        meteors.push({ line, wait: 2 + Math.random() * 6, life: 0, velocity: new THREE.Vector3() });
    }

    function launch(m) {
        m.line.position.set((Math.random() - 0.5) * 120, 10 + Math.random() * 30, (Math.random() - 0.5) * 120);
        m.velocity.set((Math.random() - 0.5) * 2, -0.35, (Math.random() - 0.5) * 2).normalize().multiplyScalar(70);
        m.line.lookAt(m.line.position.clone().sub(m.velocity));   // tail points backwards
        m.life = 1.4;
        m.line.visible = true;
    }

    return function update(dt) {
        meteors.forEach(m => {
            if (m.life > 0) {
                m.life -= dt;
                m.line.position.addScaledVector(m.velocity, dt);
                m.line.material.opacity = Math.max(m.life / 1.4, 0);
                if (m.life <= 0) { m.line.visible = false; m.wait = 4 + Math.random() * 8; }
            } else {
                m.wait -= dt;
                if (m.wait <= 0) launch(m);
            }
        });
    };
}
