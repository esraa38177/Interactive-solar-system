Interactive Solar System (Three.js)

An interactive 3D model of the Solar System that runs in the browser, built with Three.js for the CSCI452 Computer Graphics course (Phase 1).

The scene shows a glowing Sun and orbiting planets with procedurally generated textures, lighting and shadows, a starfield background, and an interactive interface: click a planet to zoom to it and read facts about it.

Phase 1 Status
Area	Status
3D scene, camera, renderer, resize handling	Done
Sun with surface texture and glow	Done
Planets in the scene: Earth, Mars, Jupiter	Done
Procedural (canvas-generated) planet textures	Done
Lighting (ambient, point light at the Sun, directional fill) and soft shadows	Done
Starfield background	Done
Orbit, zoom and pan with the mouse (OrbitControls)	Done
Planet picking (raycasting), hover label and highlight halo	Done
Camera focus on the selected planet and information panel	Done
Control bar: zoom slider, orbit speed, pause/resume, reset view	Done
Mercury, Venus, Saturn (with rings), Uranus, Neptune	Planned for Phase 2

The information panel text (js/planetInfo.js) and the orbit/spin speeds (js/interaction.js) are already prepared for all eight planets. Only the 3D models for the planets marked "Planned" are still to be added.

Features
3D scene: perspective camera, WebGL renderer with antialiasing, resizes with the browser window.
Sun: SphereGeometry with a procedural texture, MeshBasicMaterial so it appears self-lit, plus two additive glow sprites.
Planets: SphereGeometry with MeshStandardMaterial and a procedural canvas texture (continents and oceans for Earth, a rusty surface for Mars, cloud bands for Jupiter). Planets are tilted and spin on their axes.
Orbit animation: each planet moves around the Sun on an elliptical path at its own speed. Speeds are visual only and not to scale.
Lighting and shadows: ambient light, a point light at the Sun that casts soft shadows (PCFSoftShadowMap, 2048 x 2048 shadow map), and a directional fill light.
Starfield: two layers of randomly placed, slightly tinted stars (6000 small and 300 bright).
Camera controls: rotate, pan and zoom with damping (zoom limited to a minimum and maximum distance).
Interaction:
Hover over a body to see its name and a soft halo.
Click a body to select it. The camera follows it and zooms in, and an information panel opens with type, description, key facts and a fun fact.
Click empty space, press Esc, or use the close button to deselect.
Dragging the camera is not mistaken for a click.
Control bar: zoom slider, orbit speed slider (0x to 5x), Pause/Resume button, Reset view button.
Keyboard: Space pauses or resumes the animation, Esc closes the information panel.
Project Structure
Interactive-solar-system/
├── index.html          Page layout, info panel markup, script loading order
├── css/
│   └── style.css       Styling for the page, info panel, control bar and hover label
├── js/
│   ├── scene.js        Scene, camera, renderer, lights, OrbitControls, starfield, resize handler
│   ├── textures.js     Procedural noise functions and canvas textures (Earth, Mars, Jupiter, Sun, glow)
│   ├── planets.js      Planet data table, Sun and planet creation, optional orbit lines
│   ├── planetInfo.js   Text and facts shown in the information panel (Sun + 8 planets)
│   ├── ui.js           Builds the control bar, hover label, and fills the information panel
│   ├── interaction.js  Raycasting, selection, camera focus, orbit and spin animation, UI callbacks
│   └── main.js         Entry point: creates everything and runs the animation loop
└── README.md
What each file does
File	Purpose
index.html	Loads Three.js and OrbitControls from a CDN, then the project scripts. The script order matters (see below).
css/style.css	Layout and look of the page, information panel, control bar and hover label.
js/scene.js	createScene() sets up the scene, camera, renderer, shadows, lights and controls. createStarfield() and handleResize() are helpers.
js/textures.js	Generates planet surfaces on an HTML canvas using value noise and fractal noise, then wraps them as THREE.CanvasTexture.
js/planets.js	PLANET_DATA lists each planet (name, size, orbit multiplier, starting angle, colour). createSolarSystem() builds the Sun and planets inside one THREE.Group.
js/planetInfo.js	BODY_INFO holds the information shown for each body. Keys must match the mesh names.
js/ui.js	createUI() builds the control bar and tooltip and returns an object with showInfo, hideInfo, showTooltip and more.
js/interaction.js	createInteraction() handles mouse picking, selection, smooth camera movement and the per-frame orbit/spin update.
js/main.js	Calls the creation functions in order and starts requestAnimationFrame.
Technologies and Libraries
Technology	Use
HTML5	Page structure
CSS3	Interface styling
JavaScript (ES6)	Application logic
Three.js r117 (three@0.117.1)	3D rendering with WebGL
OrbitControls (from the Three.js r117 examples)	Mouse camera control
HTML Canvas API	Procedural texture generation

Three.js and OrbitControls are loaded from the jsDelivr CDN, so an internet connection is required:

html
<script src="https://cdn.jsdelivr.net/npm/three@0.117.1/build/three.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/three@0.117.1/examples/js/controls/OrbitControls.js"></script>

No build step, package manager or installation is needed.

How to Run
Requirements
A modern browser with WebGL support (Chrome, Edge, Firefox, Safari)
An internet connection (for the CDN libraries)
One of the following to serve the files locally: Visual Studio Code with the Live Server extension, or Python 3
Steps
Get the code
bash
git clone https://github.com/esraa38177/Interactive-solar-system.git
cd Interactive-solar-system

Or download the ZIP from GitHub and extract it.

Start a local server using either option:

Option A: VS Code Live Server

Open the project folder in VS Code.
Install the Live Server extension.
Right-click index.html and choose Open with Live Server.

Option B: Python

bash
python3 -m http.server 8000

Then open http://localhost:8000 in your browser.

The Solar System loads and starts moving immediately.

Opening index.html directly by double-clicking usually works too, but a local server is recommended, especially if you enable image textures.

How to Use
Action	What it does
Left-drag	Rotate the camera
Right-drag	Pan the camera
Mouse wheel	Zoom in and out
Hover over a body	Shows its name and a highlight
Click a body	Selects it, zooms to it and opens the information panel
Click empty space or Esc	Deselects and closes the panel
Zoom slider	Zooms the camera
Orbit speed slider	Changes animation speed (0x to 5x)
Pause / Space	Pauses or resumes the animation
Reset view	Returns the camera to the default overview
Customisation
Add or change planets: edit the PLANET_DATA array in js/planets.js (size, orbit multiplier, starting angle). Add matching entries in js/textures.js (createProceduralTexture), and make sure a matching entry exists in BODY_INFO (js/planetInfo.js) and in the speed tables in js/interaction.js.
Show orbit lines: set SHOW_ORBIT_LINES = true in js/planets.js.
Use image textures instead of procedural ones: set USE_IMAGE_TEXTURES = true in js/planets.js and place the images in assets/textures/ (for example earth.jpg). If an image is missing, the procedural texture is used as a fallback.
Script loading order

The scripts in index.html depend on each other and must stay in this order:

scene.js, textures.js, planets.js, planetInfo.js, ui.js, interaction.js, main.js

Screenshots

Overview of the solar system

Overview: the Sun with Earth, Mars and Jupiter, the starfield, and the control bar.

Sun selected with the information panel

The Sun selected: camera focus, highlight halo and information panel.

Earth selected with the information panel

Earth selected: procedural continents, oceans and clouds.

Known Limitations (Phase 1)
Only Earth, Mars and Jupiter are modelled so far; the remaining five planets and Saturn's rings are planned.
Orbit sizes, planet sizes and speeds are not to scale, to keep everything visible on screen.
Requires an internet connection for the CDN libraries.
Planned for Phase 2
Add Mercury, Venus, Saturn (with rings), Uranus and Neptune.
Add orbit lines and image textures as an option.
Final polish, testing and the final report.
Team

Developed as part of CSCI452 Computer Graphics by:

Esraa Ahmed (221000462)
Sara Mohamed (221001386)
Ziad Mohamed (221001016)