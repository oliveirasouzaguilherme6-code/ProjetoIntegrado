const themeToggle = document.getElementById("themeToggle");
const ageGate = document.getElementById("ageGate");
const ageInput = document.getElementById("ageInput");
const ageButton = document.getElementById("ageButton");
const ageMessage = document.getElementById("ageMessage");

const savedTheme = localStorage.getItem("duckTheme");

if (savedTheme === "light") {
  document.body.classList.add("light-theme");
  if (themeToggle) {
    themeToggle.textContent = "☀";
  }
} else {
  if (themeToggle) {
    themeToggle.textContent = "☾";
  }
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");
    themeToggle.textContent = isLight ? "☀" : "☾";

    localStorage.setItem("duckTheme", isLight ? "light" : "dark");
  });
}

const ageVerified = sessionStorage.getItem("duckAgeVerified");

if (ageVerified === "true" && ageGate) {
  ageGate.classList.add("hidden");
}

if (ageButton && ageInput && ageGate) {
  ageButton.addEventListener("click", () => {
    const ageValue = Number(ageInput.value);

    if (!ageInput.value || isNaN(ageValue)) {
      ageMessage.textContent = "Digite uma idade válida.";
      return;
    }

    if (ageValue >= 12) {
      sessionStorage.setItem("duckAgeVerified", "true");
      ageGate.classList.add("hidden");
    } else {
      ageMessage.textContent = "Acesso permitido apenas para maiores de 12 anos.";
    }
  });
}