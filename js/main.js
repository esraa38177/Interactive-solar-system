
const { scene, camera, renderer, controls } = createScene();

const solarSystem = createSolarSystem(scene);

// Click-to-select, hover feedback, camera zoom and info panel
const interaction = setupInteraction(camera, renderer, controls, solarSystem);

// Speed slider, pause button, zoom buttons
const ui = setupUI(interaction);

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
    const simDelta = Math.min(deltaTime, 0.05) * ui.getTimeScale();

    // Update planet rotation and revolution
    updateSolarSystem(solarSystem, simDelta);

    // Move the camera toward the selected planet (uses real time, so it still works when paused)
    interaction.update(deltaTime);

    // Update camera controls
    controls.update();

    // Render the scene
    renderer.render(scene, camera);
}

// Start animation
animate();
