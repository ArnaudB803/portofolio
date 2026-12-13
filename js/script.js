const jaarElementen = document.querySelectorAll("[data-year]");
const huidigJaar = String(new Date().getFullYear());

for (const element of jaarElementen) {
  element.textContent = huidigJaar;
}

const submenuContainer = document.querySelector("[data-portfolio-submenu]");

async function haalProjectenOp() {
  const paden = ["projecten.json", "projecten.json"];

  for (const pad of paden) {
    try {
      const response = await fetch(pad);
      if (response.ok) {
        return await response.json();
      }
    } catch {
      continue;
    }
  }

  throw new Error("Geen geldig projecten.json gevonden");
}

async function vulPortfolioSubmenu() {
  if (!submenuContainer) {
    return;
  }

  try {
    const projecten = await haalProjectenOp();
    const huidigePagina = window.location.pathname.split("/").pop() || "index.html";

    submenuContainer.textContent = "";

    for (const project of projecten) {
      const li = document.createElement("li");
      const a = document.createElement("a");

      a.href = project.url;
      a.textContent = project.titel;
      a.className =
        "block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-secondary dark:hover:text-teal-400 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700";

      if (huidigePagina === project.url) {
        a.setAttribute("aria-current", "page");
        a.classList.add("font-semibold", "text-secondary", "dark:text-teal-400");
      }

      li.appendChild(a);
      submenuContainer.appendChild(li);
    }
  } catch (fout) {
    console.error(fout);
    submenuContainer.textContent = "";
    const li = document.createElement("li");
    li.className = "px-4 py-2 text-sm text-gray-500 dark:text-gray-400";
    li.textContent = "Projecten niet beschikbaar";
    submenuContainer.appendChild(li);
  }
}

vulPortfolioSubmenu();