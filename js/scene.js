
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
    camera.position.set(0, 18, 11);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    document.getElementById("scene-container").appendChild(renderer.domElement);

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.45));

    const sunLight = new THREE.PointLight(0xfff0d0, 1.8, 200);
    sunLight.position.set(0, 0, 0);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 0.5;
    sunLight.shadow.camera.far = 100;
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0xdde8ff, 0.7);
    fillLight.position.set(0, 18, 11);
    scene.add(fillLight);

    // Camera controls
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 6;
    controls.maxDistance = 80;

    // Background stars
    createStarfield(scene);

    return { scene, camera, renderer, controls };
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
            c.multiplyScalar(0.5 + Math.random() * 0.5);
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

    makeLayer(6000, 1.3).name = "StarfieldSmall";
    makeLayer(300, 2.6).name = "StarfieldBright";
}

// Updates the scene when the window size changes
function handleResize(camera, renderer) {
    window.addEventListener("resize", () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}
