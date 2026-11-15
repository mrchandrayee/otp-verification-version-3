const card = document.getElementById("phoneCard");
const form = document.getElementById("otpForm");
const stage = document.getElementById("otpStage");
const inputs = [...document.querySelectorAll(".otp-input")];
const resend = document.getElementById("resendButton");
const reset = document.getElementById("resetButton");
const status = document.getElementById("status");
const confetti = document.getElementById("confetti");

let verifyTimer = null;
let confettiTimer = null;

const colors = ["#f04e58", "#22d3ee", "#a78bfa", "#22c55e", "#facc15"];

function currentCode() {
  return inputs.map(input => input.value).join("");
}

function makeConfetti() {
  confetti.innerHTML = "";
  for (let i = 0; i < 58; i++) {
    const piece = document.createElement("i");
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty("--drift", `${Math.round(Math.random() * 150 - 75)}px`);
    piece.style.animationDelay = `${Math.random() * 0.7}s`;
    confetti.appendChild(piece);
  }
}

function verifyCode() {
  if (currentCode().length !== 4 || card.classList.contains("verified")) return;
  window.clearTimeout(verifyTimer);
  status.textContent = "Verifying code";
  stage.classList.add("stage-square");

  verifyTimer = window.setTimeout(() => {
    card.classList.add("verified");
    status.textContent = "Successfully verified. Your identity has been confirmed.";
    makeConfetti();
    // Reflow ensures confetti animation starts after the verified state is applied.
    void confetti.offsetWidth;
    confetti.querySelectorAll("i").forEach(piece => piece.style.animationPlayState = "running");
  }, 700);
}

inputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(-1);
    input.classList.toggle("filled", Boolean(input.value));

    if (input.value && index < inputs.length - 1) {
      inputs[index + 1].focus();
    }
    if (inputs.every(item => item.value.length === 1)) {
      verifyCode();
    }
  });

  input.addEventListener("keydown", event => {
    if (event.key === "Backspace" && !input.value && index > 0) {
      inputs[index - 1].value = "";
      inputs[index - 1].classList.remove("filled");
      inputs[index - 1].focus();
    } else if (event.key === "ArrowLeft" && index > 0) {
      inputs[index - 1].focus();
    } else if (event.key === "ArrowRight" && index < 3) {
      inputs[index + 1].focus();
    }
  });

  input.addEventListener("paste", event => {
    event.preventDefault();
    const pasted = (event.clipboardData || window.clipboardData)
      .getData("text").replace(/\D/g, "").slice(0, 4);
    if (!pasted) return;
    inputs.forEach((item, i) => {
      item.value = pasted[i] || "";
      item.classList.toggle("filled", Boolean(item.value));
    });
    if (pasted.length === 4) verifyCode();
    else inputs[pasted.length].focus();
  });
});

function resetDemo() {
  window.clearTimeout(verifyTimer);
  window.clearTimeout(confettiTimer);
  card.classList.remove("verified");
  stage.classList.remove("stage-square");
  confetti.innerHTML = "";
  inputs.forEach(input => {
    input.value = "";
    input.classList.remove("filled");
  });
  status.textContent = "Enter the four-digit code.";
  inputs[0].focus();
}

resend.addEventListener("click", () => {
  resetDemo();
  status.textContent = "A new demo code is ready. Enter any four digits.";
});
reset.addEventListener("click", resetDemo);
form.addEventListener("submit", event => event.preventDefault());
window.addEventListener("load", () => inputs[0].focus());
