// Project cards.
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

const ICON = (id) => `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${id}"/></svg>`;

const linkButton = (href, icon, label, aria) =>
  `<a class="card-link" href="${esc(href)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(aria)}">${ICON(icon)}${label}</a>`;

const grid = document.getElementById("projects");

projectData.forEach((p) => {
  const links = [
    p.github && linkButton(p.github, "i-github", "Code", `${p.title}: source code on GitHub`),
    p.ytlink && linkButton(p.ytlink, "i-youtube", "Demo", `${p.title}: video on YouTube`),
  ].filter(Boolean).join("");

  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    <div class="card-bg" aria-hidden="true"></div>
    <div class="card-body">
      <div class="card-head">
        <p class="card-kind">${esc(p.kind)}</p>
        ${p.badge ? `<span class="card-badge">${esc(p.badge)}</span>` : ""}
      </div>
      <h3 class="card-title">${esc(p.title)}</h3>
      <p class="card-text">${esc(p.text)}</p>
      <ul class="card-stack">${p.stack.split(",").map((s) => `<li>${esc(s.trim())}</li>`).join("")}</ul>
      ${links ? `<div class="card-links">${links}</div>` : ""}
    </div>`;
  grid.appendChild(card);

  // Becomes an image card only if an image is set AND the file actually loads
  if (p.image) {
    const url = new URL(p.image, document.baseURI).href;
    const im = new Image();
    im.onload = () => {
      card.style.setProperty("--img", `url(${JSON.stringify(url)})`);
      card.classList.add("has-img");
    };
    im.onerror = () => console.warn(`Project image not found: ${url}`);
    im.src = url;
  }
});