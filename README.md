Interactive Solar System (Three.js)

An interactive 3D teaching website about the Solar System that runs in the browser. It is built with Three.js for the CSCI452 Computer Graphics course (Phases 1 and 2).

Explore the Sun, the eight planets and two dwarf planets, click any world to fly to it and read its facts, watch moons, a comet, spacecraft and satellites, follow a guided tour, and test yourself with a quiz.


Table of Contents
Screenshots
Features
Dependencies
Setup and Run
Controls and Interaction
Project Structure and File Descriptions
Configuration
Troubleshooting
Known Limitations
Project Phases
Credits
Screenshots

Add your screenshots to a screenshots/ folder (use the 📷 Photo button in the app) and keep these links up to date:

	
Overview	Earth selected
Overview: Sun, planets, orbits, asteroid belt and the zodiac ring	Earth selected: info panel, atmosphere and clouds
Saturn	Menu and quiz
Saturn with rings and Titan	Control menu and quiz
Features

3D environment

Sun with a surface texture, a point light and a bloom glow.
Mercury, Venus, Earth, Mars, Jupiter, Saturn (with rings), Uranus and Neptune, plus the dwarf planets Pluto and Ceres. Planets spin, are tilted and orbit the Sun at their own speeds.
Moons: the Moon, Phobos, Deimos, Io, Europa, Ganymede, Callisto, Titan and Triton.
Asteroid belt between Mars and Jupiter: about 3,000 dust particles and about 1,000 3D rocks.
Atmosphere glow (custom shader) on Venus, Earth, Mars, Saturn, Uranus and Neptune; moving clouds on Earth.
Comet with a tail, space station, Voyager 1, Parker Solar Probe, and satellites around Earth (Hubble, a GPS-style group and a satellite train).
Zodiac ring: the 12 constellations as twinkling star figures. Click a name for dates, main stars and a fact.
Star field, shooting stars and a dark space background.

Learning tools

Click a body: smooth camera fly-to and an information panel with description, facts, comparison bars (size, distance, gravity) and a weight calculator.
Guided tour, planet menu bar and keyboard shortcuts.
12-question quiz with explanations.
Explorer rank that grows as you visit more worlds.

Experience

Entry screen with an aurora background, ambient space sound (generated in the browser, with volume and mute), stardust cursor trail, photo and fullscreen buttons.
Time controls: speed slider (0x to 5x), pause, reverse and optional planet trails.
Dependencies

No installation, package manager or build step is needed. Everything is loaded from the jsDelivr CDN in index.html, so an internet connection is required.

Dependency	Version	Used for
Three.js	r117 (three@0.117.1)	3D rendering with WebGL
OrbitControls	r117 examples	Camera rotate, pan and zoom
CopyShader, LuminosityHighPassShader	r117 examples	Support for the bloom effect
EffectComposer, RenderPass, ShaderPass, UnrealBloomPass	r117 examples	Glow (bloom) post-processing

Other technologies: HTML5, CSS3, JavaScript (ES6), HTML Canvas API (generated textures and cursor trail) and the Web Audio API (sound).

To run the project you need:

A modern browser with WebGL: Chrome, Edge, Firefox or Safari.
One way to serve the files locally: Visual Studio Code with the Live Server extension (recommended) or Python 3.
Optional: Git, to clone the repository.
Setup and Run
Get the code.
bash
git clone https://github.com/esraa38177/Interactive-solar-system.git
cd Interactive-solar-system

Or download the ZIP from GitHub and extract it.

Start a local server (choose one).
Option A: VS Code Live Server. Open the project folder in VS Code, install the Live Server extension, right-click index.html and choose Open with Live Server.
Option B: Python. In the project folder run:
bash
python3 -m http.server 8000

Then open http://localhost:8000 in your browser.

Open the page and click Enter (or press Enter). The sound starts and the camera flies in.

Opening index.html by double-clicking can work, but a local server is recommended because browsers block texture images loaded from file:// pages.

Controls and Interaction

Mouse

Action	Result
Left-drag	Rotate the camera
Right-drag	Pan the camera
Mouse wheel	Zoom in and out
Hover over a body	Shows its name and a highlight
Click a body	Selects it, flies to it and opens the info panel
Click empty space	Deselects

Keyboard

Key	Result
Enter	Enter the experience (entry screen)
0	Go to the Sun
1 to 9	Go to Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune, Pluto
Space	Pause or resume the animation
+ / -	Zoom in / out
Esc	Close the info panel and return to the overview; also stops the tour
H	Show or hide the menu
M	Mute or unmute the sound

On-screen menu (open or close it with the ☰ Menu button)

Control	Result
Orbit speed slider	Animation speed from 0x to 5x
Pause / Play	Pause or resume
− / +	Zoom out / in
Reset view	Return to the overview
Orbits	Show or hide the orbit lines
Quiz	Start the 12-question quiz
Sound and volume slider	Mute or unmute and set the volume
🚀 Tour	Guided tour of every body (click the scene or press Esc to stop)
📷 Photo	Save the current view as a PNG
⛶ Full	Toggle fullscreen
⏪ Reverse	Run time backwards
Trails	Show fading trails behind the planets
✨ Glow	Turn the bloom effect on or off
♈ Zodiac	Show or hide the zodiac constellations
✦ Sparkle	Turn the cursor stardust trail on or off
Planet bar (bottom)	Jump to any body
Weight box (in the info panel)	Enter your weight to see it on that world
Project Structure and File Descriptions
Interactive-solar-system/
├── index.html            Page layout, panels, entry screen, library and script loading order
├── css/
│   └── style.css         All styling: panels, menu, info panel, quiz, entry screen, zodiac, effects
├── js/
│   ├── scene.js          Scene, camera, renderer, shadows, lights, OrbitControls, star field, shooting stars, resize
│   ├── textures.js       Procedural noise and canvas textures (planets, Sun, Earth clouds, glow)
│   ├── planets.js        PLANET_DATA, Sun, planets, Saturn's rings, moons, asteroid belt, atmosphere shader, orbit update
│   ├── planetInfo.js     Facts shown in the info panel, gravity and comparison data
│   ├── interaction.js    Raycasting, selection, hover, camera fly-to, info panel, Esc handling
│   ├── ui.js             Menu panel: speed, pause, zoom, reset, orbits, menu toggle, planet bar
│   ├── quiz.js           The 12 quiz questions and the quiz window
│   ├── audio.js          Ambient sound (Web Audio API), mute and volume
│   ├── intro.js          Entry screen and the camera fly-in
│   ├── features.js       Guided tour, weight calculator, photo, fullscreen, reverse, trails, glow, zodiac and sparkle toggles
│   ├── postfx.js         Bloom (glow) post-processing
│   ├── extras.js         Comet and space station
│   ├── missions.js       Voyager 1, Parker Solar Probe and planet trails
│   ├── satellites.js     Hubble, GPS-style group and satellite train around Earth
│   ├── zodiac.js         The 12 zodiac constellations, labels and info cards
│   ├── dreamy.js         Stardust cursor trail
│   ├── explorer.js       Explorer rank, comparison bars and number-key shortcuts
│   └── main.js           Entry point: creates everything and runs the animation loop
├── assets/
│   └── textures/         Image textures (Earth, Mars, Jupiter) and a credits file
└── README.md             This file

Script loading order. The scripts are plain files without modules and depend on each other, so index.html must load them in this order:

scene.js, textures.js, planets.js, planetInfo.js, interaction.js, ui.js, quiz.js, audio.js, intro.js, features.js, postfx.js, extras.js, missions.js, satellites.js, zodiac.js, dreamy.js, explorer.js, main.js

Configuration

No environment variables or accounts are needed. Optional settings:

Image textures: USE_IMAGE_TEXTURES at the top of js/planets.js (currently true). Textures are looked up in assets/textures/ using the file name of each entry in PLANET_DATA. If an image is missing, the generated texture is used instead. Included: 2k_earth_daymap.jpg, 2k_mars.jpg, 2k_jupiter.jpg. To add more, download the free 2K maps from https://www.solarsystemscope.com/textures/ and save them as 2k_mercury.jpg, 2k_venus_surface.jpg, 2k_saturn.jpg, 2k_uranus.jpg, 2k_neptune.jpg, 2k_pluto.jpg or 2k_ceres_fictional.jpg.
Orbit lines: SHOW_ORBIT_LINES in js/planets.js.
Add or change a body: edit PLANET_DATA in js/planets.js (size, orbit multiplier, starting angle, speeds). Add a matching entry in PLANET_INFO, PLANET_GRAVITY and PLANET_STATS in js/planetInfo.js and, if you want a generated texture, a case in createProceduralTexture in js/textures.js.
Moons: MOON_DATA in js/planets.js.
Layout and distances: RING_RADIUS_X and RING_RADIUS_Z in js/planets.js.
Troubleshooting
Blank or black page: check your internet connection (the libraries come from a CDN) and open the browser console for errors.
Planets have no image textures: run the project through a local server (see Setup) instead of opening the file directly.
No sound: sound starts only after you press Enter on the entry screen; check the Sound button and your device volume.
Slow or choppy on an older computer: turn off ✨ Glow, Trails and Zodiac.
Menu covers the scene: use the ☰ Menu button or press H.
Known Limitations
Sizes, distances and speeds are stylized, not to real scale, so every body stays visible.
Only Earth, Mars and Jupiter use photographic textures; the other bodies use generated textures unless you add images.
Moons, spacecraft and satellites are visual only and cannot be selected.
Zodiac star positions are simplified for clear figures.
An internet connection is required for the libraries.