// Short multiple-choice quiz that tests what the user learned.
// Each question has 4 options; "answer" is the index of the correct one.
const QUIZ_QUESTIONS = [
    { q: "Which planet is closest to the Sun?", options: ["Venus", "Mercury", "Mars", "Earth"], answer: 1,
      explain: "Mercury orbits at about 57.9 million km from the Sun." },
    { q: "Which planet is called the Red Planet?", options: ["Mars", "Jupiter", "Venus", "Mercury"], answer: 0,
      explain: "Iron oxide (rust) in the soil gives Mars its red color." },
    { q: "Which is the hottest planet?", options: ["Mercury", "Mars", "Venus", "Jupiter"], answer: 2,
      explain: "Venus traps heat with thick carbon dioxide clouds (about 464 °C), even hotter than Mercury." },
    { q: "Which planet is the largest?", options: ["Saturn", "Neptune", "Earth", "Jupiter"], answer: 3,
      explain: "Jupiter has more than twice the mass of all the other planets combined." },
    { q: "Which planet is famous for its bright rings?", options: ["Saturn", "Uranus", "Mars", "Venus"], answer: 0,
      explain: "Saturn's rings are made of billions of pieces of ice and rock." },
    { q: "Which planet rotates on its side, tilted about 98°?", options: ["Neptune", "Uranus", "Earth", "Jupiter"], answer: 1,
      explain: "Uranus rolls around the Sun on its side." },
    { q: "About how long does sunlight take to reach Earth?", options: ["8 seconds", "8 hours", "8 days", "8 minutes"], answer: 3,
      explain: "Sunlight travels 149.6 million km in about 8 minutes and 20 seconds." }
];

(function setupQuiz() {
    const overlay = document.getElementById("quiz");
    const elProgress = document.getElementById("quiz-progress");
    const elQuestion = document.getElementById("quiz-question");
    const elOptions = document.getElementById("quiz-options");
    const elFeedback = document.getElementById("quiz-feedback");
    const nextBtn = document.getElementById("quiz-next");

    let index = 0;
    let score = 0;

    function start() {
        index = 0;
        score = 0;
        overlay.classList.remove("hidden");
        showQuestion();
    }

    function showQuestion() {
        const item = QUIZ_QUESTIONS[index];
        elProgress.textContent = "Question " + (index + 1) + " of " + QUIZ_QUESTIONS.length;
        elQuestion.textContent = item.q;
        elFeedback.textContent = "";
        nextBtn.classList.add("hidden");
        elOptions.innerHTML = "";

        item.options.forEach((text, i) => {
            const btn = document.createElement("button");
            btn.textContent = text;
            btn.addEventListener("click", () => answer(i, btn));
            elOptions.appendChild(btn);
        });
    }

    function answer(choice, btn) {
        const item = QUIZ_QUESTIONS[index];
        const buttons = elOptions.querySelectorAll("button");
        buttons.forEach(b => { b.disabled = true; });

        if (choice === item.answer) {
            score++;
            btn.classList.add("correct");
            elFeedback.textContent = "Correct! " + item.explain;
        } else {
            btn.classList.add("wrong");
            buttons[item.answer].classList.add("correct");
            elFeedback.textContent = "Not quite. " + item.explain;
        }
        nextBtn.textContent = index === QUIZ_QUESTIONS.length - 1 ? "See result" : "Next";
        nextBtn.classList.remove("hidden");
    }

    function next() {
        index++;
        if (index < QUIZ_QUESTIONS.length) { showQuestion(); return; }

        // Final screen
        elProgress.textContent = "Quiz finished";
        elQuestion.textContent = "You scored " + score + " / " + QUIZ_QUESTIONS.length;
        elOptions.innerHTML = "";
        elFeedback.textContent = score >= 6 ? "Excellent, you know the Solar System!" : "Click a planet to learn more, then try again.";
        nextBtn.textContent = "Play again";
        nextBtn.onclick = () => { nextBtn.onclick = null; start(); };
    }

    nextBtn.addEventListener("click", () => { if (!nextBtn.onclick) next(); });
    document.getElementById("btn-quiz").addEventListener("click", start);
    document.getElementById("quiz-close").addEventListener("click", () => overlay.classList.add("hidden"));
})();

// More questions
QUIZ_QUESTIONS.push(
    { q: "What is Pluto classified as today?", options: ["Planet", "Moon", "Comet", "Dwarf planet"], answer: 3,
      explain: "Pluto was reclassified as a dwarf planet in 2006." },
    { q: "Where is the main asteroid belt?", options: ["Between Mars and Jupiter", "Beyond Neptune", "Between Earth and Mars", "Around the Sun's surface"], answer: 0,
      explain: "Millions of rocky bodies orbit between Mars and Jupiter." },
    { q: "What gives a comet its glowing tail?", options: ["Its own engines", "Ice heated by the Sun", "Magnets", "Moonlight"], answer: 1,
      explain: "Sunlight vaporizes the comet's ice; the solar wind pushes the gas and dust away from the Sun." }
);

QUIZ_QUESTIONS.push(
    { q: "Which dwarf planet lives in the asteroid belt?", options: ["Pluto", "Ceres", "Neptune", "Triton"], answer: 1,
      explain: "Ceres is the largest object between Mars and Jupiter." },
    { q: "Which planet has the shortest year?", options: ["Earth", "Venus", "Mercury", "Mars"], answer: 2,
      explain: "Mercury circles the Sun in just 88 Earth days." }
);
