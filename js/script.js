const jaarElementen = document.querySelectorAll("[data-year]");
const huidigJaar = String(new Date().getFullYear());

for (const element of jaarElementen) {
  element.textContent = huidigJaar;
}