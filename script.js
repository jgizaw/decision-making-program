const questions = [
  {
    text: "Are you using facts, data, or evidence to make the decision?",
    help: "This connects to the science side because the decision is based on information.",
    science: 2,
    art: 0
  },
  {
    text: "Are emotions, fears, wants, or personal experience affecting the choice?",
    help: "This connects to the art side because decisions are also personal.",
    science: 0,
    art: 2
  },
  {
    text: "Could the way the question is asked change what someone chooses?",
    help: "This connects to priming because people can be influenced without fully noticing it.",
    science: 2,
    art: 1
  },
  {
    text: "Are there too many options, making the decision harder?",
    help: "This connects to the idea that the brain can only handle a limited number of choices comfortably.",
    science: 2,
    art: 0
  },
  {
    text: "Are habits or past behavior affecting the decision?",
    help: "This connects to neuroscience because habits and choices can be studied through the brain and behavior.",
    science: 2,
    art: 1
  },
  {
    text: "Are you using a step-by-step process to compare choices?",
    help: "This supports the science side because the decision is structured.",
    science: 2,
    art: 0
  },
  {
    text: "Does the decision still require personal judgment?",
    help: "This supports the art side because real decisions do not always have one perfect answer.",
    science: 1,
    art: 2
  }
];

let currentQuestion = 0;
let scienceScore = 0;
let artScore = 0;

function startQuiz() {
  document.getElementById("intro").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  const question = questions[currentQuestion];

  document.getElementById("questionCount").textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;

  document.getElementById("questionText").textContent = question.text;
  document.getElementById("questionHelp").textContent = question.help;

  const progress = (currentQuestion / questions.length) * 100;
  document.getElementById("progressBar").style.width = `${progress}%`;
}

function answerQuestion(type) {
  const question = questions[currentQuestion];

  if (type === "science") {
    scienceScore += question.science;
  } else if (type === "art") {
    artScore += question.art;
  } else {
    scienceScore += Math.ceil(question.science / 2);
    artScore += Math.ceil(question.art / 2);
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");

  document.getElementById("scienceScore").textContent = scienceScore;
  document.getElementById("artScore").textContent = artScore;

  const title = document.getElementById("resultTitle");
  const text = document.getElementById("resultText");

  if (scienceScore > artScore) {
    title.textContent = "Decision making is more science than art.";
    text.textContent =
      "Your answers show that decision making uses both art and science, but the science side is stronger. The brain, habits, priming, choice overload, and structured thinking all show that decisions can be studied and improved.";
  } else if (artScore > scienceScore) {
    title.textContent = "Decision making has a strong art side.";
    text.textContent =
      "Your answers show that emotions, judgment, wants, needs, and fear matter a lot. But even this still connects back to science because those feelings can be studied through psychology and the brain.";
  } else {
    title.textContent = "Decision making is both art and science.";
    text.textContent =
      "Your answers show a balance. Decision making uses science because it involves the brain, habits, and priming. It also uses art because people bring emotion, judgment, and personal experience into their choices.";
  }
}

function restartQuiz() {
  currentQuestion = 0;
  scienceScore = 0;
  artScore = 0;

  document.getElementById("result").classList.add("hidden");
  document.getElementById("intro").classList.remove("hidden");
}
