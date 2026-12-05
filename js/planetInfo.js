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
    }
};
