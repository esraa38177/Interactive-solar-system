
const { scene, camera, renderer, controls } = createScene();

const solarSystem = createSolarSystem(scene);

handleResize(camera, renderer);

function animate() {
    requestAnimationFrame(animate);

    controls.update();
    renderer.render(scene, camera);
}

animate();
