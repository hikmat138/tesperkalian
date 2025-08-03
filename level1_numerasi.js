// Soal perkalian 1 sampai 5 (50 soal)
const questions = [];
for (let i = 1; i <= 5; i++) {
  for (let j = 1; j <= 10; j++) {
    questions.push({ a: i, b: j, answer: i * j });
  }
}

// Acak soal
for (let i = questions.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [questions[i], questions[j]] = [questions[j], questions[i]];
}

let current = 0;
let timeLeft = 3;
let timer;

const soalDiv = document.getElementById("soal");
const timerSpan = document.getElementById("timer");
const hasilDiv = document.getElementById("hasil");
const daftarJawaban = document.getElementById("daftar-jawaban");

function tampilSoal() {
  if (current >= questions.length) {
    tampilKunciJawaban();
    return;
  }

  const q = questions[current];
  soalDiv.innerHTML = `
    <div class="soal-wrapper">
      <span class="nomor-soal">${current + 1}.</span>
      <span class="teks-soal">${q.a} × ${q.b} = ?</span>
    </div>
  `;
  timeLeft = 3;
  timerSpan.textContent = timeLeft;
  timerSpan.parentElement.style.display = "block";

  clearInterval(timer);
  timer = setInterval(() => {
    timeLeft--;
    timerSpan.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      current++;
      tampilSoal();
    }
  }, 1000);
}

function tampilKunciJawaban() {
  soalDiv.innerHTML = "<h2 style='font-size:2rem; color:#000;'>Selesai!</h2>";
  timerSpan.textContent = "";
  timerSpan.parentElement.style.display = "none";

  hasilDiv.style.display = "block";
  daftarJawaban.innerHTML = "";
  daftarJawaban.classList.add("jawaban-wrapper");

  // Bagi 5 kolom (10 soal per kolom)
  const jumlahKolom = 5;
  const soalPerKolom = Math.ceil(questions.length / jumlahKolom);

  for (let i = 0; i < jumlahKolom; i++) {
    const ul = document.createElement("ul");
    for (let j = 0; j < soalPerKolom; j++) {
      const index = i * soalPerKolom + j;
      if (index >= questions.length) break;
      const q = questions[index];
      const li = document.createElement("li");
      li.textContent = `${index + 1}. ${q.a} × ${q.b} = ${q.answer}`;
      ul.appendChild(li);
    }
    daftarJawaban.appendChild(ul);
  }

  const tombol = document.createElement("button");
  tombol.id = "btn-lanjut";
  tombol.className = "btn-lanjut";
  tombol.textContent = "Lanjut ke Level 2";
  tombol.onclick = () => window.location.href = "level2_numerasi.html";
  hasilDiv.appendChild(tombol);
}

tampilSoal();

// === Popup Profil ===
const profilBtn = document.querySelector('.btn-profil');
const popupProfil = document.getElementById('popup-profil');
const popupClose = document.getElementById('popup-close');

if (profilBtn && popupProfil && popupClose) {
  profilBtn.addEventListener('click', () => {
    popupProfil.style.display = 'flex';
  });

  popupClose.addEventListener('click', () => {
    popupProfil.style.display = 'none';
  });
}

// === Tombol Informasi ===
const infoBtn = document.querySelector('.btn-information');
if (infoBtn) {
  infoBtn.addEventListener('click', () => {
    alert("Game ini menampilkan soal otomatis.\nSetelah selesai, akan muncul kunci jawaban.");
  });
}

// === Tombol keluar ===
document.querySelector(".btn-exit")?.addEventListener("click", () => {
  if (confirm("Keluar dari permainan?")) {
    window.location.href = "index.html";
  }
});
