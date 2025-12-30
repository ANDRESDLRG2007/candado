// Variables globales usando objetos en memoria
let state = {
  digit1: 0,
  digit2: 0,
  digit3: 0,
  attempts: 0,
};

// Elementos del DOM
const digit1El = document.getElementById("digit1");
const digit2El = document.getElementById("digit2");
const digit3El = document.getElementById("digit3");
const attemptsEl = document.getElementById("attempts");
const successBtn = document.getElementById("successBtn");
const resetBtn = document.getElementById("resetBtn");
const modal = document.getElementById("modal");
const closeModalBtn = document.getElementById("closeModal");
const modalResetBtn = document.getElementById("modalReset");
const modalCombination = document.getElementById("modalCombination");
const modalAttempts = document.getElementById("modalAttempts");

// Cargar estado guardado al iniciar
function loadState() {
  const saved = localStorage.getItem("lockCrackerState");
  if (saved) {
    state = JSON.parse(saved);
    updateDisplay();
  }
}

// Guardar estado
function saveState() {
  localStorage.setItem("lockCrackerState", JSON.stringify(state));
}

// Actualizar display
function updateDisplay() {
  digit1El.textContent = state.digit1;
  digit2El.textContent = state.digit2;
  digit3El.textContent = state.digit3;
  attemptsEl.textContent = state.attempts;
}

// Animación de cambio de dígito
function animateDigitChange(element) {
  element.classList.add("changing");
  setTimeout(() => {
    element.classList.remove("changing");
  }, 300);
}

// Avanzar a la siguiente combinación
function nextCombination() {
  state.attempts++;

  // Incrementar dígitos
  state.digit3++;

  if (state.digit3 > 9) {
    state.digit3 = 0;
    state.digit2++;
    animateDigitChange(digit2El);

    if (state.digit2 > 9) {
      state.digit2 = 0;
      state.digit1++;
      animateDigitChange(digit1El);

      if (state.digit1 > 9) {
        // Reiniciar al llegar a 9-9-9
        state.digit1 = 0;
        state.digit2 = 0;
        state.digit3 = 0;
        animateDigitChange(digit1El);
        animateDigitChange(digit2El);
      }
    }
  }

  animateDigitChange(digit3El);
  updateDisplay();
  saveState();
}

// Mostrar modal de éxito
function showSuccessModal() {
  const combination = `${state.digit1}-${state.digit2}-${state.digit3}`;
  modalCombination.textContent = combination;
  modalAttempts.textContent = state.attempts;
  modal.classList.add("show");
}

// Cerrar modal
function closeModal() {
  modal.classList.remove("show");
}

// Reiniciar juego
function resetGame() {
  state = {
    digit1: 0,
    digit2: 0,
    digit3: 0,
    attempts: 0,
  };
  updateDisplay();
  saveState();
  closeModal();
}

// Event Listeners
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    nextCombination();
  }
});

successBtn.addEventListener("click", showSuccessModal);
resetBtn.addEventListener("click", resetGame);
closeModalBtn.addEventListener("click", closeModal);
modalResetBtn.addEventListener("click", resetGame);

// Cerrar modal al hacer click fuera
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

// Prevenir scroll con espacio
window.addEventListener("keydown", (e) => {
  if (e.code === "Space" && e.target === document.body) {
    e.preventDefault();
  }
});

// Cargar estado al iniciar
loadState();
