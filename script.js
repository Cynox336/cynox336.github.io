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

const viewer = document.createElement("dialog");
viewer.className = "viewer";
viewer.innerHTML = `
  <button class="viewer-close" type="button">Cerrar</button>
  <div class="viewer-pane" tabindex="0" role="group" aria-label="Foto ampliada"><img alt=""></div>
  <div class="viewer-bar">
    <button class="viewer-prev" type="button" aria-label="Foto anterior">←</button>
    <p aria-live="polite"><strong></strong> <span></span></p>
    <button class="viewer-next" type="button" aria-label="Foto siguiente">→</button>
  </div>`;
document.body.append(viewer);

const viewerPane = viewer.querySelector(".viewer-pane");
const viewerImage = viewer.querySelector("img");
let viewerThumbs = [];
let viewerIndex = 0;

function showPhoto(index) {
  viewerIndex = (index + viewerThumbs.length) % viewerThumbs.length;
  const thumb = viewerThumbs[viewerIndex];
  thumb.click();
  viewerImage.src = thumb.dataset.full;
  viewerImage.alt = thumb.dataset.alt;
  viewer.querySelector("strong").textContent = thumb.querySelector("img").alt;
  viewer.querySelector("span").textContent = `${viewerIndex + 1} de ${viewerThumbs.length}`;
  viewerPane.scrollTo(0, 0);
}

document.querySelectorAll(".project").forEach(project => {
  const image = project.querySelector(".shot img");
  const button = document.createElement("button");
  button.className = "zoom";
  button.type = "button";
  button.setAttribute("aria-label", `Ampliar fotos de ${project.querySelector("h3").textContent}`);
  image.replaceWith(button);
  button.append(image);
  button.insertAdjacentHTML("beforeend", '<span class="zoom-hint" aria-hidden="true">Ampliar</span>');
  button.addEventListener("click", () => {
    viewerThumbs = [...project.querySelectorAll(".thumb")];
    showPhoto(viewerThumbs.findIndex(t => t.getAttribute("aria-pressed") === "true"));
    viewer.showModal();
    viewerPane.scrollTo(0, 0);
  });
});

viewer.querySelector(".viewer-prev").addEventListener("click", () => showPhoto(viewerIndex - 1));
viewer.querySelector(".viewer-next").addEventListener("click", () => showPhoto(viewerIndex + 1));
viewer.querySelector(".viewer-close").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", event => {
  if (event.target === viewer || event.target === viewerPane) viewer.close();
});
viewer.addEventListener("keydown", event => {
  const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!step) return;
  if (event.target === viewerPane && viewerPane.scrollWidth > viewerPane.clientWidth) return;
  event.preventDefault();
  showPhoto(viewerIndex + step);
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
