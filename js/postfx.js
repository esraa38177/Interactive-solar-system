// Post-processing: a "bloom" pass makes the Sun and bright stars glow like a real photo.
// Returns null (and the scene renders normally) if the extra libraries failed to load.
function setupPostProcessing(renderer, scene, camera) {
    if (!THREE.EffectComposer || !THREE.UnrealBloomPass || !THREE.RenderPass) return null;

    const composer = new THREE.EffectComposer(renderer);
    composer.addPass(new THREE.RenderPass(scene, camera));

    // strength, radius, threshold: only very bright pixels (the Sun) bloom
    composer.addPass(new THREE.UnrealBloomPass(
        new THREE.Vector2(window.innerWidth, window.innerHeight), 0.55, 0.4, 0.92
    ));

    window.addEventListener("resize", () => composer.setSize(window.innerWidth, window.innerHeight));
    return composer;
}
