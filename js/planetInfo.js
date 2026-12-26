// Information shown in the side panel when a body is clicked.
// Keys must match the mesh names used in planets.js ("Sun", "Earth", ...).
const PLANET_INFO = {
    Sun: {
        type: "Star",
        description:
            "The Sun is a G-type main-sequence star, often called a yellow dwarf, at the center of the Solar System. " +
            "It holds about 99.86% of the system's total mass, so its gravity keeps every planet in orbit. " +
            "In its core, hydrogen fuses into helium and releases the energy that reaches us as sunlight and heat. " +
            "It is roughly halfway through a lifetime of about 10 billion years.",
        stats: [
            ["Diameter", "1,392,700 km"],
            ["Surface temperature", "~5,500 °C"],
            ["Core temperature", "~15 million °C"],
            ["Age", "~4.6 billion years"]
        ],
        fact: "Sunlight takes about 8 minutes and 20 seconds to reach Earth."
    },

    Earth: {
        type: "Terrestrial planet",
        description:
            "Earth is the third planet from the Sun and the only place known to host life. " +
            "Liquid water covers about 71% of its surface, and an atmosphere of nitrogen and oxygen " +
            "protects it from harmful radiation and keeps temperatures mild. " +
            "Its magnetic field deflects the solar wind, its tilted axis creates the seasons, " +
            "and the Moon is the main cause of the ocean tides.",
        stats: [
            ["Diameter", "12,742 km"],
            ["Distance from Sun", "149.6 million km (1 AU)"],
            ["Day length", "24 hours"],
            ["Year length", "365.25 days"],
            ["Moons", "1"]
        ],
        fact: "Earth is the densest planet in the Solar System."
    },

    Mars: {
        type: "Terrestrial planet",
        description:
            "Mars is the fourth planet from the Sun, a cold desert world nicknamed the Red Planet " +
            "because iron oxide (rust) covers its surface. " +
            "Its thin atmosphere is mostly carbon dioxide, and dried-up river valleys and lake beds " +
            "show that liquid water once flowed there. " +
            "It is also home to Valles Marineris, a canyon system more than 4,000 km long, " +
            "and rovers and orbiters study it today.",
        stats: [
            ["Diameter", "6,779 km"],
            ["Distance from Sun", "227.9 million km (1.52 AU)"],
            ["Day length", "24 h 37 min"],
            ["Year length", "687 Earth days"],
            ["Moons", "2 (Phobos and Deimos)"]
        ],
        fact: "Olympus Mons on Mars, about 22 km high, is the tallest known volcano in the Solar System."
    },

    Jupiter: {
        type: "Gas giant",
        description:
            "Jupiter is the fifth planet from the Sun and the largest in the Solar System. " +
            "It is a gas giant made mostly of hydrogen and helium, with no solid surface to stand on. " +
            "Its colorful bands are clouds stretched by fast winds, and the Great Red Spot is a storm bigger than Earth. " +
            "Its strong gravity and magnetic field shape a large family of moons, " +
            "including the four big Galilean moons: Io, Europa, Ganymede and Callisto.",
        stats: [
            ["Diameter", "139,820 km"],
            ["Distance from Sun", "778.5 million km (5.2 AU)"],
            ["Day length", "~9 h 56 min"],
            ["Year length", "~11.9 Earth years"],
            ["Moons", "90+"]
        ],
        fact: "Jupiter has more than twice the mass of all the other planets combined."
    },

    Mercury: {
        type: "Terrestrial planet",
        description: "Mercury is the smallest planet and the closest to the Sun. It has almost no atmosphere, so its surface is covered with craters and swings between extreme heat and cold.",
        stats: [["Diameter", "4,879 km"], ["Distance from Sun", "57.9 million km (0.39 AU)"], ["Day length", "~59 Earth days"], ["Year length", "88 Earth days"], ["Moons", "0"]],
        fact: "Mercury goes around the Sun in just 88 days, faster than any other planet."
    },

    Venus: {
        type: "Terrestrial planet",
        description: "Venus is similar in size to Earth, but thick carbon dioxide clouds trap heat in a runaway greenhouse effect. It spins backwards compared with most planets.",
        stats: [["Diameter", "12,104 km"], ["Distance from Sun", "108.2 million km (0.72 AU)"], ["Day length", "~243 Earth days"], ["Year length", "225 Earth days"], ["Moons", "0"]],
        fact: "Venus is the hottest planet (about 464 °C), even hotter than Mercury."
    },

    Saturn: {
        type: "Gas giant",
        description: "Saturn is the second-largest planet, made mostly of hydrogen and helium. Its bright rings are billions of pieces of ice and rock, from dust grains to house-sized chunks.",
        stats: [["Diameter", "116,460 km"], ["Distance from Sun", "1.43 billion km (9.6 AU)"], ["Day length", "~10 h 33 min"], ["Year length", "~29.4 Earth years"], ["Moons", "270+"]],
        fact: "Saturn is the least dense planet: it would float in a big enough bathtub."
    },

    Uranus: {
        type: "Ice giant",
        description: "Uranus is a pale blue-green ice giant. Methane in its atmosphere absorbs red light, giving it its color. Its axis is tilted about 98°, so it rolls around the Sun on its side.",
        stats: [["Diameter", "50,724 km"], ["Distance from Sun", "2.87 billion km (19.2 AU)"], ["Day length", "~17 h 14 min"], ["Year length", "~84 Earth years"], ["Moons", "28"]],
        fact: "Because of its tilt, each pole of Uranus gets about 42 years of sunlight, then 42 years of darkness."
    },

    Neptune: {
        type: "Ice giant",
        description: "Neptune is the farthest planet from the Sun: dark, cold and extremely windy. Its deep blue color comes from methane in its atmosphere.",
        stats: [["Diameter", "49,244 km"], ["Distance from Sun", "4.5 billion km (30 AU)"], ["Day length", "~16 h"], ["Year length", "~165 Earth years"], ["Moons", "16"]],
        fact: "Neptune has the fastest winds in the Solar System, over 2,000 km/h."
    }
};

// Surface gravity compared with Earth (used by the weight calculator)
const PLANET_GRAVITY = {
    Sun: 27.9, Mercury: 0.38, Venus: 0.91, Earth: 1, Mars: 0.38,
    Jupiter: 2.53, Saturn: 1.07, Uranus: 0.89, Neptune: 1.14
};

PLANET_INFO.Pluto = {
    type: "Dwarf planet",
    description: "Pluto was called the ninth planet until 2006, when it was reclassified as a dwarf planet. It is a small, icy world in the Kuiper Belt, far beyond Neptune.",
    stats: [["Diameter", "2,377 km"], ["Distance from Sun", "5.9 billion km (39.5 AU)"], ["Day length", "~6.4 Earth days"], ["Year length", "~248 Earth years"], ["Moons", "5 (Charon is the largest)"]],
    fact: "A heart-shaped plain of frozen nitrogen, Tombaugh Regio, covers part of Pluto's surface."
};
PLANET_GRAVITY.Pluto = 0.06;

// Numbers used by the comparison bars (diameter in km, distance in AU, gravity vs Earth)
const PLANET_STATS = {
    Sun:     { diameter: 1392700, distance: 0,    gravity: 27.9 },
    Mercury: { diameter: 4879,    distance: 0.39, gravity: 0.38 },
    Venus:   { diameter: 12104,   distance: 0.72, gravity: 0.91 },
    Earth:   { diameter: 12742,   distance: 1,    gravity: 1 },
    Mars:    { diameter: 6779,    distance: 1.52, gravity: 0.38 },
    Jupiter: { diameter: 139820,  distance: 5.2,  gravity: 2.53 },
    Saturn:  { diameter: 116460,  distance: 9.58, gravity: 1.07 },
    Uranus:  { diameter: 50724,   distance: 19.2, gravity: 0.89 },
    Neptune: { diameter: 49244,   distance: 30.05, gravity: 1.14 },
    Pluto:   { diameter: 2377,    distance: 39.5, gravity: 0.06 }
};

PLANET_INFO.Ceres = {
    type: "Dwarf planet (asteroid belt)",
    description: "Ceres is the largest object in the asteroid belt between Mars and Jupiter and the only dwarf planet in the inner Solar System. NASA's Dawn spacecraft orbited it from 2015.",
    stats: [["Diameter", "940 km"], ["Distance from Sun", "413 million km (2.77 AU)"], ["Day length", "~9 h"], ["Year length", "~4.6 Earth years"], ["Moons", "0"]],
    fact: "Ceres holds roughly a third of the entire asteroid belt's mass."
};
PLANET_GRAVITY.Ceres = 0.029;
PLANET_STATS.Ceres = { diameter: 940, distance: 2.77, gravity: 0.029 };
