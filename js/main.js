const { scene, camera, renderer, controls } = createScene();

const solarSystem = createSolarSystem(scene);

handleResize(camera, renderer);

// Part 3: UI and interaction
const ui = createUI();
const interaction = createInteraction({ scene, camera, renderer, controls, solarSystem, ui });

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);

    // Clamp dt so the scene doesn't jump after switching browser tabs
    const dt = Math.min(clock.getDelta(), 0.1);

    interaction.update(dt);
    controls.update();
    renderer.render(scene, camera);
}

animate();
