const { scene, camera, renderer, controls, effects } = createScene();

const solarSystem = createSolarSystem(scene);

// Glow effect and extra objects (comet, space station)
const composer = setupPostProcessing(renderer, scene, camera);
const extras = createExtras(solarSystem, scene);
const missions = createMissions(solarSystem, scene);
const satellites = createSatellites(solarSystem, scene);
const zodiac = createZodiac(scene);
const dreamy = setupDreamy();

// Click-to-select, hover feedback, camera zoom and info panel
const interaction = setupInteraction(camera, renderer, controls, solarSystem);

// Speed slider, pause button, zoom buttons
const ui = setupUI(interaction, solarSystem);

// Sound and entry screen (the camera starts far away and flies in on Enter)
const audio = setupAudio();
setupIntro(interaction, camera, audio);
setupFeatures(interaction, solarSystem, renderer, scene, camera);
setupExplorer(interaction, solarSystem);

// Create a clock to calculate animation time
const clock = new THREE.Clock();

handleResize(camera, renderer);

// Animation loop
function animate() {

    // Request the next frame
    requestAnimationFrame(animate);

    // Calculate time between frames
    const deltaTime = clock.getDelta();

    // Prevent large jumps when the browser freezes, then apply the speed control
    const simDelta = Math.min(deltaTime, 0.05) * ui.getTimeScale() * timeDirection;

    // Update planet rotation and revolution
    updateSolarSystem(solarSystem, simDelta);
    extras.update(simDelta);
    missions.update(simDelta);
    satellites.update(simDelta);
    zodiac.update(camera);

    // Move the camera toward the selected planet (uses real time, so it still works when paused)
    interaction.update(deltaTime);

    // Shooting stars
    effects.update(deltaTime);

    // Update camera controls
    controls.update();

    // Render the scene
    if (composer && glowEnabled) composer.render(); else renderer.render(scene, camera);
}

// Start animation
animate();

