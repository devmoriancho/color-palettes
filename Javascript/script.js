const generateBtn = document.getElementById("generate-btn");
const paletteContainer = document.getElementById("palette-container");

const hexCharacters = "0123456789ABCDEF";

function generateRandomColor() {
  let hexCode = "#";
  for (let i = 0; i < 6; i++) {
    const randomIndex = Math.random() * 16;
    const cleanIndex = Math.floor(randomIndex);
    hexCode += hexCharacters[cleanIndex];
  }
  return hexCode;
}

function generatePalette() {
  const existingCards = document.querySelectorAll(".color-card");

  if (existingCards.length === 0) {
    for (let i = 0; i < 5; i++) {
      const randomColor = generateRandomColor();
      const card = document.createElement("section");
      card.className = "color-card";
      card.style.backgroundColor = randomColor;
      card.innerHTML = `
        <div class="card-footer">
          <output class="hex-code">${randomColor}</output>
          <div class="footer-controls">
            <button class="lock-btn" aria-label="Lock Color">
              <i class="fas fa-lock-open" aria-hidden="true"></i>
            </button>
            <button class="copy-btn" aria-label="Copy code to Clipboard">
              <i class="far fa-copy" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      `;
      paletteContainer.appendChild(card);
    }
    return;
  }

  existingCards.forEach(function (card) {
    if (card.classList.contains("locked")) {
      return;
    }
    const freshColor = generateRandomColor();
    card.style.backgroundColor = freshColor;
    const hexText = card.querySelector(".hex-code");
    hexText.textContent = freshColor;
  });
}

generatePalette();

generateBtn.addEventListener("click", generatePalette);

window.addEventListener("keydown", function (event) {
  if (event.code === "Space") {
    event.preventDefault();
    generatePalette();
  }
});

paletteContainer.addEventListener("click", function (event) {
  const lockBtn = event.target.closest(".lock-btn");

  if (lockBtn) {
    const card = lockBtn.closest(".color-card");
    const icon = lockBtn.querySelector("i");

    card.classList.toggle("locked");

    if (card.classList.contains("locked")) {
      icon.className = "fas fa-lock";
    } else {
      icon.className = "fas fa-lock-open";
    }
    return;
  }

  const clickedCard = event.target.closest(".color-card");
  if (!clickedCard) return;

  const hexTextElement = clickedCard.querySelector(".hex-code");
  const hexColor = hexTextElement.textContent;

  if (hexColor === "COPIED") return;

  navigator.clipboard.writeText(hexColor).then(function () {
    hexTextElement.textContent = "COPIED";
    setTimeout(function () {
      hexTextElement.textContent = hexColor;
    }, 1000);
  });
});
