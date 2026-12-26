// The 12 zodiac constellations, drawn as glowing star figures on a ring around the Solar System.
// Real star positions (right ascension in hours, declination in degrees) are converted to the
// ecliptic, the plane of the planets' orbits, so the ring sits exactly around our orbit plane.
// Star positions are simplified for the figures. name, symbol, traditional dates, color,
// brightest stars, fact, stars [RA hours, Dec degrees], lines [star index pairs].
const ZODIAC = [
    ["Aries", "♈", "Mar 21 – Apr 19", 0xff9aa8, "Hamal, Sheratan, Mesarthim", "Aries is faint; its brightest star Hamal is an orange giant.",
        [[2.12, 23.46], [1.91, 20.81], [1.89, 19.29], [2.83, 27.26]], [[3, 0], [0, 1], [1, 2]]],
    ["Taurus", "♉", "Apr 20 – May 20", 0xffd27a, "Aldebaran, Elnath", "Aldebaran is the bull's red eye, and the Pleiades star cluster (Seven Sisters) is in Taurus.",
        [[4.60, 16.51], [5.44, 28.61], [5.63, 21.14], [4.48, 19.18], [4.48, 15.87], [4.33, 15.63], [3.79, 24.11]], [[2, 0], [0, 1], [0, 4], [4, 5], [4, 3]]],
    ["Gemini", "♊", "May 21 – Jun 20", 0x9fdada, "Pollux, Castor, Alhena", "Castor and Pollux mark the heads of the twins; Pollux is the brighter one.",
        [[7.58, 31.89], [7.76, 28.03], [6.63, 16.40], [6.73, 25.13], [6.38, 22.51], [7.34, 21.98], [6.25, 22.51]], [[0, 3], [3, 4], [4, 6], [1, 5], [5, 2], [0, 1]]],
    ["Cancer", "♋", "Jun 21 – Jul 22", 0xc9b8ff, "Al Tarf, Acubens", "Cancer is very faint: look for an upside-down Y between Leo and Gemini.",
        [[8.28, 9.19], [8.74, 18.15], [8.72, 21.47], [8.97, 11.86], [8.78, 28.76]], [[0, 1], [1, 2], [1, 3], [2, 4]]],
    ["Leo", "♌", "Jul 23 – Aug 22", 0xffb86b, "Regulus, Denebola, Algieba", "Regulus, the \"little king\", marks the heart of the lion.",
        [[10.14, 11.97], [11.82, 14.57], [10.33, 19.84], [11.24, 20.52], [11.24, 15.43], [10.28, 23.42], [9.88, 26.0], [9.76, 23.77]],
        [[0, 2], [2, 5], [5, 6], [6, 7], [7, 2], [2, 3], [3, 1], [1, 4], [4, 0], [3, 4]]],
    ["Virgo", "♍", "Aug 23 – Sep 22", 0xb9ffcf, "Spica, Vindemiatrix, Porrima", "Spica, meaning \"ear of wheat\", is Virgo's brightest star.",
        [[13.42, -11.16], [13.04, 10.96], [12.69, -1.45], [11.84, 1.76], [13.58, -0.60], [12.93, 3.40]], [[3, 2], [2, 0], [2, 5], [5, 1], [2, 4], [4, 0]]],
    ["Libra", "♎", "Sep 23 – Oct 22", 0xffb3e6, "Zubenelgenubi, Zubeneschamali", "Libra, the scales, is the only zodiac constellation that is an object, not a creature.",
        [[14.85, -16.04], [15.28, -9.38], [15.59, -14.79], [15.07, -25.28]], [[0, 1], [1, 2], [2, 0], [0, 3]]],
    ["Scorpius", "♏", "Oct 23 – Nov 21", 0xff7a8a, "Antares, Shaula, Sargas", "Antares, a red supergiant, glows at the scorpion's heart.",
        [[16.09, -19.81], [16.0, -22.62], [15.98, -26.11], [16.49, -26.43], [16.60, -28.22], [16.84, -34.29], [16.86, -38.05], [16.9, -42.36], [17.62, -42.99], [17.71, -39.03], [17.56, -37.10], [17.51, -37.30]],
        [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11]]],
    ["Sagittarius", "♐", "Nov 22 – Dec 21", 0x9ab8ff, "Kaus Australis, Nunki, Ascella", "Its brightest stars form a teapot, and the center of our Milky Way lies in this direction.",
        [[18.10, -30.42], [18.35, -29.83], [18.40, -34.38], [18.47, -25.42], [18.92, -26.30], [18.76, -26.99], [19.04, -29.88], [19.12, -27.67]],
        [[0, 1], [1, 2], [2, 6], [6, 7], [7, 4], [4, 5], [5, 3], [3, 1]]],
    ["Capricornus", "♑", "Dec 22 – Jan 19", 0xa8e6cf, "Deneb Algedi, Dabih", "The sea-goat is faint; Deneb Algedi means \"the tail of the goat\".",
        [[20.30, -12.54], [20.35, -14.78], [20.77, -25.27], [20.86, -26.92], [21.03, -22.41], [21.67, -16.66], [21.78, -16.13], [21.10, -17.23]],
        [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0]]],
    ["Aquarius", "♒", "Jan 20 – Feb 18", 0x7fd8ff, "Sadalsuud, Sadalmelik", "Sadalsuud, its brightest star, is Arabic for \"luck of lucks\".",
        [[20.79, -9.50], [21.53, -5.57], [22.10, -0.32], [22.36, -1.39], [22.48, -0.02], [22.59, -0.12], [22.28, -7.78], [22.91, -15.82]],
        [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [3, 6], [6, 7]]],
    ["Pisces", "♓", "Feb 19 – Mar 20", 0xd6a8ff, "Alrescha, Eta Piscium", "Two fish joined by a cord; the name Alrescha means \"the cord\".",
        [[23.07, 3.82], [23.29, 3.28], [23.46, 6.38], [23.67, 5.63], [23.99, 6.86], [0.81, 7.59], [1.05, 7.89], [1.51, 6.14], [1.69, 5.49], [2.03, 2.76], [1.76, 9.16], [1.52, 15.35]],
        [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [8, 10], [10, 11]]]
];

const ZODIAC_RADIUS = 60;   // just outside Pluto's orbit

/** Equatorial (RA hours, Dec degrees) -> point on the ring, with the ecliptic as the flat plane. */
function zodiacPosition(raHours, decDeg) {
    const a = raHours * 15 * Math.PI / 180, d = decDeg * Math.PI / 180, eps = 23.4393 * Math.PI / 180;
    const lon = Math.atan2(Math.sin(a) * Math.cos(eps) + Math.tan(d) * Math.sin(eps), Math.cos(a));
    const lat = Math.asin(Math.sin(d) * Math.cos(eps) - Math.cos(d) * Math.sin(eps) * Math.sin(a));
    return new THREE.Vector3(
        ZODIAC_RADIUS * Math.cos(lat) * Math.cos(lon),
        ZODIAC_RADIUS * Math.sin(lat),
        -ZODIAC_RADIUS * Math.cos(lat) * Math.sin(lon)
    );
}

/** Builds all 12 figures (stars, lines, labels). Returns {setVisible, update}. */
function createZodiac(scene) {
    const group = new THREE.Group();
    group.name = "Zodiac";
    scene.add(group);

    const glow = createGlowTexture();
    const twinkles = [];
    const labels = [];
    const app = document.getElementById("app");

    const labelBox = document.createElement("div");
    labelBox.id = "zodiac-labels";
    app.appendChild(labelBox);

    const card = document.createElement("div");
    card.id = "zodiac-card";
    card.className = "hidden";
    app.appendChild(card);

    ZODIAC.forEach(([name, symbol, dates, color, brightest, fact, stars, lines]) => {
        const points = stars.map(s => zodiacPosition(s[0], s[1]));

        // Stars: glowing sprites that twinkle
        points.forEach((p, i) => {
            const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
                map: glow, color: color, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0.95
            }));
            const base = i === 0 ? 3.4 : 2.0;               // first star of each figure is the brightest
            sprite.position.copy(p);
            sprite.scale.setScalar(base);
            group.add(sprite);
            twinkles.push({ sprite, base, speed: 0.8 + Math.random() * 1.6, phase: Math.random() * 6.28 });
        });

        // Lines joining the stars
        const vertices = [];
        lines.forEach(([a, b]) => vertices.push(points[a], points[b]));
        group.add(new THREE.LineSegments(
            new THREE.BufferGeometry().setFromPoints(vertices),
            new THREE.LineBasicMaterial({ color: color, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false })
        ));

        // Label placed at the middle of the figure, pushed slightly outwards
        const center = points.reduce((sum, p) => sum.add(p), new THREE.Vector3()).divideScalar(points.length);
        center.multiplyScalar(1.06);
        const el = document.createElement("div");
        el.className = "zodiac-label";
        el.innerHTML = "<span>" + symbol + "</span> " + name;
        el.style.color = "#" + color.toString(16).padStart(6, "0");
        el.addEventListener("click", () => {
            card.innerHTML = '<button class="zc-close" aria-label="Close">&times;</button><h3>' + symbol + " " + name + "</h3>" +
                '<p class="zc-dates">Traditional dates: ' + dates + "</p><p>" + fact + '</p><p class="zc-stars">Main stars: ' + brightest + "</p>";
            card.classList.remove("hidden");
            card.querySelector(".zc-close").addEventListener("click", () => card.classList.add("hidden"));
        });
        labelBox.appendChild(el);
        labels.push({ el, center });
    });

    const v = new THREE.Vector3();

    return {
        setVisible(on) {
            group.visible = on;
            labelBox.style.display = on ? "block" : "none";
            if (!on) card.classList.add("hidden");
        },

        // Called every frame: twinkle the stars and move the labels to their screen positions
        update(camera) {
            const t = performance.now() / 1000;
            twinkles.forEach(s => s.sprite.scale.setScalar(s.base * (1 + 0.25 * Math.sin(t * s.speed + s.phase))));

            if (!group.visible) return;
            labels.forEach(l => {
                v.copy(l.center).project(camera);
                const show = v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05;
                l.el.style.display = show ? "block" : "none";
                if (show) {
                    l.el.style.left = (v.x * 0.5 + 0.5) * window.innerWidth + "px";
                    l.el.style.top = (-v.y * 0.5 + 0.5) * window.innerHeight + "px";
                }
            });
        }
    };
}
