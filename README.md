# Jonathan Ruiz - Front-End Developer Portfolio

Personal portfolio website built with clean, accessible, semantic HTML5, modern CSS, and vanilla JavaScript (no build step or external dependencies required). Designed to be hosted on GitHub Pages.

**Live site:** [cynox336.github.io](https://cynox336.github.io)

---

## 🚀 Overview

- **Lightweight & Fast:** Pure HTML, CSS, and vanilla JS with zero dependencies.
- **Responsive Design:** Optimized for mobile, tablet, and desktop screens with CSS Grid and Flexbox.
- **Dark Mode:** Supports automatic system preference (`prefers-color-scheme`) and manual toggle with `localStorage` persistence.
- **Accessibility (a11y):** ARIA landmarks, focus-visible states, AA color contrast, and semantic markup.
- **Project Showcase:** Featured project with live demo and an image gallery per project.

---

## 📁 Project Structure

```text
portfolio/
├── index.html              # Main HTML document
├── styles.css              # Global styles and responsive layout
├── script.js               # Theme toggle and gallery logic
├── README.md               # Repository documentation
└── src/
    ├── cv/                 # Resume / CV PDF files and cv.html, the source of the current PDF
    └── img/                # Project screenshots and thumbnails (.webp), sharing image (og.png)
```

---

## 🖼️ Media & Asset Guidelines

- **Screenshots:** Placed in `src/img/`. Recommended format is `.webp` with `-thumb.webp` companion thumbnails for fast loading.
- **CV / Resume:** Edit `src/cv/cv.html`, then print it to PDF as `src/cv/CV_Jonathan_Ruiz_Front_End_Junior.pdf`.

---

## 🛠️ Local Development

Simply open `index.html` in your browser, or run a lightweight local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (via npx serve)
npx serve
```

Then visit `http://localhost:8000`.

---

## 📄 License

This project is open source and available under the MIT License.
