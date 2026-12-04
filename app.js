const previewBox = document.getElementById("preview-box");
const sizeMode = document.getElementById("size-mode");
const customSizeSliders = document.getElementById("custom-size-sliders");
const sizeW = document.getElementById("size-w");
const sizeH = document.getElementById("size-h");
const sizeWVal = document.getElementById("size-w-val");
const sizeHVal = document.getElementById("size-h-val");
const posX = document.getElementById("pos-x");
const posY = document.getElementById("pos-y");
const posXVal = document.getElementById("pos-x-val");
const posYVal = document.getElementById("pos-y-val");
const repeatMode = document.getElementById("repeat-mode");
const toggleGuide = document.getElementById("toggle-guide");
const cssOutput = document.getElementById("css-output");
const copyBtn = document.getElementById("copy-css");
const presetButtons = document.querySelectorAll(
  "#pos-presets button, #edge-offset-btn",
);

let activeSrc = "square";
let keywordPosition = "center center";

function clearPresetActive() {
  presetButtons.forEach((btn) => btn.classList.remove("active"));
}

function updatePreview() {
  const bgSize =
    sizeMode.value === "custom"
      ? sizeW.value + "% " + sizeH.value + "%"
      : sizeMode.value;

  const bgPos = keywordPosition || posX.value + "% " + posY.value + "%";
  const bgRepeat = repeatMode.value;

  sizeWVal.textContent = sizeW.value + "%";
  sizeHVal.textContent = sizeH.value + "%";
  posXVal.textContent = posX.value + "%";
  posYVal.textContent = posY.value + "%";

  const filename =
    activeSrc === "square"
      ? "registration-test.svg"
      : "registration-test-16x9.svg";

  previewBox.style.backgroundImage = 'url("' + filename + '")';
  previewBox.style.backgroundSize = bgSize;
  previewBox.style.backgroundPosition = bgPos;
  previewBox.style.backgroundRepeat = bgRepeat;

  cssOutput.textContent =
    ".box {\n" +
    '  background-image: url("' +
    filename +
    '");\n' +
    "  background-size: " +
    bgSize +
    ";\n" +
    "  background-position: " +
    bgPos +
    ";\n" +
    "  background-repeat: " +
    bgRepeat +
    ";\n" +
    "}";
}

// 3x3 keyword grid + 4-value edge offset preset
presetButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    clearPresetActive();
    btn.classList.add("active");
    keywordPosition = btn.dataset.pos;

    if (btn.dataset.x !== undefined && btn.dataset.y !== undefined) {
      posX.value = btn.dataset.x;
      posY.value = btn.dataset.y;
    }
    updatePreview();
  });
});

// Dragging X/Y sliders switches back to explicit percentage values
[posX, posY].forEach((slider) => {
  slider.addEventListener("input", () => {
    keywordPosition = null;
    clearPresetActive();
    updatePreview();
  });
});

document.querySelectorAll("#src-buttons button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector("#src-buttons .active").classList.remove("active");
    btn.classList.add("active");
    activeSrc = btn.dataset.src;
    updatePreview();
  });
});

document.querySelectorAll("#box-buttons button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector("#box-buttons .active").classList.remove("active");
    btn.classList.add("active");
    previewBox.style.aspectRatio = btn.dataset.ratio;
    previewBox.style.maxWidth = btn.dataset.maxw + "px";
  });
});

sizeMode.addEventListener("change", () => {
  customSizeSliders.classList.toggle("hidden", sizeMode.value !== "custom");
  updatePreview();
});

[sizeW, sizeH, repeatMode].forEach((el) => {
  el.addEventListener("input", updatePreview);
});

toggleGuide.addEventListener("change", () => {
  previewBox.classList.toggle("show-guide", toggleGuide.checked);
});

copyBtn.addEventListener("click", async () => {
  await navigator.clipboard.writeText(cssOutput.textContent);
  copyBtn.textContent = "Copied!";
  setTimeout(() => (copyBtn.textContent = "Copy CSS"), 1400);
});

updatePreview();
