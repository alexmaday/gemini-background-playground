const SVG_SQUARE = `
<svg xmlns="http://w3.org" viewBox="0 0 800 800" width="800" height="800">
  <defs>
    <pattern id="g1" width="50" height="50" patternUnits="userSpaceOnUse">
      <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e2e8f0" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-family="monospace">
    <rect width="800" height="800" fill="#f8fafc"/>
    <rect width="800" height="800" fill="url(#g1)"/>
    <line x1="0" y1="0" x2="800" y2="800" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="8 6"/>
    <line x1="800" y1="0" x2="0" y2="800" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="8 6"/>
    <line x1="0" y1="400" x2="800" y2="400" stroke="#2563eb" stroke-width="2" stroke-opacity="0.35"/>
    <line x1="400" y1="0" x2="400" y2="800" stroke="#e11d48" stroke-width="2" stroke-opacity="0.35"/>
    <rect x="100" y="100" width="600" height="600" fill="none" stroke="#94a3b8" stroke-width="2"/>
    <circle cx="400" cy="400" r="300" fill="none" stroke="#94a3b8" stroke-width="2"/>
    <rect x="200" y="200" width="400" height="400" fill="none" stroke="#64748b" stroke-width="2.5"/>
    <circle cx="400" cy="400" r="200" fill="none" stroke="#64748b" stroke-width="2.5"/>
    <circle cx="400" cy="400" r="44" fill="#fff" fill-opacity="0.88" stroke="#0f172a" stroke-width="3"/>
    <circle cx="400" cy="400" r="10" fill="#0f172a"/>
    <line x1="340" y1="400" x2="460" y2="400" stroke="#2563eb" stroke-width="3"/>
    <line x1="400" y1="340" x2="400" y2="460" stroke="#e11d48" stroke-width="3"/>
    <rect x="352" y="454" width="96" height="24" rx="4" fill="#0f172a"/>
    <text x="400" y="470" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">50% 50%</text>
    <g transform="translate(0,0)">
      <rect x="8" y="8" width="64" height="64" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>
      <circle cx="40" cy="40" r="24" fill="none" stroke="#0f172a" stroke-width="2"/>
      <text x="80" y="28" fill="#0f172a" font-size="14" font-weight="bold">0% 0%</text>
      <text x="80" y="46" fill="#64748b" font-size="12">top left</text>
    </g>
    <g transform="translate(720,0)">
      <rect x="8" y="8" width="64" height="64" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>
      <circle cx="40" cy="40" r="24" fill="none" stroke="#0f172a" stroke-width="2"/>
      <text x="0" y="28" fill="#0f172a" font-size="14" font-weight="bold" text-anchor="end">100% 0%</text>
      <text x="0" y="46" fill="#64748b" font-size="12" text-anchor="end">top right</text>
    </g>
    <g transform="translate(0,720)">
      <rect x="8" y="8" width="64" height="64" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>
      <circle cx="40" cy="40" r="24" fill="none" stroke="#0f172a" stroke-width="2"/>
      <text x="80" y="44" fill="#0f172a" font-size="14" font-weight="bold">0% 100%</text>
      <text x="80" y="62" fill="#64748b" font-size="12">bottom left</text>
    </g>
    <g transform="translate(720,720)">
      <rect x="8" y="8" width="64" height="64" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>
      <circle cx="40" cy="40" r="24" fill="none" stroke="#0f172a" stroke-width="2"/>
      <text x="0" y="44" fill="#0f172a" font-size="14" font-weight="bold" text-anchor="end">100% 100%</text>
      <text x="0" y="62" fill="#64748b" font-size="12" text-anchor="end">bottom right</text>
    </g>
    <line x1="200" y1="0" x2="200" y2="24" stroke="#2563eb" stroke-width="3"/>
    <text x="200" y="40" fill="#2563eb" font-size="13" font-weight="bold" text-anchor="middle">25%</text>
    <line x1="600" y1="0" x2="600" y2="24" stroke="#2563eb" stroke-width="3"/>
    <text x="600" y="40" fill="#2563eb" font-size="13" font-weight="bold" text-anchor="middle">75%</text>
    <line x1="0" y1="200" x2="24" y2="200" stroke="#e11d48" stroke-width="3"/>
    <text x="30" y="205" fill="#e11d48" font-size="13" font-weight="bold">25%</text>
    <line x1="0" y1="600" x2="24" y2="600" stroke="#e11d48" stroke-width="3"/>
    <text x="30" y="605" fill="#e11d48" font-size="13" font-weight="bold">75%</text>
    <polygon points="400,2 386,18 414,18" fill="#e11d48"/>
    <rect x="372" y="22" width="56" height="22" rx="4" fill="#e11d48"/>
    <text x="400" y="37" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">TOP</text>
    <polygon points="400,798 386,782 414,782" fill="#e11d48"/>
    <rect x="364" y="756" width="72" height="22" rx="4" fill="#e11d48"/>
    <text x="400" y="771" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">BOTTOM</text>
    <polygon points="2,400 18,386 18,414" fill="#2563eb"/>
    <rect x="22" y="389" width="52" height="22" rx="4" fill="#2563eb"/>
    <text x="48" y="404" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">LEFT</text>
    <polygon points="798,400 782,386 782,414" fill="#2563eb"/>
    <rect x="720" y="389" width="58" height="22" rx="4" fill="#2563eb"/>
    <text x="749" y="404" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">RIGHT</text>
    <rect x="2" y="2" width="796" height="796" fill="none" stroke="#0f172a" stroke-width="4"/>
  </g>
</svg>`.trim();

const SVG_WIDE = `
<svg xmlns="http://w3.org" viewBox="0 0 1600 900" width="1600" height="900">
  <defs>
    <pattern id="g2" width="50" height="50" patternUnits="userSpaceOnUse">
      <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e2e8f0" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-family="monospace">
    <rect width="1600" height="900" fill="#f8fafc"/>
    <rect width="1600" height="900" fill="url(#g2)"/>
    <line x1="0" y1="0" x2="1600" y2="900" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="10 8"/>
    <line x1="1600" y1="0" x2="0" y2="900" stroke="#cbd5e1" stroke-width="2.5" stroke-dasharray="10 8"/>
    <line x1="0" y1="450" x2="1600" y2="450" stroke="#2563eb" stroke-width="2.5" stroke-opacity="0.35"/>
    <line x1="800" y1="0" x2="800" y2="900" stroke="#e11d48" stroke-width="2.5" stroke-opacity="0.35"/>
    <rect x="450" y="100" width="700" height="700" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
    <circle cx="800" cy="450" r="350" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
    <rect x="575" y="225" width="450" height="450" fill="none" stroke="#64748b" stroke-width="3"/>
    <circle cx="800" cy="450" r="225" fill="none" stroke="#64748b" stroke-width="3"/>
    <circle cx="800" cy="450" r="48" fill="#fff" fill-opacity="0.88" stroke="#0f172a" stroke-width="3"/>
    <circle cx="800" cy="450" r="11" fill="#0f172a"/>
    <line x1="735" y1="450" x2="865" y2="450" stroke="#2563eb" stroke-width="3"/>
    <line x1="800" y1="385" x2="800" y2="515" stroke="#e11d48" stroke-width="3"/>
    <rect x="748" y="508" width="104" height="26" rx="4" fill="#0f172a"/>
    <text x="800" y="526" fill="#fff" font-size="14" font-weight="bold" text-anchor="middle">50% 50%</text>
    <rect x="735" y="362" width="130" height="24" rx="4" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
    <text x="800" y="378" fill="#334155" font-size="13" font-weight="bold" text-anchor="middle">16:9 (1600x900)</text>
    <g transform="translate(0,0)">
      <rect x="10" y="10" width="72" height="72" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>
      <circle cx="46" cy="46" r="26" fill="none" stroke="#0f172a" stroke-width="2"/>
      <text x="92" y="34" fill="#0f172a" font-size="16" font-weight="bold">0% 0%</text>
      <text x="92" y="54" fill="#64748b" font-size="14">top left</text>
    </g>
    <g transform="translate(1508,0)">
      <rect x="10" y="10" width="72" height="72" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>
      <circle cx="46" cy="46" r="26" fill="none" stroke="#0f172a" stroke-width="2"/>
      <text x="0" y="34" fill="#0f172a" font-size="16" font-weight="bold" text-anchor="end">100% 0%</text>
      <text x="0" y="54" fill="#64748b" font-size="14" text-anchor="end">top right</text>
    </g>
    <g transform="translate(0,808)">
      <rect x="10" y="10" width="72" height="72" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>
      <circle cx="46" cy="46" r="26" fill="none" stroke="#0f172a" stroke-width="2"/>
      <text x="92" y="48" fill="#0f172a" font-size="16" font-weight="bold">0% 100%</text>
      <text x="92" y="68" fill="#64748b" font-size="14">bottom left</text>
    </g>
    <g transform="translate(1508,808)">
      <rect x="10" y="10" width="72" height="72" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>
      <circle cx="46" cy="46" r="26" fill="none" stroke="#0f172a" stroke-width="2"/>
      <text x="0" y="48" fill="#0f172a" font-size="16" font-weight="bold" text-anchor="end">100% 100%</text>
      <text x="0" y="68" fill="#64748b" font-size="14" text-anchor="end">bottom right</text>
    </g>
    <line x1="400" y1="0" x2="400" y2="26" stroke="#2563eb" stroke-width="3.5"/>
    <text x="400" y="44" fill="#2563eb" font-size="15" font-weight="bold" text-anchor="middle">25%</text>
    <line x1="1200" y1="0" x2="1200" y2="26" stroke="#2563eb" stroke-width="3.5"/>
    <text x="1200" y="44" fill="#2563eb" font-size="15" font-weight="bold" text-anchor="middle">75%</text>
    <line x1="0" y1="225" x2="26" y2="225" stroke="#e11d48" stroke-width="3.5"/>
    <text x="34" y="230" fill="#e11d48" font-size="15" font-weight="bold">25%</text>
    <line x1="0" y1="675" x2="26" y2="675" stroke="#e11d48" stroke-width="3.5"/>
    <text x="34" y="680" fill="#e11d48" font-size="15" font-weight="bold">75%</text>
    <polygon points="800,2 784,20 816,20" fill="#e11d48"/>
    <rect x="770" y="24" width="60" height="24" rx="4" fill="#e11d48"/>
    <text x="800" y="41" fill="#fff" font-size="14" font-weight="bold" text-anchor="middle">TOP</text>
    <polygon points="800,898 784,880 816,880" fill="#e11d48"/>
    <rect x="762" y="852" width="76" height="24" rx="4" fill="#e11d48"/>
    <text x="800" y="869" fill="#fff" font-size="14" font-weight="bold" text-anchor="middle">BOTTOM</text>
    <polygon points="2,450 20,434 20,466" fill="#2563eb"/>
    <rect x="24" y="438" width="56" height="24" rx="4" fill="#2563eb"/>
    <text x="52" y="455" fill="#fff" font-size="14" font-weight="bold" text-anchor="middle">LEFT</text>
    <polygon points="1598,450 1580,434 1580,466" fill="#2563eb"/>
    <rect x="1514" y="438" width="62" height="24" rx="4" fill="#2563eb"/>
    <text x="1545" y="455" fill="#fff" font-size="14" font-weight="bold" text-anchor="middle">RIGHT</text>
    <rect x="2" y="2" width="1596" height="896" fill="none" stroke="#0f172a" stroke-width="4"/>
  </g>
</svg>`.trim();

function svgToDataUri(svgString) {
  return `url("data:image/svg+xml,${encodeURIComponent(svgString)}")`;
}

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

const squareUri = svgToDataUri(SVG_SQUARE);
const wideUri = svgToDataUri(SVG_WIDE);
let activeSrc = "square";

function updatePreview() {
  const bgSize =
    sizeMode.value === "custom"
      ? sizeW.value + "% " + sizeH.value + "%"
      : sizeMode.value;

  const bgPos = posX.value + "% " + posY.value + "%";
  const bgRepeat = repeatMode.value;

  sizeWVal.textContent = sizeW.value + "%";
  sizeHVal.textContent = sizeH.value + "%";
  posXVal.textContent = posX.value + "%";
  posYVal.textContent = posY.value + "%";

  previewBox.style.backgroundImage =
    activeSrc === "square" ? squareUri : wideUri;
  previewBox.style.backgroundSize = bgSize;
  previewBox.style.backgroundPosition = bgPos;
  previewBox.style.backgroundRepeat = bgRepeat;

  const filename =
    activeSrc === "square"
      ? "registration-test.svg"
      : "registration-test-16x9.svg";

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

[sizeW, sizeH, posX, posY, repeatMode].forEach((el) => {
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
