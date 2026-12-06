// Navigasi menu untuk layar kecil
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
  navToggle.textContent = isOpen ? '×' : '☰';
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Buka menu navigasi');
    navToggle.textContent = '☰';
  });
});

// Evaluasi: rangkuman dibuat dari perilaku yang benar-benar diamati pendamping
const reflectionButton = document.getElementById('reflectionButton');
const reflectionResult = document.getElementById('reflectionResult');
reflectionButton.addEventListener('click', () => {
  const selected = [...document.querySelectorAll('#observationList input:checked')].map(input => input.value);
  if (selected.length === 0) {
    reflectionResult.textContent = 'Belum ada perilaku yang dipilih. Centang perilaku yang benar-benar terlihat selama kegiatan.';
    return;
  }

  const lines = selected.map((item, index) => `${index + 1}. ${item}`);
  reflectionResult.textContent = `Rangkuman pengamatan (${selected.length} perilaku):\n${lines.join('\n')}\n\nCatatan: perilaku tersebut menunjukkan praktik kebersamaan dan persatuan dalam kelompok.`;
});

// Kuis: pertanyaan dapat dibacakan mahasiswa kepada anak-anak setelah permainan
const questions = [
  {
    question: 'Apa pengertian algoritma, dan contohnya?',
    answers: [
      'Algoritma adalah urutan langkah untuk menyelesaikan masalah; contohnya langkah membuat mi instan.',
      'Algoritma adalah gambar yang dihias dengan warna.',
      'Algoritma adalah alat untuk mengukur berat.'
    ],
    correct: 0,
    explanation: 'Algoritma adalah urutan langkah yang disusun untuk menyelesaikan masalah. Contohnya adalah langkah membuat mi instan.'
  },
  {
    question: 'Menurut adik-adik, sikap bekerja sama, saling membantu, dan menghargai pendapat teman yang kita praktikkan dalam permainan tadi merupakan contoh penerapan nilai Pancasila sila ke berapa?',
    answers: ['Sila ke-1', 'Sila ke-2', 'Sila ke-3'],
    correct: 2,
    explanation: 'Bekerja sama, saling membantu, dan menghargai pendapat teman merupakan penerapan nilai Persatuan Indonesia, yaitu sila ke-3.'
  },
  {
    question: 'Apa yang dapat disimpulkan (pesan moral yang didapat) dari kegiatan permainan yang sudah dilakukan?',
    answers: [
      'Kerja sama, saling membantu, dan menghargai pendapat membuat tujuan bersama lebih mudah dicapai.',
      'Permainan akan berhasil jika hanya satu orang yang mengambil keputusan.',
      'Kesalahan teman harus disalahkan agar permainan cepat selesai.'
    ],
    correct: 0,
    explanation: 'Pesan moral kegiatan ini adalah pentingnya kerja sama, saling membantu, dan menghargai pendapat untuk mencapai tujuan bersama.'
  }
];

let questionIndex = 0;
let chosenAnswer = null;
let score = 0;
let answerChecked = false;
let quizFinished = false;

const questionNumber = document.getElementById('questionNumber');
const questionText = document.getElementById('questionText');
const answerList = document.getElementById('answerList');
const quizFeedback = document.getElementById('quizFeedback');
const nextQuestionButton = document.getElementById('nextQuestionButton');
const progressFill = document.getElementById('progressFill');
const quizScoreLabel = document.getElementById('quizScoreLabel');

function renderQuestion() {
  const question = questions[questionIndex];
  chosenAnswer = null;
  answerChecked = false;
  quizFinished = false;
  questionNumber.textContent = `PERTANYAAN ${questionIndex + 1} DARI ${questions.length}`;
  questionText.textContent = question.question;
  progressFill.style.width = `${((questionIndex + 1) / questions.length) * 100}%`;
  quizScoreLabel.textContent = questionIndex === 0 ? 'Skor: —' : `Skor sementara: ${score}/${questions.length}`;
  quizFeedback.textContent = 'Pilih satu jawaban, lalu tekan “Periksa jawaban”.';
  answerList.replaceChildren();

  question.answers.forEach((answer, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-option';
    const letter = document.createElement('span');
    letter.className = 'answer-letter';
    letter.textContent = String.fromCharCode(65 + index);
    const answerText = document.createElement('span');
    answerText.textContent = answer;
    button.append(letter, answerText);
    button.addEventListener('click', () => {
      if (answerChecked) return;
      chosenAnswer = index;
      answerList.querySelectorAll('.answer-option').forEach(option => option.classList.remove('selected'));
      button.classList.add('selected');
      nextQuestionButton.disabled = false;
      quizFeedback.textContent = 'Pilihan sudah ditandai. Periksa jawaban untuk melihat pembahasan.';
    });
    answerList.appendChild(button);
  });

  nextQuestionButton.disabled = true;
  nextQuestionButton.textContent = 'Periksa jawaban';
}

function showQuizResult() {
  quizFinished = true;
  questionNumber.textContent = 'HASIL KUIS';
  progressFill.style.width = '100%';
  quizScoreLabel.textContent = `Skor akhir: ${score}/${questions.length}`;
  questionText.textContent = score === questions.length ? 'Hebat! Semua jawaban benar.' : 'Kuis selesai. Terima kasih sudah mencoba!';
  answerList.replaceChildren();
  const result = document.createElement('div');
  result.className = 'answer-option correct';
  result.style.cursor = 'default';
  const star = document.createElement('span');
  star.className = 'answer-letter';
  star.textContent = '★';
  const resultText = document.createElement('span');
  resultText.textContent = `Jawaban benar ${score} dari ${questions.length} pertanyaan.`;
  result.append(star, resultText);
  answerList.appendChild(result);
  quizFeedback.textContent = score >= 2 ? 'Pemahaman dasar sudah baik. Pelajaran dari permainan bisa diceritakan kembali.' : 'Mari ulangi penjelasan dan coba kuis sekali lagi. Tidak apa-apa belajar melalui kesalahan.';
  nextQuestionButton.disabled = false;
  nextQuestionButton.textContent = 'Ulangi kuis';
}

nextQuestionButton.addEventListener('click', () => {
  if (quizFinished) {
    questionIndex = 0;
    score = 0;
    renderQuestion();
    return;
  }

  if (chosenAnswer === null) return;

  if (!answerChecked) {
    answerChecked = true;
    const question = questions[questionIndex];
    const options = [...answerList.querySelectorAll('.answer-option')];
    options.forEach((option, index) => {
      option.disabled = true;
      if (index === question.correct) option.classList.add('correct');
      if (index === chosenAnswer && chosenAnswer !== question.correct) option.classList.add('wrong');
    });

    if (chosenAnswer === question.correct) {
      score += 1;
      quizFeedback.textContent = `Benar! ${question.explanation}`;
    } else {
      const correctAnswer = question.answers[question.correct];
      quizFeedback.textContent = `Belum tepat. Jawaban yang benar: “${correctAnswer}”. ${question.explanation}`;
    }
    quizScoreLabel.textContent = `Skor sementara: ${score}/${questions.length}`;
    nextQuestionButton.textContent = questionIndex === questions.length - 1 ? 'Lihat hasil' : 'Pertanyaan berikutnya';
    return;
  }

  if (questionIndex < questions.length - 1) {
    questionIndex += 1;
    renderQuestion();
  } else {
    showQuizResult();
  }
});

// Tahun footer otomatis mengikuti tahun saat halaman dibuka
document.getElementById('currentYear').textContent = new Date().getFullYear();

renderQuestion();


// Gerakan pion pada papan 5 x 5.
// Setiap tombol arah menggerakkan pion satu petak dengan animasi.
const routeDirections = {
  up: { symbol: '↑', label: 'atas', row: -1, col: 0 },
  down: { symbol: '↓', label: 'bawah', row: 1, col: 0 },
  left: { symbol: '←', label: 'kiri', row: 0, col: -1 },
  right: { symbol: '→', label: 'kanan', row: 0, col: 1 }
};

function setupRouteBuilder(config) {
  const boardGrid = document.getElementById(config.boardGridId);
  if (!boardGrid) return;

  const pion = document.getElementById(config.pionId);
  const routeStatus = document.getElementById(config.routeStatusId);
  const routeSequence = document.getElementById(config.routeSequenceId);
  const routeStepCount = document.getElementById(config.routeStepCountId);
  const undoButton = document.getElementById(config.undoButtonId);
  const clearButton = document.getElementById(config.clearButtonId);
  const runButton = document.getElementById(config.runButtonId);
  const directionButtons = [...document.querySelectorAll(config.directionButtonsSelector)];
  const startPosition = { row: 4, col: 0 };
  const finishPosition = { row: 0, col: 4 };
  const blockedCells = new Set(config.blockedCells);
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const moveDuration = prefersReducedMotion ? 0 : 430;
  let selectedRoute = [];
  let currentPosition = { ...startPosition };
  let isAnimating = false;
  let hasFinished = false;

  function wait(milliseconds) {
    return new Promise(resolve => window.setTimeout(resolve, milliseconds));
  }

  function getCell(row, col) {
    return boardGrid.querySelector(`.demo-cell[data-row="${row}"][data-col="${col}"]`);
  }

  function positionPion(row, col, instant = false) {
    const target = getCell(row, col);
    if (!target) return;

    // Pion diletakkan sebagai lapisan di atas grid agar perpindahannya dapat dianimasikan.
    if (pion.parentElement !== boardGrid) boardGrid.appendChild(pion);

    const boardRect = boardGrid.getBoundingClientRect();
    const cellRect = target.getBoundingClientRect();
    const left = cellRect.left - boardRect.left - boardGrid.clientLeft
      + (cellRect.width - pion.offsetWidth) / 2;
    const top = cellRect.top - boardRect.top - boardGrid.clientTop
      + (cellRect.height - pion.offsetHeight) / 2;

    if (instant) pion.style.transition = 'none';
    pion.style.left = `${left}px`;
    pion.style.top = `${top}px`;

    if (instant) {
      // Paksa browser menerapkan posisi awal sebelum transisi berikutnya.
      pion.getBoundingClientRect();
      requestAnimationFrame(() => { pion.style.transition = ''; });
    }

    boardGrid.querySelectorAll('.demo-cell').forEach(cell => cell.classList.remove('is-current'));
    target.classList.add('is-current');
  }

  async function movePion(row, col) {
    positionPion(row, col);
    currentPosition = { row, col };
    if (moveDuration > 0) await wait(moveDuration + 35);
  }

  function renderSelectedRoute() {
    routeSequence.replaceChildren();
    if (selectedRoute.length === 0) {
      const empty = document.createElement('span');
      empty.className = 'route-empty';
      empty.textContent = 'Belum ada gerakan.';
      routeSequence.appendChild(empty);
    } else {
      selectedRoute.forEach((direction, index) => {
        const chip = document.createElement('span');
        chip.className = 'route-chip';
        chip.title = `Langkah ${index + 1}: ${routeDirections[direction].label}`;
        const number = document.createElement('small');
        number.textContent = String(index + 1);
        chip.append(number, document.createTextNode(routeDirections[direction].symbol));
        routeSequence.appendChild(chip);
      });
    }
    routeStepCount.textContent = `${selectedRoute.length} langkah`;
    updateControls();
  }

  function setRouteMessage(title, message, state = '') {
    routeStatus.className = `demo-tip${state ? ` route-status-${state}` : ''}`;
    routeStatus.replaceChildren();
    const strong = document.createElement('strong');
    strong.textContent = `${title} `;
    routeStatus.append(strong, document.createTextNode(message));
  }

  function updateControls() {
    directionButtons.forEach(button => {
      button.disabled = isAnimating || hasFinished;
    });
    undoButton.disabled = isAnimating || selectedRoute.length === 0;
    clearButton.disabled = isAnimating || (selectedRoute.length === 0 && currentPosition.row === startPosition.row && currentPosition.col === startPosition.col);
    runButton.disabled = isAnimating || selectedRoute.length === 0;
  }

  function checkNextPosition(direction) {
    const movement = routeDirections[direction];
    const nextRow = currentPosition.row + movement.row;
    const nextCol = currentPosition.col + movement.col;

    if (nextRow < 0 || nextRow > 4 || nextCol < 0 || nextCol > 4) {
      return { valid: false, message: 'Gerakan tersebut melewati batas papan. Pilih arah yang lain.' };
    }

    const cell = getCell(nextRow, nextCol);
    if (blockedCells.has(`${nextRow},${nextCol}`)) {
      const obstacle = cell?.classList.contains('demo-rock') ? 'batu' : 'rintangan';
      return { valid: false, message: `Petak berikutnya terdapat ${obstacle}. Pilih arah yang lain.` };
    }

    return { valid: true, row: nextRow, col: nextCol };
  }

  async function addDirection(direction) {
    if (isAnimating || hasFinished) return;

    const next = checkNextPosition(direction);
    if (!next.valid) {
      setRouteMessage('Belum bisa bergerak.', next.message, 'warning');
      return;
    }

    selectedRoute.push(direction);
    renderSelectedRoute();
    isAnimating = true;
    updateControls();
    setRouteMessage('Robot bergerak.', `Robot melangkah ke ${routeDirections[direction].label}.`);
    await movePion(next.row, next.col);
    isAnimating = false;

    if (currentPosition.row === finishPosition.row && currentPosition.col === finishPosition.col) {
      hasFinished = true;
      setRouteMessage('Finish tercapai!', `Robot tiba setelah ${selectedRoute.length} langkah.`, 'success');
    } else {
      setRouteMessage('Gerakan berhasil.', `Robot berada di baris ${currentPosition.row + 1}, kolom ${currentPosition.col + 1}. Silakan lanjutkan.`);
    }
    updateControls();
  }

  async function replayRoute() {
    if (isAnimating || selectedRoute.length === 0) return;
    const routeToReplay = [...selectedRoute];
    isAnimating = true;
    hasFinished = false;
    updateControls();
    positionPion(startPosition.row, startPosition.col, true);
    currentPosition = { ...startPosition };
    setRouteMessage('Memulai ulang.', 'Robot bergerak dari Start mengikuti urutan yang sudah dipilih.');
    await wait(prefersReducedMotion ? 0 : 220);

    for (let index = 0; index < routeToReplay.length; index++) {
      const direction = routeToReplay[index];
      const next = checkNextPosition(direction);
      if (!next.valid) {
        isAnimating = false;
        setRouteMessage('Gerakan terhenti.', next.message, 'warning');
        updateControls();
        return;
      }
      setRouteMessage(`Langkah ${index + 1}.`, `Robot bergerak ke ${routeDirections[direction].label}.`);
      await movePion(next.row, next.col);
    }

    isAnimating = false;
    if (currentPosition.row === finishPosition.row && currentPosition.col === finishPosition.col) {
      hasFinished = true;
      setRouteMessage('Finish tercapai!', `Robot tiba setelah ${routeToReplay.length} langkah.`, 'success');
    } else {
      setRouteMessage('Gerakan selesai.', `Robot berada di baris ${currentPosition.row + 1}, kolom ${currentPosition.col + 1}.`);
    }
    updateControls();
  }

  directionButtons.forEach(button => {
    button.addEventListener('click', () => addDirection(button.dataset.direction));
  });

  undoButton.addEventListener('click', async () => {
    if (isAnimating || selectedRoute.length === 0) return;
    selectedRoute.pop();
    renderSelectedRoute();
    hasFinished = false;
    if (selectedRoute.length === 0) {
      positionPion(startPosition.row, startPosition.col, true);
      currentPosition = { ...startPosition };
      setRouteMessage('Gerakan terakhir dihapus.', 'Robot kembali ke Start.');
      updateControls();
    } else {
      await replayRoute();
    }
  });

  clearButton.addEventListener('click', () => {
    if (isAnimating) return;
    selectedRoute = [];
    hasFinished = false;
    currentPosition = { ...startPosition };
    positionPion(startPosition.row, startPosition.col, true);
    renderSelectedRoute();
    setRouteMessage('Papan siap.', 'Robot kembali ke Start. Pilih arah untuk memulai lagi.');
    updateControls();
  });

  runButton.addEventListener('click', replayRoute);

  renderSelectedRoute();
  positionPion(startPosition.row, startPosition.col, true);
  let resizeFrame = 0;
  const repositionPion = () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      positionPion(currentPosition.row, currentPosition.col, true);
    });
  };
  window.addEventListener('resize', repositionPion, { passive: true });
  const boardObserver = new ResizeObserver(repositionPion);
  boardObserver.observe(boardGrid);
  updateControls();
}

// Papan pertama mengikuti denah fisik kelompok.
setupRouteBuilder({
  boardGridId: 'demoBoardGrid',
  pionId: 'demoPion',
  routeStatusId: 'routeStatus',
  routeSequenceId: 'routeSequence',
  routeStepCountId: 'routeStepCount',
  undoButtonId: 'undoRouteButton',
  clearButtonId: 'clearRouteButton',
  runButtonId: 'runRouteButton',
  directionButtonsSelector: '#demoRouteDirections .route-direction',
  blockedCells: ['1,0', '1,2', '1,3', '1,4', '3,1', '3,2', '3,4', '4,4']
});

// Papan latihan memakai susunan rintangan yang berbeda.
setupRouteBuilder({
  boardGridId: 'practiceBoardGrid',
  pionId: 'practicePion',
  routeStatusId: 'practiceRouteStatus',
  routeSequenceId: 'practiceRouteSequence',
  routeStepCountId: 'practiceRouteStepCount',
  undoButtonId: 'practiceUndoButton',
  clearButtonId: 'practiceClearButton',
  runButtonId: 'practiceRunButton',
  directionButtonsSelector: '#practiceRouteDirections .route-direction',
  blockedCells: ['0,2', '2,1', '2,4', '3,3']
});
