
const { scene, camera, renderer, controls } = createScene();

const solarSystem = createSolarSystem(scene);

// Create a clock to calculate animation time
const clock = new THREE.Clock();

handleResize(camera, renderer);

// Animation loop
function animate() {

    // Request the next frame
    requestAnimationFrame(animate);

    // Calculate time between frames
    const deltaTime = clock.getDelta();

    // Update planet rotation and revolution
    updateSolarSystem(solarSystem, deltaTime);

    // Update camera controls
    controls.update();

    // Render the scene
    renderer.render(scene, camera);
}

// Start animation
animate();
