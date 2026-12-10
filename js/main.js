// Page behaviour: portrait and project cards.
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");


const ICON = {
  github: '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-github"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-youtube"/></svg>',
};

const link = (href, type, label, aria) =>
  `<a class="card-link" href="${esc(href)}" target="_blank" rel="noreferrer" aria-label="${esc(aria)}">${ICON[type]}${label}</a>`;

const grid = document.getElementById("projects");

projectData.forEach((p) => {
  const links = [
    p.github && link(p.github, "github", "Code", `${p.title}: source code on GitHub`),
    p.ytlink && link(p.ytlink, "youtube", "Demo", `${p.title}: video on YouTube`),
  ].filter(Boolean).join("");

  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    <div class="card-bg" aria-hidden="true"></div>
    <div class="card-body">
      <p class="card-kind">${esc(p.kind)}</p>
      <h3 class="card-title">${esc(p.title)}</h3>
      <p class="card-text">${esc(p.text)}</p>
      <ul class="card-stack">${p.stack.split(",").map((s) => `<li>${esc(s.trim())}</li>`).join("")}</ul>
      ${links ? `<div class="card-links">${links}</div>` : ""}
    </div>`;
  grid.appendChild(card);

  // Image card only if an image is set AND the file actually loads
  if (p.image) {
    const im = new Image();
    const imageUrl = new URL(p.image, document.baseURI).href;
    im.onload = () => {
      card.style.setProperty("--img", `url(${JSON.stringify(imageUrl)})`);
      card.classList.add("has-img");
    };
    im.onerror = () => console.error(`Unable to load project image: ${imageUrl}`);
    im.src = imageUrl;
  }
});