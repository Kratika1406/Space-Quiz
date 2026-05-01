const questions = [
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: "Mars"
  },
  {
    question: "Which is the largest planet in our solar system?",
    options: ["Earth", "Saturn", "Jupiter", "Neptune"],
    answer: "Jupiter"
  },
  {
    question: "What galaxy do we live in?",
    options: ["Andromeda", "Milky Way", "Whirlpool", "Sombrero"],
    answer: "Milky Way"
  },
  {
    question: "Which planet has the most rings?",
    options: ["Jupiter", "Mars", "Saturn", "Uranus"],
    answer: "Saturn"
  },
  {
    question: "What is the Sun?",
    options: ["Planet", "Star", "Asteroid", "Comet"],
    answer: "Star"
  }
];

let currentQ = 0;
let score = 0;

const questionEl = document.getElementById("question");
const options = document.querySelectorAll(".option");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");

function loadQuestion() {
  let q = questions[currentQ];
  questionEl.innerText = `Q${currentQ + 1}. ${q.question}`;

  options.forEach((btn, i) => {
    btn.innerText = q.options[i];
    btn.classList.remove("correct", "wrong");
    btn.disabled = false;
  });

  nextBtn.style.display = "none";
}

options.forEach(btn => {
  btn.addEventListener("click", () => {
    let selected = btn.innerText;
    let correct = questions[currentQ].answer;

    if (selected === correct) {
      btn.classList.add("correct");
      score++;
    } else {
      btn.classList.add("wrong");
    }

    // highlight correct answer
    options.forEach(b => {
      if (b.innerText === correct) {
        b.classList.add("correct");
      }
      b.disabled = true;
    });

    nextBtn.style.display = "block";
  });
});

nextBtn.addEventListener("click", () => {
  currentQ++;

  if (currentQ < questions.length) {
    loadQuestion();
  } else {
    // Final Screen
    questionEl.innerText = "🚀 Quiz Completed!";
    document.querySelector(".options").style.display = "none";
    nextBtn.style.display = "none";

    scoreEl.innerText = `Your Score: ${score} / ${questions.length}`;

    // Performance message
    if (score === questions.length) {
      scoreEl.innerText += "\n🌟 Perfect! Space Genius!";
    } else if (score >= 3) {
      scoreEl.innerText += "\n🚀 Great job!";
    } else {
      scoreEl.innerText += "\n🌌 Keep learning!";
    }
  }
});

loadQuestion();