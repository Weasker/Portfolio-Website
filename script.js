
const headerColors = [
  "#0f172a", // very dark navy
  "#1e293b", // slate blue
  "#3b0764", // deep purple
  "#4c0519", // dark wine red
  "#052e16", // deep forest green
  "#1f2937", // dark charcoal blue
  "#2a0a0a", // dark blood red
  "#102a43", // dark steel blue
  "#2f1b0c", // dark brown
  "#0b3c49", // deep teal
  "#2d1b69", // dark indigo
  "#3a0f2e"  // dark magenta
];

const bodyColors = [
  "#e5e7eb", // light gray
  "#d1d5db", // cool gray
  "#f1f5f9", // very light slate
  "#e6dfcf", // warm beige
  "#d8e2dc", // soft mint
  "#eae4e9", // dusty rose
  "#e9edc9", // soft olive
  "#dde5b6", // muted green
  "#f0ead2", // parchment
  "#e7ecef", // pale blue-gray
  "#e3dac9", // light tan
  "#e4efe7",  // soft sage
  "#dab775"
];

function randomHeaderColor () {
    const randomIndex = Math.floor(Math.random() * headerColors.length);
    const color = headerColors[randomIndex]

    document.querySelector("header").style.backgroundColor = color;
    document.querySelector(".dropdown").style.backgroundColor = color;

}

function randomBodyColor () {
    const randomIndex = Math.floor(Math.random() * bodyColors.length);
    const color = bodyColors[randomIndex]

    document.querySelector("body").style.backgroundColor = color;
}

document.getElementById("header-color-btn").onclick = randomHeaderColor;
document.getElementById("body-color-btn").onclick = randomBodyColor;