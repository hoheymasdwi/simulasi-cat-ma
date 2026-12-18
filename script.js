// ==================== FUNGSI PENGACAK (FISHER-YATES) ====================
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Acak urutan opsi jawaban & pasang ulang label A, B, C, D, E
function shuffleOptions(questionObj) {
  const labels = ["A", "B", "C", "D", "E"];
  const shuffledOpts = shuffleArray(questionObj.options).map((opt, idx) => ({
    ...opt,
    label: labels[idx]
  }));
  return { ...questionObj, options: shuffledOpts };
}

// Siapkan paket soal yang sudah diacak
function prepareQuestions(mode) {
  if (mode === "SKD") {
    // Acak soal di dalam masing-masing kategori agar TWK/TIU/TKP tetap berkelompok
    const twk = shuffleArray(questions.filter(q => q.category === "TWK")).map(shuffleOptions);
    const tiu = shuffleArray(questions.filter(q => q.category === "TIU")).map(shuffleOptions);
    const tkp = shuffleArray(questions.filter(q => q.category === "TKP")).map(shuffleOptions);
    return [...twk, ...tiu, ...tkp];
  } else {
    return shuffleArray(questionsSKB).map(shuffleOptions);
  }
}

// ==================== STATE APLIKASI ====================
let currentMode = "SKD"; // "SKD" atau "SKB"
let activeQuestions = prepareQuestions("SKD");
let currentIndex = 0;
let userAnswers = new Array(activeQuestions.length).fill(null);
let doubtFlags = new Array(activeQuestions.length).fill(false);
let timeRemaining = 100 * 60;
let timerInterval = null;
let isPaused = false;

// Elemen DOM
const timerEl = document.getElementById("timer");
const categoryEl = document.getElementById("question-category");
const numberEl = document.getElementById("question-number");
const textEl = document.getElementById("question-text");
const optionsEl = document.getElementById("options-container");
const gridEl = document.getElementById("number-grid");
const btnPause = document.getElementById("btn-pause");
const btnDoubt = document.getElementById("btn-doubt");
const quickJumpBox = document.getElementById("quick-jump-box");
const examTitleEl = document.getElementById("exam-title");

// Ganti Mode SKD / SKB (otomatis mengacak ulang soal & opsi)
function switchMode(mode) {
  currentMode = mode;
  activeQuestions = prepareQuestions(mode);
  currentIndex = 0;
  userAnswers = new Array(activeQuestions.length).fill(null);
  doubtFlags = new Array(activeQuestions.length).fill(false);
  isPaused = false;
  btnPause.textContent = "⏸ Pause";
  btnPause.className = "btn btn-warning";

  timeRemaining = mode === "SKD" ? 100 * 60 : 45 * 60;
  examTitleEl.textContent = mode === "SKD"
    ? "CAT BKN - SIMULASI SKD CPNS 2026"
    : "CAT - SIMULASI SKB TI MAHKAMAH AGUNG";

  document.getElementById("mode-skd").classList.toggle("active", mode === "SKD");
  document.getElementById("mode-skb").classList.toggle("active", mode === "SKB");
  quickJumpBox.classList.toggle("hidden", mode !== "SKD");

  document.getElementById("exam-container").classList.remove("hidden");
  document.getElementById("result-container").classList.add("hidden");

  renderQuestion();
  startTimer();
}

document.getElementById("mode-skd").onclick = () => switchMode("SKD");
document.getElementById("mode-skb").onclick = () => switchMode("SKB");

// Tombol Lompat Cepat Kategori
document.querySelectorAll(".jump-btn").forEach(btn => {
  btn.onclick = () => {
    const target = Number(btn.dataset.target);
    if (target < activeQuestions.length) {
      currentIndex = target;
      renderQuestion();
    }
  };
});

// Jalankan Timer
function startTimer() {
  if (timerInterval) clearInterval(timerInterval);
  const updateDisplay = () => {
    const mins = Math.floor(timeRemaining / 60);
    const secs = timeRemaining % 60;
    timerEl.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };
  updateDisplay();

  timerInterval = setInterval(() => {
    if (isPaused) return;
    timeRemaining--;
    updateDisplay();
    if (timeRemaining <= 0) {
      clearInterval(timerInterval);
      finishExam();
    }
  }, 1000);
}

// Tombol Pause / Lanjut
btnPause.addEventListener("click", () => {
  isPaused = !isPaused;
  if (isPaused) {
    btnPause.textContent = "▶ Lanjut";
    btnPause.classList.remove("btn-warning");
    btnPause.classList.add("btn-primary");
  } else {
    btnPause.textContent = "⏸ Pause";
    btnPause.classList.remove("btn-primary");
    btnPause.classList.add("btn-warning");
  }
});

// Tombol Tandai Ragu-Ragu
btnDoubt.onclick = () => {
  doubtFlags[currentIndex] = !doubtFlags[currentIndex];
  renderQuestion();
};

// Render Navigasi Nomor
function renderGrid() {
  gridEl.innerHTML = "";
  let answeredCount = 0;
  let doubtCount = 0;

  activeQuestions.forEach((q, idx) => {
    const btn = document.createElement("button");
    btn.textContent = idx + 1;
    btn.className = "num-btn";

    if (doubtFlags[idx]) {
      btn.classList.add("doubt");
      doubtCount++;
    } else if (userAnswers[idx] !== null) {
      btn.classList.add("answered");
    }
    if (userAnswers[idx] !== null) answeredCount++;
    if (idx === currentIndex) btn.classList.add("active");

    btn.onclick = () => {
      currentIndex = idx;
      renderQuestion();
    };
    gridEl.appendChild(btn);
  });

  document.getElementById("count-answered").textContent = answeredCount;
  document.getElementById("count-doubt").textContent = doubtCount;
  document.getElementById("count-unanswered").textContent = activeQuestions.length - answeredCount;
}

// Render Soal Aktif
function renderQuestion() {
  const q = activeQuestions[currentIndex];
  categoryEl.textContent = q.category;
  numberEl.textContent = `Soal No. ${currentIndex + 1} dari ${activeQuestions.length}`;
  textEl.textContent = q.text;
  btnDoubt.textContent = doubtFlags[currentIndex] ? "☑ Ragu-Ragu" : "☐ Ragu-Ragu";
  optionsEl.innerHTML = "";

  q.options.forEach((opt, optIdx) => {
    const div = document.createElement("div");
    div.className = "option-item";
    if (userAnswers[currentIndex] === optIdx) div.classList.add("selected");

    div.innerHTML = `<strong>${opt.label}.</strong> <span>${opt.text}</span>`;
    div.onclick = () => {
      userAnswers[currentIndex] = optIdx;
      renderQuestion();
    };
    optionsEl.appendChild(div);
  });

  renderGrid();
}

// Tombol Navigasi Soal
document.getElementById("btn-prev").onclick = () => {
  if (currentIndex > 0) { currentIndex--; renderQuestion(); }
};
document.getElementById("btn-save-next").onclick = () => {
  if (currentIndex < activeQuestions.length - 1) {
    currentIndex++;
    renderQuestion();
  } else {
    alert("Ini adalah soal terakhir. Klik 'Selesai Ujian' jika sudah yakin.");
  }
};
document.getElementById("btn-skip").onclick = () => {
  if (currentIndex < activeQuestions.length - 1) { currentIndex++; renderQuestion(); }
};
document.getElementById("btn-finish").onclick = () => {
  if (confirm("Apakah Anda yakin ingin mengakhiri simulasi ujian ini?")) finishExam();
};

// Hitung Nilai & Pembahasan
function finishExam() {
  clearInterval(timerInterval);
  document.getElementById("exam-container").classList.add("hidden");
  document.getElementById("result-container").classList.remove("hidden");

  let scoreTWK = 0, scoreTIU = 0, scoreTKP = 0, totalScore = 0;
  const reviewList = document.getElementById("review-list");
  reviewList.innerHTML = "";

  activeQuestions.forEach((q, idx) => {
    const ansIdx = userAnswers[idx];
    let earned = 0;
    let userText = "Tidak dijawab";

    if (ansIdx !== null) {
      earned = q.options[ansIdx].score;
      userText = `${q.options[ansIdx].label}. ${q.options[ansIdx].text} (Poin: ${earned})`;
    }

    if (currentMode === "SKD") {
      if (q.category === "TWK") scoreTWK += earned;
      if (q.category === "TIU") scoreTIU += earned;
      if (q.category === "TKP") scoreTKP += earned;
    }
    totalScore += earned;

    const bestOpt = q.options.find(o => o.score === 5);
    const item = document.createElement("div");
    item.className = "review-item";
    item.innerHTML = `
      <p><strong>Soal ${idx + 1} [${q.category}]:</strong> ${q.text}</p>
      <p><strong>Jawaban Anda:</strong> ${userText}</p>
      <p><strong>Kunci Terbaik (Poin 5):</strong> ${bestOpt.label}. ${bestOpt.text}</p>
      <div class="explanation"><strong>Pembahasan:</strong> ${q.explanation}</div>
    `;
    reviewList.appendChild(item);
  });

  const isSKD = currentMode === "SKD";
  document.getElementById("result-title").textContent = isSKD
    ? "Hasil Simulasi SKD CPNS 2026"
    : "Hasil Simulasi SKB TI Mahkamah Agung";
  document.getElementById("box-twk").classList.toggle("hidden", !isSKD);
  document.getElementById("box-tiu").classList.toggle("hidden", !isSKD);
  document.getElementById("box-tkp").classList.toggle("hidden", !isSKD);
  document.getElementById("max-score-label").textContent = `Maksimal: ${activeQuestions.length * 5}`;

  document.getElementById("score-twk").textContent = scoreTWK;
  document.getElementById("score-tiu").textContent = scoreTIU;
  document.getElementById("score-tkp").textContent = scoreTKP;
  document.getElementById("score-total").textContent = totalScore;

  const banner = document.getElementById("status-banner");
  banner.className = "status-banner";
  if (isSKD) {
    const isPass = scoreTWK >= 65 && scoreTIU >= 80 && scoreTKP >= 166;
    banner.textContent = isPass
      ? "SELAMAT! Anda Memenuhi Ambang Batas (Passing Grade) SKD!"
      : "Belum Memenuhi Passing Grade Penuh.";
    banner.classList.add(isPass ? "status-pass" : "status-fail");
  } else {
    const pct = Math.round((totalScore / (activeQuestions.length * 5)) * 100);
    banner.textContent = `Skor SKB TI Anda: ${pct}% (${totalScore} dari ${activeQuestions.length * 5})`;
    banner.classList.add(pct >= 70 ? "status-pass" : "status-fail");
  }
}

renderQuestion();
startTimer();

// ==================== KONEKSI SUPABASE ====================
const SUPABASE_URL = "https://witmznvvlddatlwvfbdt.supabase.co";
const SUPABASE_KEY = "sb_publishable_4yZHL5nOWsvk_L5W5r2dPw_8Fnsc5pl";
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
// Fungsi ambil data Top 10 Leaderboard
async function loadLeaderboard() {
  const listEl = document.getElementById("leaderboard-list");
  if (!listEl) return;

  const { data, error } = await supabaseClient
    .from("hasil_ujian")
    .select("nama_peserta, mode, total_skor, status")
    .order("total_skor", { ascending: false })
    .limit(10);

  if (error) {
    listEl.innerHTML = `<span style="color:red;">Gagal memuat: ${error.message}</span>`;
    return;
  }

  if (!data || data.length === 0) {
    listEl.innerHTML = "Belum ada skor yang tersimpan. Jadilah yang pertama!";
    return;
  }

  listEl.innerHTML = data.map((row, i) => `
    <div style="padding: 6px 0; border-bottom: 1px solid #e2e8f0; display: flex; justify-content: space-between;">
      <span><strong>#${i + 1}</strong> ${row.nama_peserta} <small style="color:#64748b;">(${row.mode})</small></span>
      <strong>${row.total_skor} poin</strong>
    </div>
  `).join("");
}

// Tombol Simpan Skor ke Database
const btnSaveScore = document.getElementById("btn-save-score");
if (btnSaveScore) {
  btnSaveScore.onclick = async () => {
    const nameInput = document.getElementById("participant-name");
    const statusEl = document.getElementById("save-status");
    const nama = nameInput.value.trim();

    if (!nama) {
      statusEl.innerHTML = `<span style="color:#dc2626;">Isi nama dulu sebelum menyimpan!</span>`;
      return;
    }

    const skorTWK = Number(document.getElementById("score-twk").textContent) || 0;
    const skorTIU = Number(document.getElementById("score-tiu").textContent) || 0;
    const skorTKP = Number(document.getElementById("score-tkp").textContent) || 0;
    const totalSkor = Number(document.getElementById("score-total").textContent) || 0;
    const statusText = document.getElementById("status-banner").textContent;

    statusEl.textContent = "Menyimpan ke database...";
    btnSaveScore.disabled = true;

    const { error } = await supabaseClient.from("hasil_ujian").insert([{
      nama_peserta: nama,
      mode: currentMode,
      skor_twk: skorTWK,
      skor_tiu: skorTIU,
      skor_tkp: skorTKP,
      total_skor: totalSkor,
      status: statusText
    }]);

    if (error) {
      statusEl.innerHTML = `<span style="color:#dc2626;">Gagal menyimpan: ${error.message}</span>`;
      btnSaveScore.disabled = false;
    } else {
      statusEl.innerHTML = `<span style="color:#16a34a;">Berhasil disimpan ke Supabase!</span>`;
      loadLeaderboard();
    }
  };
}

// Muat leaderboard saat halaman dibuka
loadLeaderboard();