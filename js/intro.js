// Entry screen: shows the title over the slowly moving scene.
// On "Enter" the sound starts and the camera flies in to the main view.
function setupIntro(interaction, camera, audio) {

    const intro = document.getElementById("intro");

    // Start far away; interaction.goHome() flies back to the normal view
    camera.position.set(0, 100, 64);

    function enter() {
        audio.start();
        interaction.goHome();
        intro.classList.add("leaving");
        setTimeout(() => { intro.style.display = "none"; }, 900);
    }

    document.getElementById("intro-enter").addEventListener("click", enter);
    window.addEventListener("keydown", e => {
        if (e.key === "Enter" && intro.style.display !== "none") enter();
    });
}
