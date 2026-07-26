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
  paletteContainer.innerHTML = "";

  for (let i = 0; i < 5; i++) {
    const randomColor = generateRandomColor();

    const card = document.createElement("section");
    card.className = "color-card";
    card.style.backgroundColor = randomColor;

    card.innerHTML = `
      <div class="card-footer">
        <output class="hex-code">${randomColor}</output>
        <button>
          <i class="far fa-copy" aria-hidden="true"></i>
        </button>
      </div>
    `;

    paletteContainer.appendChild(card);
  }
}

generatePalette();

generateBtn.addEventListener("click", generatePalette);

paletteContainer.addEventListener("click", function (event) {
  const clickedCard = event.target.closest(".color-card");

  if (!clickedCard) return;

  const hexTextElement = clickedCard.querySelector(".hex-code");
  const hexColor = hexTextElement.textContent;

  navigator.clipboard.writeText(hexColor).then(function () {
    hexTextElement.textContent = "COPIED";

    setTimeout(function () {
      hexTextElement.textContent = hexColor;
    }, 1000);
  });
});

window.addEventListener("keydown", function (event) {
  if (event.code === "Space") {
    event.preventDefault();
    generatePalette();
  }
});
