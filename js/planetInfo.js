// ---------------------------------------------------------------
// planetInfo.js  -  Text shown in the information panel.
// Keys must match the mesh names used in planets.js.
// ---------------------------------------------------------------

const BODY_INFO = {
    Sun: {
        type: "Star",
        desc: "The star at the centre of the system. It holds 99.86% of all the mass in the solar system.",
        facts: [
            ["Diameter", "1,392,700 km"],
            ["Surface temperature", "about 5,500 °C"],
            ["Age", "4.6 billion years"],
            ["Rotation", "about 25 Earth days"]
        ],
        fun: "Light from the Sun takes about 8 minutes and 20 seconds to reach Earth."
    },
    Mercury: {
        type: "Terrestrial planet",
        desc: "The smallest planet and the closest to the Sun. Its surface is covered in craters, much like the Moon.",
        facts: [
            ["Diameter", "4,879 km"],
            ["Distance from Sun", "0.39 AU (57.9 million km)"],
            ["Year length", "88 Earth days"],
            ["Rotation period", "59 Earth days"],
            ["Moons", "0"],
            ["Average temperature", "167 °C"]
        ],
        fun: "One day on Mercury, from sunrise to sunrise, lasts about 176 Earth days. That is longer than its year."
    },
    Venus: {
        type: "Terrestrial planet",
        desc: "Wrapped in thick clouds of carbon dioxide and sulfuric acid, Venus has the hottest surface of any planet.",
        facts: [
            ["Diameter", "12,104 km"],
            ["Distance from Sun", "0.72 AU (108.2 million km)"],
            ["Year length", "225 Earth days"],
            ["Rotation period", "243 Earth days"],
            ["Moons", "0"],
            ["Average temperature", "464 °C"]
        ],
        fun: "Venus spins backwards compared with most planets, so the Sun rises in the west."
    },
    Earth: {
        type: "Terrestrial planet",
        desc: "The only world known to host life. About 71% of its surface is covered by liquid water.",
        facts: [
            ["Diameter", "12,742 km"],
            ["Distance from Sun", "1 AU (149.6 million km)"],
            ["Year length", "365.25 days"],
            ["Day length", "24 hours"],
            ["Moons", "1"],
            ["Average temperature", "15 °C"]
        ],
        fun: "Earth is the densest planet in the solar system."
    },
    Mars: {
        type: "Terrestrial planet",
        desc: "A cold desert world. Its red colour comes from iron oxide dust.",
        facts: [
            ["Diameter", "6,779 km"],
            ["Distance from Sun", "1.52 AU (227.9 million km)"],
            ["Year length", "687 Earth days"],
            ["Day length", "24 h 37 min"],
            ["Moons", "2 (Phobos, Deimos)"],
            ["Average temperature", "-63 °C"]
        ],
        fun: "Olympus Mons on Mars is the tallest volcano in the solar system, about three times the height of Everest."
    },
    Jupiter: {
        type: "Gas giant",
        desc: "The largest planet in the solar system, made mostly of hydrogen and helium.",
        facts: [
            ["Diameter", "139,820 km"],
            ["Distance from Sun", "5.2 AU (778.5 million km)"],
            ["Year length", "11.86 Earth years"],
            ["Day length", "about 10 hours"],
            ["Moons", "more than 90"],
            ["Cloud-top temperature", "-110 °C"]
        ],
        fun: "The Great Red Spot is a storm that has been observed for more than 150 years."
    },
    Saturn: {
        type: "Gas giant",
        desc: "Best known for its bright ring system, made of ice and rock particles. Like Jupiter, it is mostly hydrogen and helium.",
        facts: [
            ["Diameter", "116,460 km"],
            ["Distance from Sun", "9.58 AU (1.43 billion km)"],
            ["Year length", "29.4 Earth years"],
            ["Day length", "about 10.7 hours"],
            ["Moons", "more than 270"],
            ["Cloud-top temperature", "-140 °C"]
        ],
        fun: "Saturn is less dense than water, so it would float in a bathtub big enough to hold it."
    },
    Uranus: {
        type: "Ice giant",
        desc: "A pale blue planet whose atmosphere contains methane, which absorbs red light.",
        facts: [
            ["Diameter", "50,724 km"],
            ["Distance from Sun", "19.2 AU (2.87 billion km)"],
            ["Year length", "84 Earth years"],
            ["Day length", "about 17 hours"],
            ["Moons", "28 or more"],
            ["Cloud-top temperature", "-195 °C"]
        ],
        fun: "Uranus is tilted by about 98 degrees, so it effectively orbits the Sun on its side."
    },
    Neptune: {
        type: "Ice giant",
        desc: "The most distant planet. It is a deep blue world with the fastest winds in the solar system.",
        facts: [
            ["Diameter", "49,244 km"],
            ["Distance from Sun", "30.1 AU (4.5 billion km)"],
            ["Year length", "165 Earth years"],
            ["Day length", "about 16 hours"],
            ["Moons", "16"],
            ["Cloud-top temperature", "-200 °C"]
        ],
        fun: "Neptune's winds can reach about 2,000 km/h. Since its discovery in 1846 it has completed just one orbit."
    }
};
