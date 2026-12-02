# Interactive-solar-system
Interactive Solar System (Three.js)
An interactive 3D visualization of our Solar System, developed using Three.js. The project recreates the Sun and all eight planets in a space environment, featuring procedural planetary textures, realistic lighting, shadows, Saturn's rings, and a starfield background.

The project is designed to demonstrate fundamental 3D computer graphics concepts, including 3D modeling, geometry, materials, lighting, camera control, texture generation, and animation.

Project Objectives:

-Build a visually appealing 3D representation of the Solar System.

-Create the Sun and all eight planets using Three.js geometries.

-Apply different materials and textures to simulate planetary surfaces.

-Implement lighting and shadows to improve visual realism.

-Create a space environment with a starfield background.

-Allow users to explore the scene through interactive camera controls.

-Prepare the system for additional interaction features, including planet selection, camera zoom, and information panels.


Project Structure:

Interactive-Solar-System/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── scene.js
│   ├── textures.js
│   ├── planets.js
│   ├── planetInfo.js
│   └── main.js
│
└── README.md


Technologies and Libraries:

HTML5: Structures the application.

CSS3: Styles the application and its interface.

JavaScript: Implements the 3D environment and application logic.

Three.js (r117.1): JavaScript 3D graphics library used to create and render the Solar System.

OrbitControls: Provides interactive camera rotation, panning, and zooming.

HTML Canvas API: Generates procedural surface textures for celestial bodies.

Three.js and OrbitControls are loaded through CDN links, so an internet connection is required when running the project.


Implemented Features:

1. 3D Scene Initialization

Creation of a Three.js scene.

Perspective camera setup.

WebGL renderer initialization.

Responsive rendering when the browser window is resized.

Enabled shadow mapping.

2. Solar System Modeling

A central Sun created using SphereGeometry.

Eight planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune.

Individual planet sizes, colors, and positions.

Organized celestial objects using THREE.Group.

3. Planetary Textures and Materials

Procedural textures generated using the Canvas API.

Different surface patterns for rocky planets and gas giants.

Simulated continents, oceans, clouds, and polar ice on Earth.

Crater details on Mercury.

Cloud bands and atmospheric patterns on gas giants.

Textured Sun with a glowing corona effect.

MeshStandardMaterial, MeshBasicMaterial, and MeshPhongMaterial for different visual effects.

4. Saturn's Rings

Saturn's rings created using TorusGeometry.

Multiple ring bands with different colors and thicknesses.

Ring rotation and positioning around Saturn.

5. Space Environment

Dark space background.

Procedurally generated starfield.

Multiple star layers with different sizes and brightness levels.

6. Lighting and Shadows

Ambient lighting for general illumination.

Point light positioned at the Sun.

Directional fill light to improve visibility.

Shadow mapping enabled for supported objects.

7. Camera Controls

OrbitControls integration.

Camera rotation around the Solar System.

Zoom in and zoom out.

Camera panning.

Smooth camera movement using damping.


Planned Features:

The following features are intended for the interaction module:

Raycasting to detect clicked celestial objects.

Selecting individual planets and the Sun.

Smooth camera zoom toward the selected object.

Displaying an information panel with planetary facts.

Returning to the full Solar System view.



How to Run the Project:

Requirements

A modern web browser with WebGL support.

Visual Studio Code (recommended).

Live Server extension for Visual Studio Code.

Internet connection to load Three.js and OrbitControls from the CDN.


