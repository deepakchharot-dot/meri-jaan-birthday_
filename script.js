const music = document.getElementById("birthdaySong");
const musicBtn = document.getElementById("musicBtn");
const countdownGate = document.getElementById("countdownGate");

function setMusicUI(playing) {
  if (!musicBtn) return;
  musicBtn.innerHTML = playing
    ? '⏸️ <span id="musicText">Pause Rose Garden</span>'
    : '🎵 <span id="musicText">Play Rose Garden</span>';
  musicBtn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
}

async function playMusic() {
  if (!music) return false;
  try {
    await music.play();
    setMusicUI(true);
    return true;
  } catch (err) {
    setMusicUI(false);
    return false;
  }
}

function pauseMusic() {
  if (!music) return;
  music.pause();
  setMusicUI(false);
}

if (musicBtn) {
  musicBtn.addEventListener("click", async () => {
    if (music && !music.paused) pauseMusic();
    else await playMusic();
  });
}

if (music) {
  music.addEventListener("play", () => setMusicUI(true));
  music.addEventListener("pause", () => setMusicUI(false));
}

function pad(n) {
  return String(n).padStart(2, "0");
}

// Fixed birthday unlock: 25 August 2026 at 00:00:00 in the user's local timezone.
const birthdayTarget = new Date(2026, 7, 25, 0, 0, 0, 0).getTime();
let unlocked = false;
let countdownTimer = null;

async function unlockWebsite() {
  if (unlocked) return;
  unlocked = true;

  if (countdownGate) {
    countdownGate.style.transition = "opacity .8s ease";
    countdownGate.style.opacity = "0";
    setTimeout(() => {
      countdownGate.remove();
      document.body.classList.remove("countdown-locked");
    }, 800);
  }

  // Automatically start Rose Garden immediately when countdown reaches zero.
  await playMusic();
}

function updateCountdown() {
  const now = Date.now();
  const diff = birthdayTarget - now;

  const d = document.getElementById("cdDays");
  const h = document.getElementById("cdHours");
  const m = document.getElementById("cdMinutes");
  const s = document.getElementById("cdSeconds");

  if (diff <= 0) {
    if (d) d.textContent = "00";
    if (h) h.textContent = "00";
    if (m) m.textContent = "00";
    if (s) s.textContent = "00";
    if (countdownTimer) clearInterval(countdownTimer);
    unlockWebsite();
    return;
  }

  const total = Math.floor(diff / 1000);
  if (d) d.textContent = pad(Math.floor(total / 86400));
  if (h) h.textContent = pad(Math.floor((total % 86400) / 3600));
  if (m) m.textContent = pad(Math.floor((total % 3600) / 60));
  if (s) s.textContent = pad(total % 60);
}

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("countdown-locked");
  updateCountdown();
  countdownTimer = setInterval(updateCountdown, 1000);
  setMusicUI(false);
});

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
document.querySelectorAll(".memory img").forEach(img => {
  img.addEventListener("click", () => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add("open");
  });
});
const closeLightbox = document.getElementById("closeLightbox");
if (closeLightbox) closeLightbox.addEventListener("click", () => lightbox.classList.remove("open"));
if (lightbox) lightbox.addEventListener("click", e => {
  if (e.target === lightbox) lightbox.classList.remove("open");
});

// Floating hearts
const hearts = document.querySelector(".hearts");
if (hearts) {
  setInterval(() => {
    const h = document.createElement("span");
    h.className = "heart";
    h.textContent = ["❤️", "🌹", "💗", "✨"][Math.floor(Math.random() * 4)];
    h.style.left = Math.random() * 100 + "%";
    h.style.fontSize = (10 + Math.random() * 16) + "px";
    h.style.animationDuration = (7 + Math.random() * 7) + "s";
    hearts.appendChild(h);
    setTimeout(() => h.remove(), 15000);
  }, 900);
}
