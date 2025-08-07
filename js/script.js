let workTime = 25 * 60; // Default 25 menit
let breakTime = 5 * 60; // Default 5 menit
let currentTime = workTime; // Timer awal adalah workTime
let timer;
let isRunning = false;
let isWorkTime = true; // Menandakan apakah saatnya work atau break

function updateDisplay() {
  const minutes = Math.floor(currentTime / 60);
  const seconds = currentTime % 60;
  document.getElementById('timer').textContent =
    `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startTimer() {
  if (isRunning) return;
  isRunning = true;
  timer = setInterval(() => {
    if (currentTime > 0) {
      currentTime--;
      updateDisplay();
    } else {
      clearInterval(timer);
      if (isWorkTime) {
        // Waktu kerja selesai, ganti ke break time
        alert('Waktu habis! Istirahat dulu.');
        currentTime = breakTime; // Setel ke waktu istirahat
        isWorkTime = false; // Beralih ke break time
        updateDisplay();
      } else {
        // Waktu istirahat selesai, kembali ke work time
        alert('Waktu istirahat selesai! Kembali bekerja!');
        currentTime = workTime; // Setel ke waktu kerja
        isWorkTime = true; // Kembali ke work time
        updateDisplay();
      }
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timer);
  isRunning = false; // Menandakan timer berhenti
}

function resetTimer() {
  clearInterval(timer);
  currentTime = workTime;
  isRunning = false;
  isWorkTime = true; // Kembali ke work time
  updateDisplay();
}

function updateTimer() {
  // Ambil nilai dari input dan ubah waktu kerja dan waktu istirahat sesuai inputan
  workTime = parseInt(document.getElementById('work-time').value) * 60;
  breakTime = parseInt(document.getElementById('break-time').value) * 60;
  currentTime = workTime; // Set timer awal ke waktu kerja
  updateDisplay();
}

document.getElementById('start').addEventListener('click', startTimer);
document.getElementById('stop').addEventListener('click', stopTimer);
document.getElementById('reset').addEventListener('click', resetTimer);
document.getElementById('work-time').addEventListener('input', updateTimer);
document.getElementById('break-time').addEventListener('input', updateTimer);

updateDisplay();
