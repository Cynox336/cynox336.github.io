"use strict";

document.querySelectorAll(".thumb").forEach(thumb => {
  thumb.addEventListener("click", () => {
    const project = thumb.closest(".project");
    const main = project.querySelector(".shot img");
    main.src = thumb.dataset.full;
    main.alt = thumb.dataset.alt;
    project.querySelectorAll(".thumb").forEach(t => t.setAttribute("aria-pressed", String(t === thumb)));
  });
});

const root = document.documentElement;
const themeButton = document.getElementById("theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  root.dataset.theme = theme;
  themeButton.textContent = theme === "dark" ? "Modo claro" : "Modo oscuro";
  if (themeMeta) themeMeta.content = theme === "dark" ? "#0E1524" : "#14284B";
}
applyTheme(root.dataset.theme || "light");
themeButton.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try {
    localStorage.setItem("theme", next);
    localStorage.setItem("tema", next);
  } catch (e) {}
});
