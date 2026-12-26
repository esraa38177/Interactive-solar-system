
// Noise functions
let noiseSeed = 0;

// Random value for noise
function hash2(x, y) {
    let h = Math.imul(x + noiseSeed * 1013, 374761393) + Math.imul(y, 668265263);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967295;
}

// Creates smooth noise
function valueNoise(x, y, period) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const fx = x - xi, fy = y - yi;
    const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    const x0 = ((xi % period) + period) % period, x1 = (x0 + 1) % period;
    const a = hash2(x0, yi), b = hash2(x1, yi);
    const c = hash2(x0, yi + 1), d = hash2(x1, yi + 1);
    return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

// Combines different noise layers
function fbm(u, v, period, vScale, octaves) {
    let sum = 0, amp = 0.5, norm = 0;
    for (let o = 0; o < octaves; o++) {
        const f = 1 << o;
        sum += amp * valueNoise(u * period * f, v * vScale * f, period * f);
        norm += amp;
        amp *= 0.5;
    }
    return sum / norm;
}

// Color functions
const clamp01 = t => Math.max(0, Math.min(1, t));
const hexToRgb = hex => [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255];
const mixRgb = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

// Gets a color from the gradient
function gradientColor(stops, t) {
    const s = clamp01(t) * (stops.length - 1);
    const i = Math.min(Math.floor(s), stops.length - 2);
    return mixRgb(stops[i], stops[i + 1], s - i);
}

// Creates a canvas and colors its pixels
function paintCanvas(width, height, pixelFn) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    const img = ctx.createImageData(width, height);

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const [r, g, b] = pixelFn(x / width, y / height);
            const i = (y * width + x) * 4;
            img.data[i] = r;
            img.data[i + 1] = g;
            img.data[i + 2] = b;
            img.data[i + 3] = 255;
        }
    }
    ctx.putImageData(img, 0, 0);
    return canvas;
}

// Creates textures for gas planets
const TEX_W = 512, TEX_H = 256;

function gasTexture(palette, bands, turbulence) {
    const stops = palette.map(hexToRgb);
    return paintCanvas(TEX_W, TEX_H, (u, v) => {
        const warp = fbm(u, v, 8, 6, 4);
        const fine = fbm(u, v, 16, 40, 3);
        let t = 0.5 + 0.5 * Math.sin((v * bands + warp * turbulence) * Math.PI * 2);
        t = clamp01(t * 0.7 + fine * 0.3);
        return gradientColor(stops, t);
    });
}

// Creates rocky textures
function noiseTexture(palette, period, vScale, octaves, contrast) {
    const stops = palette.map(hexToRgb);
    return paintCanvas(TEX_W, TEX_H, (u, v) => {
        const n = fbm(u, v, period, vScale, octaves);
        return gradientColor(stops, (n - 0.5) * contrast + 0.5);
    });
}

// Creates Earth's surface
function earthTexture() {
    const ocean = [0x0a2a6e, 0x1b4fb0, 0x2f7fd8].map(hexToRgb);
    const land = [0x2f7d32, 0x6b8e3a, 0x9c8a52, 0xd8d0b8].map(hexToRgb);
    const white = [255, 255, 255];

    return paintCanvas(TEX_W, TEX_H, (u, v) => {
        const h = fbm(u, v, 4, 4, 5);
        let color;
        if (h > 0.5) color = gradientColor(land, ((h - 0.5) / 0.5) * 1.6);
        else color = gradientColor(ocean, h / 0.5);

        // Adds ice near the poles
        const lat = Math.abs(v - 0.5) * 2;
        color = mixRgb(color, white, clamp01((lat - 0.86) * 10));

        // Adds clouds
        const c = fbm(u, v + 5.3, 6, 6, 5);
        return mixRgb(color, white, clamp01((c - 0.55) * 3.5) * 0.85);
    });
}

// Creates Mars' surface
function marsTexture() {
    const stops = [0x5a2a18, 0x9a4a28, 0xc9703f, 0xe0a070].map(hexToRgb);
    const white = [255, 255, 255];
    return paintCanvas(TEX_W, TEX_H, (u, v) => {
        const n = fbm(u, v, 6, 5, 5);
        const base = gradientColor(stops, (n - 0.5) * 1.8 + 0.5);
        const lat = Math.abs(v - 0.5) * 2;
        return mixRgb(base, white, clamp01((lat - 0.93) * 20) * 0.9);
    });
}

// Creates a texture based on the planet name
function createProceduralTexture(name) {
    noiseSeed = name.length * 7;
    let canvas;

    switch (name) {
        case "Earth":
            canvas = earthTexture();
            break;

        case "Mars":
            canvas = marsTexture();
            break;

        case "Jupiter":
            canvas = gasTexture([0x8a6a4a, 0xe8d8b8, 0xc09060, 0xf0e6d0, 0x9a5a3a], 9, 0.9);
            break;

        case "Mercury":
            canvas = noiseTexture([0x6a5530, 0x9c7f4a, 0xd8b878], 6, 6, 5, 1.6);
            break;

        case "Venus":
            canvas = gasTexture([0xb5651d, 0xe0a050, 0xf2c885, 0xc98438], 2.5, 0.8);
            break;

        case "Saturn":
            canvas = gasTexture([0xb89860, 0xe8d098, 0xf2e2b8, 0xd0b070], 7, 0.25);
            break;

        case "Uranus":
            canvas = gasTexture([0x9fdada, 0xcff2f2, 0xa0d8dc], 3, 0.3);
            break;

        case "Neptune":
            canvas = gasTexture([0x1d3f9a, 0x3a68d8, 0x2a4fc0, 0x5a88f0], 5, 0.8);
            break;

        case "Pluto":
            canvas = noiseTexture([0x6b5a4a, 0xc9b79c, 0xe8dcc8], 6, 6, 5, 1.8);
            break;

        case "Ceres":
            canvas = noiseTexture([0x4f4a46, 0x8a8178, 0xb5ada2], 6, 6, 5, 1.8);
            break;

        case "Sun":
            canvas = noiseTexture([0xd23a00, 0xff7a00, 0xffc61a, 0xfff2a0], 12, 6, 5, 2.2);
            break;

        default:
            canvas = noiseTexture([0x666666, 0xaaaaaa], 6, 6, 4, 1.5);
    }

    return new THREE.CanvasTexture(canvas);
}

// Creates the glow around the Sun
function createGlowTexture() {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255,230,140,1)");
    g.addColorStop(0.3, "rgba(255,170,40,0.75)");
    g.addColorStop(0.6, "rgba(255,100,0,0.28)");
    g.addColorStop(1, "rgba(255,60,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    return new THREE.CanvasTexture(canvas);
}

// Transparent white cloud texture for Earth's cloud layer
function createCloudTexture() {
    noiseSeed = 99;
    const w = 512, h = 256;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    const img = ctx.createImageData(w, h);

    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            const c = fbm(x / w, y / h, 6, 6, 5);
            const alpha = Math.max(0, Math.min(1, (c - 0.5) * 3.2));
            const i = (y * w + x) * 4;
            img.data[i] = img.data[i + 1] = img.data[i + 2] = 255;
            img.data[i + 3] = alpha * 230;
        }
    }
    ctx.putImageData(img, 0, 0);
    return new THREE.CanvasTexture(canvas);
}
