const WHATSAPP_NUMBER = "917978758965";

let currentIndex = 0;
let answers = new Array(QUESTIONS.length).fill(null);
let timerSeconds = 60 * 60;
let timerInterval = null;
let student = { name: "", mobile: "" };

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const timerBadge = document.getElementById("timerBadge");
const timerText = document.getElementById("timerText");

const studentNameInput = document.getElementById("studentName");
const studentMobileInput = document.getElementById("studentMobile");
const startBtn = document.getElementById("startBtn");

const qCategory = document.getElementById("qCategory");
const qCounter = document.getElementById("qCounter");
const progressFill = document.getElementById("progressFill");
const qText = document.getElementById("qText");
const optionsList = document.getElementById("optionsList");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");
const navGrid = document.getElementById("navGrid");

function startTimer() {
  timerBadge.style.display = "block";
  timerInterval = setInterval(() => {
    timerSeconds--;
    const mins = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
    const secs = String(timerSeconds % 60).padStart(2, "0");
    timerText.textContent = `${mins}:${secs}`;
    if (timerSeconds <= 0) {
      clearInterval(timerInterval);
      finishQuiz();
    }
  }, 1000);
}

function renderNavGrid() {
  navGrid.innerHTML = "";
  QUESTIONS.forEach((_, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nav-num";
    if (answers[idx] !== null) btn.classList.add("answered");
    if (idx === currentIndex) btn.classList.add("current");
    btn.textContent = idx + 1;
    btn.addEventListener("click", () => {
      currentIndex = idx;
      renderQuestion();
    });
    navGrid.appendChild(btn);
  });
}

function renderQuestion() {
  const item = QUESTIONS[currentIndex];
  qCategory.textContent = item.cat;
  qCounter.textContent = `Question ${currentIndex + 1} of ${QUESTIONS.length}`;
  progressFill.style.width = `${((currentIndex + 1) / QUESTIONS.length) * 100}%`;
  qText.textContent = `${currentIndex + 1}. ${item.q}`;

  optionsList.innerHTML = "";
  item.opts.forEach((optText, optIdx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    if (answers[currentIndex] === optIdx) btn.classList.add("selected");
    btn.textContent = `${String.fromCharCode(65 + optIdx)}. ${optText}`;
    btn.addEventListener("click", () => {
      answers[currentIndex] = optIdx;
      renderQuestion();
    });
    optionsList.appendChild(btn);
  });

  prevBtn.disabled = currentIndex === 0;
  nextBtn.style.display = currentIndex === QUESTIONS.length - 1 ? "none" : "inline-block";
  renderNavGrid();
}

function finishQuiz() {
  clearInterval(timerInterval);
  timerBadge.style.display = "none";

  let attempted = 0;
  let correct = 0;
  answers.forEach((ans, idx) => {
    if (ans !== null) {
      attempted++;
      if (ans === QUESTIONS[idx].ans) correct++;
    }
  });
  const wrong = attempted - correct;
  const percent = ((correct / QUESTIONS.length) * 100).toFixed(1);

  document.getElementById("resStudent").textContent = student.name;
  document.getElementById("resMobile").textContent = student.mobile;
  document.getElementById("resScore").textContent = `${correct} / ${QUESTIONS.length}`;
  document.getElementById("resPercent").textContent = `${percent}%`;
  document.getElementById("resAttempted").textContent = attempted;
  document.getElementById("resCorrect").textContent = correct;
  document.getElementById("resWrong").textContent = wrong;

  const summaryMsg =
    `*NIELIT O Level (M3-R5 Python) 100 MCQ Test Summary*\n` +
    `Institute: NICT Baripada\n` +
    `Student Name: ${student.name}\n` +
    `Mobile No: ${student.mobile}\n` +
    `Attempted: ${attempted} / ${QUESTIONS.length}\n` +
    `Correct: ${correct}\n` +
    `Wrong: ${wrong}\n` +
    `Final Score: ${correct} / ${QUESTIONS.length} (${percent}%)`;

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summaryMsg)}`;
  document.getElementById("whatsappBtn").href = waUrl;

  quizScreen.style.display = "none";
  resultScreen.style.display = "block";
}

startBtn.addEventListener("click", () => {
  const name = studentNameInput.value.trim();
  const mobile = studentMobileInput.value.trim();
  if (!name || !/^\d{10}$/.test(mobile)) {
    alert("Please enter your full name and a valid 10-digit mobile number.");
    return;
  }
  student = { name, mobile };
  startScreen.style.display = "none";
  quizScreen.style.display = "grid";
  startTimer();
  renderQuestion();
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < QUESTIONS.length - 1) {
    currentIndex++;
    renderQuestion();
  }
});

submitBtn.addEventListener("click", () => {
  const unanswered = answers.filter((a) => a === null).length;
  if (unanswered > 0 && !confirm(`You have ${unanswered} unanswered questions. Submit anyway?`)) {
    return;
  }
  finishQuiz();
});

document.getElementById("retakeBtn").addEventListener("click", () => {
  currentIndex = 0;
  answers = new Array(QUESTIONS.length).fill(null);
  timerSeconds = 60 * 60;
  resultScreen.style.display = "none";
  quizScreen.style.display = "grid";
  startTimer();
  renderQuestion();
});
