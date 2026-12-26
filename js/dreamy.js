// Dreamy touches: a soft stardust trail that follows the cursor.
// Returns {setSparkles(on)}.
function setupDreamy() {
    const canvas = document.createElement("canvas");
    canvas.id = "sparkles";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");

    const particles = [];
    const colors = ["255,210,122", "159,218,218", "255,179,217", "185,168,255"];
    let enabled = true;

    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    resize();
    window.addEventListener("resize", resize);

    window.addEventListener("pointermove", e => {
        if (!enabled) return;
        for (let i = 0; i < 2; i++) {
            particles.push({
                x: e.clientX, y: e.clientY,
                vx: (Math.random() - 0.5) * 1.2, vy: (Math.random() - 0.5) * 1.2 + 0.3,   // slowly drifting down
                size: 1 + Math.random() * 2.2, life: 1,
                color: colors[Math.floor(Math.random() * colors.length)]
            });
        }
        if (particles.length > 160) particles.splice(0, particles.length - 160);
    });

    function draw() {
        requestAnimationFrame(draw);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = "lighter";          // glowing, additive look
        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx; p.y += p.vy; p.life -= 0.018;
            if (p.life <= 0) { particles.splice(i, 1); continue; }
            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
            g.addColorStop(0, "rgba(" + p.color + "," + p.life + ")");
            g.addColorStop(1, "rgba(" + p.color + ",0)");
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    draw();

    return { setSparkles(on) { enabled = on; } };
}
