const opslagSleutel = "modus";
const rootElement = document.documentElement;
const schakelKnoppen = document.querySelectorAll("[data-theme-toggle]");

function pasThemaToe(isDonker) {
  rootElement.classList.toggle("dark", isDonker);

  for (const knop of schakelKnoppen) {
    knop.textContent = isDonker ? "Lichte modus" : "Donkere modus";
    knop.setAttribute("aria-pressed", String(isDonker));
  }
}

function bepaalStartThema() {
  const bewaardeKeuze = localStorage.getItem(opslagSleutel);
  if (bewaardeKeuze === "donker") {
    return true;
  }
  if (bewaardeKeuze === "licht") {
    return false;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

let isDonkerActief = bepaalStartThema();
pasThemaToe(isDonkerActief);

for (const knop of schakelKnoppen) {
  knop.addEventListener("click", () => {
    isDonkerActief = !isDonkerActief;
    localStorage.setItem(opslagSleutel, isDonkerActief ? "donker" : "licht");
    pasThemaToe(isDonkerActief);
  });
}

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
  if (!localStorage.getItem(opslagSleutel)) {
    isDonkerActief = event.matches;
    pasThemaToe(isDonkerActief);
  }
});