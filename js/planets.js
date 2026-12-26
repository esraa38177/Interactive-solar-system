// Set to true if you want to use image textures
const USE_IMAGE_TEXTURES = true;
const SHOW_ORBIT_LINES = true;

// Planet positions
const RING_RADIUS_X = 10;
const RING_RADIUS_Z = 9;


// Planet information


const PLANET_DATA = [
    { name: "Mercury", size: 0.5,  orbit: 0.55, angleDeg: 40,  file: "2k_mercury.jpg",       color: 0xb8a070, rotationSpeed: 0.3,  revolutionSpeed: 0.90 },
    { name: "Venus",   size: 0.9,  orbit: 0.78, angleDeg: 200, file: "2k_venus_surface.jpg", color: 0xe0a050, rotationSpeed: -0.2, revolutionSpeed: 0.55 },
    { name: "Earth",   size: 1.0,  orbit: 1.03, angleDeg: 0,   file: "2k_earth_daymap.jpg",  color: 0x2266ff, rotationSpeed: 0.8,  revolutionSpeed: 0.25 },
    { name: "Mars",    size: 0.7,  orbit: 1.3, angleDeg: 120, file: "2k_mars.jpg",          color: 0xc9703f, rotationSpeed: 0.65, revolutionSpeed: 0.18 },
    { name: "Jupiter", size: 1.8, orbit: 2.1, angleDeg: 240, file: "2k_jupiter.jpg",       color: 0xc09060, rotationSpeed: 1.1,  revolutionSpeed: 0.12 },
    { name: "Saturn",  size: 1.5,  orbit: 2.75, angleDeg: 80,  file: "2k_saturn.jpg",        color: 0xf0d9a0, rotationSpeed: 1.0,  revolutionSpeed: 0.09 },
    { name: "Uranus",  size: 1.1,  orbit: 3.3, angleDeg: 300, file: "2k_uranus.jpg",        color: 0x9fdada, rotationSpeed: 0.7,  revolutionSpeed: 0.06 },
    { name: "Neptune", size: 1.1,  orbit: 3.8, angleDeg: 160, file: "2k_neptune.jpg",       color: 0x2a4fc0, rotationSpeed: 0.75, revolutionSpeed: 0.045 },
    { name: "Pluto",   size: 0.35, orbit: 4.45, angleDeg: 20,  file: "2k_pluto.jpg",         color: 0xc9b79c, rotationSpeed: 0.2,  revolutionSpeed: 0.03 },
    { name: "Ceres",   size: 0.3,  orbit: 1.6,  angleDeg: 300, file: "2k_ceres_fictional.jpg", color: 0x9a8f85, rotationSpeed: 0.5, revolutionSpeed: 0.14 }
];



// Creates the solar system
function createSolarSystem(scene) {

    const solarSystem = new THREE.Group();
    solarSystem.name = "SolarSystem";

    const sun = createSun();
    solarSystem.add(sun);

    const planets = [];

    PLANET_DATA.forEach(data => {
        const planet = createPlanet(data);
        solarSystem.add(planet);

        if (SHOW_ORBIT_LINES) {
            solarSystem.add(createOrbitLine(data.orbit));
        }

        // Saturn's rings live in the group (not on the planet) so the planet's
        // spin does not wobble the ring tilt; updateSolarSystem keeps them in place.
        if (data.name === "Saturn") {
            planet.userData.rings = createSaturnRings(data.size);
            planet.userData.rings.position.copy(planet.position);
            solarSystem.add(planet.userData.rings);
        }

        createMoons(planet, solarSystem);   // satellites

        planets.push(planet);
    });

    const belt = createAsteroidBelt();
    solarSystem.add(belt);

    scene.add(solarSystem);
    return { group: solarSystem, sun, planets, belt };
}

// Creates the Sun
function createSun() {
    const geometry = new THREE.SphereGeometry(2.6, 64, 64);
    const material = new THREE.MeshBasicMaterial({
        map: createProceduralTexture("Sun")
    });

    const sun = new THREE.Mesh(geometry, material);
    sun.name = "Sun";
    sun.userData = { type: "sun", name: "Sun" };

    // Adds glow around the Sun
    const glowTexture = createGlowTexture();

    const makeGlow = (scale, opacity) => {
        const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
            map: glowTexture,
            blending: THREE.AdditiveBlending,
            transparent: true,
            depthWrite: false,
            opacity: opacity
        }));

        sprite.scale.set(scale, scale, 1);
        return sprite;
    };

    sun.add(makeGlow(9, 1.0));
    sun.add(makeGlow(14, 0.45));

    return sun;
}

// Creates and positions a planet

function createPlanet(data) {

    const geometry = new THREE.SphereGeometry(data.size, 64, 64);

    // Generate procedural texture as a fallback
    const proceduralTexture = createProceduralTexture(data.name);

    let material;

    // Use different material types
    if (data.name === "Jupiter") {

        material = new THREE.MeshPhongMaterial({
            map: proceduralTexture,
            shininess: 18,
            specular: 0x333333
        });

    } else {

        material = new THREE.MeshStandardMaterial({
            map: proceduralTexture,
            roughness: 0.85,
            metalness: 0.0
        });
    }

    // Load real planet image textures
    if (USE_IMAGE_TEXTURES) {

        const textureLoader = new THREE.TextureLoader();

        textureLoader.load(
            "assets/textures/" + data.file,

            // When texture loads successfully
            (texture) => {

                texture.encoding = THREE.sRGBEncoding;
                texture.anisotropy = 8;

                material.map = texture;
                material.needsUpdate = true;

            },

            undefined,

            // If image cannot be loaded
            (error) => {
                console.warn(
                    "Texture not found, using procedural texture:",
                    data.file
                );
            }
        );
    }

    // Keep the remaining original code below this line

    const planet = new THREE.Mesh(geometry, material);
    planet.name = data.name;

    // Places the planet around the Sun
    const angle = THREE.MathUtils.degToRad(data.angleDeg);

    planet.position.set(
        Math.cos(angle) * RING_RADIUS_X * data.orbit,
        0,
        -Math.sin(angle) * RING_RADIUS_Z * data.orbit
    );

    planet.rotation.z = 0.2;
    planet.castShadow = true;
    planet.receiveShadow = true;

   planet.userData = {
    type: "planet",
    name: data.name,
    orbit: data.orbit,
    angle: angle,
    originalColor: data.color,

    rotationSpeed: data.rotationSpeed,
    revolutionSpeed: data.revolutionSpeed
};

    // Soft atmosphere halo around planets that have one
    const glowColor = ATMOSPHERE_COLORS[data.name];
    if (glowColor) {
        const glow = new THREE.Mesh(new THREE.SphereGeometry(data.size * 1.12, 48, 48), createAtmosphereMaterial(glowColor));
        glow.raycast = () => {};              // the halo must not block clicks
        planet.add(glow);
    }

    // Earth also gets a slowly moving cloud layer
    if (data.name === "Earth") {
        const clouds = new THREE.Mesh(
            new THREE.SphereGeometry(data.size * 1.015, 48, 48),
            new THREE.MeshStandardMaterial({ map: createCloudTexture(), transparent: true, depthWrite: false, roughness: 1 })
        );
        clouds.raycast = () => {};
        planet.add(clouds);
        planet.userData.clouds = clouds;
    }

    return planet;
}

// Creates the asteroid belt between Mars and Jupiter:
// thousands of fine dust points plus ~1000 lumpy 3D rocks (instanced for speed)
function createAsteroidBelt() {
    const belt = new THREE.Group();
    belt.name = "AsteroidBelt";

    // Dust
    const positions = [];
    for (let i = 0; i < 3000; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = 14.8 + Math.random() * 2.2;
        positions.push(Math.cos(angle) * radius, (Math.random() - 0.5) * 0.6, Math.sin(angle) * radius);
    }
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    belt.add(new THREE.Points(dustGeometry, new THREE.PointsMaterial({ color: 0xb8a58c, size: 0.08 })));

    // Rocks: 5 different lumpy shapes, each drawn 200 times with random size/rotation
    const dummy = new THREE.Object3D();
    [0x8c7b6b, 0x6f6558, 0xa08f7d, 0x5e5650, 0x7d6c5a].forEach((tint, k) => {
        const geometry = new THREE.IcosahedronBufferGeometry(1, 1);
        const pos = geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
            // Same bump for the same point, so the surface has no cracks
            const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
            const bump = 1 + 0.28 * Math.sin(x * 5.1 + k) * Math.cos(y * 4.3 + z * 3.7 + k * 2);
            pos.setXYZ(i, x * bump, y * bump, z * bump);
        }
        geometry.computeVertexNormals();

        const rocks = new THREE.InstancedMesh(
            geometry,
            new THREE.MeshStandardMaterial({ color: tint, roughness: 1, metalness: 0, flatShading: true }),
            200
        );
        for (let i = 0; i < 200; i++) {
            const angle = Math.random() * Math.PI * 2;
            const radius = 14.8 + Math.random() * 2.2;
            const size = (i < 3 && k < 2) ? 0.35 + Math.random() * 0.15      // a few big ones
                                           : 0.04 + Math.pow(Math.random(), 3) * 0.25;
            dummy.position.set(Math.cos(angle) * radius, (Math.random() - 0.5) * 0.6, Math.sin(angle) * radius);
            dummy.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
            dummy.scale.set(size, size * (0.6 + Math.random() * 0.4), size * (0.9 + Math.random() * 0.3));
            dummy.updateMatrix();
            rocks.setMatrixAt(i, dummy.matrix);
        }
        rocks.instanceMatrix.needsUpdate = true;
        rocks.frustumCulled = false;
        belt.add(rocks);
    });

    return belt;
}

// Satellites (moons): size, distance from the planet, orbit speed (negative = backwards), tint
const MOON_DATA = {
    Earth:   [{ name: "Moon",     size: 0.27, distance: 2.0, speed: 1.6,  color: 0xffffff }],
    Mars:    [{ name: "Phobos",   size: 0.12, distance: 1.3, speed: 3.2,  color: 0xcfc0b0 },
              { name: "Deimos",   size: 0.09, distance: 1.8, speed: 2.2,  color: 0xd8ccc0 }],
    Jupiter: [{ name: "Io",       size: 0.22, distance: 2.7, speed: 2.4,  color: 0xffe680 },
              { name: "Europa",   size: 0.20, distance: 3.2, speed: 1.8,  color: 0xfff2dc },
              { name: "Ganymede", size: 0.30, distance: 3.9, speed: 1.3,  color: 0xd8c8b8 },
              { name: "Callisto", size: 0.27, distance: 4.6, speed: 0.9,  color: 0xb8a898 }],
    Saturn:  [{ name: "Titan",    size: 0.32, distance: 4.8, speed: 1.0,  color: 0xffc870 }],
    Neptune: [{ name: "Triton",   size: 0.24, distance: 2.4, speed: -1.2, color: 0xe8f0ff }]
};
let moonTexture = null;

// Creates the moons of one planet. Each moon sits on a pivot that turns around the planet.
function createMoons(planet, solarSystem) {
    if (!moonTexture) moonTexture = createProceduralTexture("Moon");

    planet.userData.moons = (MOON_DATA[planet.name] || []).map(m => {
        const pivot = new THREE.Group();
        pivot.rotation.x = (Math.random() - 0.5) * 0.3;     // slightly tilted orbit
        pivot.rotation.y = Math.random() * Math.PI * 2;     // random starting position
        pivot.position.copy(planet.position);

        const moon = new THREE.Mesh(
            new THREE.SphereGeometry(m.size, 24, 24),
            new THREE.MeshStandardMaterial({ map: moonTexture, color: m.color, roughness: 1 })
        );
        moon.name = m.name;
        moon.position.x = m.distance;
        moon.castShadow = true;
        moon.receiveShadow = true;

        pivot.add(moon);
        solarSystem.add(pivot);
        return { pivot: pivot, speed: m.speed };
    });
}

// Creates Saturn's rings from two flattened TorusGeometry bands
function createSaturnRings(planetSize) {
    const rings = new THREE.Group();
    rings.name = "SaturnRings";

    [{ r: 1.55, t: 0.16, color: 0xa89468 },
     { r: 1.98, t: 0.20, color: 0xd8c89a }].forEach(b => {
        const band = new THREE.Mesh(
            new THREE.TorusGeometry(planetSize * b.r, planetSize * b.t, 8, 128),
            new THREE.MeshPhongMaterial({ color: b.color, shininess: 10, side: THREE.DoubleSide })
        );
        band.rotation.x = Math.PI / 2;   // lay the torus flat
        band.scale.z = 0.06;             // flatten into a thin disc
        band.castShadow = true;
        band.receiveShadow = true;
        rings.add(band);
    });

    rings.rotation.z = -0.45;            // tilt the ring system
    return rings;
}

// Creates an orbit line
function createOrbitLine(orbitMultiplier) {
    const points = [];

    for (let i = 0; i <= 128; i++) {
        const a = (i / 128) * Math.PI * 2;

        points.push(new THREE.Vector3(
            Math.cos(a) * RING_RADIUS_X * orbitMultiplier,
            0,
            Math.sin(a) * RING_RADIUS_Z * orbitMultiplier
        ));
    }

    const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(points),
        new THREE.LineBasicMaterial({
            color: 0x444466,
            transparent: true,
            opacity: 0.4
        })
    );

    line.name = "OrbitLine";
    return line;
}

// Updates planet rotation and revolution
function updateSolarSystem(solarSystem, deltaTime) {

    // deltaTime is already clamped and scaled by the speed control in main.js
    const safeDelta = deltaTime;

    // Slowly turn the asteroid belt
    if (solarSystem.belt) solarSystem.belt.rotation.y += 0.03 * safeDelta;

    // Rotate the Sun
    solarSystem.sun.rotation.y += 0.12 * safeDelta;

    // Update each planet
    solarSystem.planets.forEach(planet => {

        const data = planet.userData;

        // Rotation around its own axis
        planet.rotation.y += data.rotationSpeed * safeDelta;
        if (data.clouds) data.clouds.rotation.y += 0.06 * safeDelta;

        // Revolution around the Sun
        data.angle += data.revolutionSpeed * safeDelta;

        planet.position.x =
            Math.cos(data.angle) * RING_RADIUS_X * data.orbit;

        planet.position.z =
            -Math.sin(data.angle) * RING_RADIUS_Z * data.orbit;

        // Saturn's rings follow the planet
        if (data.rings) data.rings.position.copy(planet.position);

        // Moons follow the planet and orbit it
        (data.moons || []).forEach(m => {
            m.pivot.position.copy(planet.position);
            m.pivot.rotation.y += m.speed * safeDelta;
        });
    });
}

// Halo colors (hex) for planets with an atmosphere
const ATMOSPHERE_COLORS = {
    Venus: 0xffc070, Earth: 0x4aa3ff, Mars: 0xff8a5a,
    Saturn: 0xffe6a0, Uranus: 0x9fffff, Neptune: 0x4a7aff
};

// Glow that is brightest at the planet's edge (a simple Fresnel-style shader)
function createAtmosphereMaterial(color) {
    return new THREE.ShaderMaterial({
        uniforms: { glowColor: { value: new THREE.Color(color) } },
        vertexShader: `
            varying vec3 vNormal;
            void main() {
                vNormal = normalize(normalMatrix * normal);
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }`,
        fragmentShader: `
            uniform vec3 glowColor;
            varying vec3 vNormal;
            void main() {
                float intensity = pow(max(0.65 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0), 3.0);
                gl_FragColor = vec4(glowColor, 1.0) * intensity * 1.8;
            }`,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false
    });
}
