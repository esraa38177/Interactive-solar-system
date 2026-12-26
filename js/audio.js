function setupAudio() {

    const btn = document.getElementById("btn-sound");
    const slider = document.getElementById("volume-slider");

    let ctx = null;
    let master = null;
    let muted = false;
    let volume = parseFloat(slider.value);

    // Applies the current volume / mute state smoothly
    function apply() {
        if (master) master.gain.setTargetAtTime(muted ? 0 : volume * 0.8, ctx.currentTime, 0.15);
        btn.textContent = muted || volume === 0 ? "🔇 Muted" : "🔊 Sound";
        btn.setAttribute("aria-pressed", String(!muted && volume > 0));
    }

    // Builds the soft evolving pad and the occasional chime
    function start() {
        if (ctx) { ctx.resume(); return; }

        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain();
        master.gain.value = 0;
        master.connect(ctx.destination);

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 600;
        filter.connect(master);

        // A calm A-minor chord of slightly detuned oscillators
        [55, 82.4, 110, 130.8, 164.8, 220].forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = i % 2 ? "triangle" : "sine";
            osc.frequency.value = freq;
            osc.detune.value = (Math.random() - 0.5) * 14;
            gain.gain.value = 0.1 / (1 + i * 0.25);

            // Slow volume wobble so the sound breathes
            const lfo = ctx.createOscillator();
            const lfoGain = ctx.createGain();
            lfo.frequency.value = 0.04 + Math.random() * 0.08;
            lfoGain.gain.value = gain.gain.value * 0.6;
            lfo.connect(lfoGain);
            lfoGain.connect(gain.gain);

            osc.connect(gain);
            gain.connect(filter);
            osc.start();
            lfo.start();
        });

        // Soft chimes from a pentatonic scale every few seconds
        const notes = [440, 523.25, 587.33, 659.25, 783.99, 880];
        setInterval(() => {
            if (muted || ctx.state !== "running") return;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.frequency.value = notes[Math.floor(Math.random() * notes.length)];
            gain.gain.setValueAtTime(0, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 4);
            osc.connect(gain);
            gain.connect(master);
            osc.start();
            osc.stop(ctx.currentTime + 4.2);
        }, 5000);

        apply();
    }

    btn.addEventListener("click", () => { muted = !muted; if (!muted && volume === 0) volume = 0.5, slider.value = 0.5; apply(); });
    slider.addEventListener("input", () => { volume = parseFloat(slider.value); muted = false; apply(); });
    window.addEventListener("keydown", e => {
        if ((e.key === "m" || e.key === "M") && e.target.tagName !== "INPUT") { muted = !muted; apply(); }
    });

    apply();
    return { start };
}
