
// Set to true if you want to use image textures
const USE_IMAGE_TEXTURES = true;
const SHOW_ORBIT_LINES = true;

// Planet positions
const RING_RADIUS_X = 7.4;
const RING_RADIUS_Z = 6.6;


// Planet information


const PLANET_DATA = [
    {
        name: "Earth",
        size: 1.5,
        orbit: 1.00,
        angleDeg: 0,
        file: "2k_earth_daymap.jpg",
        color: 0x2266ff,
        rotationSpeed: 0.8,
        revolutionSpeed: 0.25
    },
    {
        name: "Mars",
        size: 1.4,
        orbit: 1.80,
        angleDeg: 120,
        file: "2k_mars.jpg",
        color: 0xc9703f,
        rotationSpeed: 0.65,
        revolutionSpeed: 0.18
    },
    {
        name: "Jupiter",
        size: 1.75,
        orbit: 2.60,
        angleDeg: 240,
        file: "2k_jupiter.jpg",
        color: 0xc09060,
        rotationSpeed: 1.1,
        revolutionSpeed: 0.12
    }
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

        planets.push(planet);
    });

    scene.add(solarSystem);
    return { group: solarSystem, sun, planets };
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

    return planet;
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

    // Rotate the Sun
    solarSystem.sun.rotation.y += 0.12 * safeDelta;

    // Update each planet
    solarSystem.planets.forEach(planet => {

        const data = planet.userData;

        // Rotation around its own axis
        planet.rotation.y += data.rotationSpeed * safeDelta;

        // Revolution around the Sun
        data.angle += data.revolutionSpeed * safeDelta;

        planet.position.x =
            Math.cos(data.angle) * RING_RADIUS_X * data.orbit;

        planet.position.z =
            -Math.sin(data.angle) * RING_RADIUS_Z * data.orbit;
    });
}

