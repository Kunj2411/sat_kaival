// Background music
window.addEventListener("DOMContentLoaded", () => {
  const bgMusic = document.getElementById("bg-music");
  bgMusic.volume = 0.25;
});

// Thank You Note (Spotify-like effect with persistent lines)
const lines = [
  "✨ Thank you Sat Kaival College for this wonderful journey ✨",
  "I started on 5th August, and it already feels like family 💕",
  "Every day brings joy, learning, and memories 🌈",
  "I’m grateful for each moment shared with everyone here 🌸",
  "The journey continues, and I can’t wait for what’s next 🚀"
];
let index = 0;
function showNextLine() {
  const container = document.getElementById("thank-you-lines");

  // Keep all lines
  container.innerHTML = "";
  lines.forEach((line, i) => {
    const p = document.createElement("p");
    p.textContent = line;
    if (i === index) p.classList.add("active");
    container.appendChild(p);
  });

  index = (index + 1) % lines.length;
}
setInterval(showNextLine, 3000);
showNextLine();

// Riddles
const riddles = [
  {q:"I speak without a mouth and hear without ears. What am I?", a:"An echo"},
  {q:"The more you take, the more you leave behind. What am I?", a:"Footsteps"},
  {q:"What has keys but can't open locks?", a:"A piano"},
  {q:"What comes down but never goes up?", a:"Rain"},
  {q:"What has hands but can’t clap?", a:"A clock"},
  {q:"I’m tall when I’m young, and short when I’m old. What am I?", a:"A candle"}
];
let riddleIndex = 0;
function loadRiddle() {
  document.getElementById("riddle-question").textContent = riddles[riddleIndex].q;
  document.getElementById("riddle-answer").textContent = riddles[riddleIndex].a;
  document.getElementById("riddle-answer").classList.add("hidden");
}
function showAnswer() {
  document.getElementById("riddle-answer").classList.remove("hidden");
}
function nextRiddle() {
  riddleIndex = (riddleIndex + 1) % riddles.length;
  loadRiddle();
}
function prevRiddle() {
  riddleIndex = (riddleIndex - 1 + riddles.length) % riddles.length;
  loadRiddle();
}
loadRiddle();

// Confetti once on scroll
let confettiPlayed = false;
window.addEventListener("scroll", () => {
  if (!confettiPlayed) {
    confettiPlayed = true;
    launchConfetti();
  }
});

function launchConfetti() {
  const duration = 3000;
  const end = Date.now() + duration;
  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 60,
      origin: { x: 0 }
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 60,
      origin: { x: 1 }
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

// Confetti library
(function() {
  var confetti = window.confetti || function() {};
  if (!window.confetti) {
    var script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.5.1/dist/confetti.browser.min.js";
    script.onload = () => { window.confetti = confetti; };
    document.head.appendChild(script);
  }
})();

// 🌸 Floating petals animation
const canvas = document.getElementById("petals");
const ctx = canvas.getContext("2d");
let petals = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

class Petal {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * -canvas.height;
    this.size = Math.random() * 10 + 8;
    this.speed = Math.random() * 1 + 0.5;
    this.angle = Math.random() * Math.PI * 2;
    this.spin = Math.random() * 0.05 - 0.025;
  }
  update() {
    this.y += this.speed;
    this.angle += this.spin;
    if (this.y > canvas.height) {
      this.y = -10;
      this.x = Math.random() * canvas.width;
    }
  }
  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.fillStyle = "rgba(255,182,193,0.8)";
    ctx.beginPath();
    ctx.ellipse(0, 0, this.size, this.size / 2, 0, 0, 2 * Math.PI);
    ctx.fill();
    ctx.restore();
  }
}

for (let i = 0; i < 30; i++) petals.push(new Petal());

function animatePetals() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  petals.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animatePetals);
}
animatePetals();
