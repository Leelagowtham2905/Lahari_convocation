/**
 * THE LAHARI DOSSIER — Investigation Memory Board (Scene 3)
 * ---------------------------------------------------------
 * Renders 10 Polaroid exhibits on the corkboard, handles click-to-flip,
 * and progressively draws the red "LAHARI" SVG threads as exhibits are examined.
 */

export function initMemoryBoard(photos) {
  const grid = document.getElementById("polaroidBoardGrid");
  const svg = document.getElementById("lahariThreadSvg");
  const countText = document.getElementById("threadCountText");

  if (!grid || !svg) return;

  const threadPaths = Array.from(svg.querySelectorAll(".thread-path"));
  const threadDots = Array.from(svg.querySelectorAll(".thread-dot"));
  const examinedIds = new Set();

  // Initialize SVG stroke-dasharray / stroke-dashoffset
  threadPaths.forEach((path) => {
    const length = path.getTotalLength ? path.getTotalLength() : 200;
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;
    path.dataset.length = String(length);
  });

  function updateThreads() {
    const total = photos.length;
    const count = examinedIds.size;
    if (countText) {
      countText.textContent = `${count} / ${total} Exhibits Examined`;
    }

    const ratio = total > 0 ? count / total : 0;
    const pathsToReveal = Math.ceil(ratio * threadPaths.length);
    const dotsToLight = Math.ceil(ratio * threadDots.length);

    threadPaths.forEach((path, idx) => {
      const len = Number(path.dataset.length || 200);
      if (idx < pathsToReveal) {
        path.style.strokeDashoffset = "0";
      } else {
        path.style.strokeDashoffset = `${len}`;
      }
    });

    threadDots.forEach((dot, idx) => {
      dot.classList.toggle("is-lit", idx < dotsToLight);
    });
  }

  // Render Pastel Scrapbook Journal Spreads
  grid.innerHTML = "";
  photos.forEach((item) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "journal-spread-card";
    card.setAttribute("aria-label", `${item.title} — tap to connect thread`);

    const imgHtml = item.src
      ? `<img src="${item.src}" alt="${item.title}" loading="lazy" />`
      : `<div class="placeholder-photo">PHOTO PLACEHOLDER<br/><small>Edit js/data.js</small></div>`;

    card.innerHTML = `
      <div class="journal-photo-side">
        <span class="tape-strip" aria-hidden="true"></span>
        <div class="polaroid-img-box">${imgHtml}</div>
        <div class="polaroid-meta">
          <span class="polaroid-title">${item.title}</span>
          <span class="polaroid-date">${item.date}</span>
        </div>
      </div>
      <div class="journal-note-side">
        <span class="postage-stamp">${item.trackLabel || "MEMORY"}</span>
        <p class="journal-entry-text">${item.caption}</p>
        <span class="journal-tap-badge">Tap to connect thread ✦</span>
      </div>
    `;

    card.addEventListener("click", () => {
      card.classList.add("is-examined");
      examinedIds.add(item.id);
      updateThreads();
    });

    grid.appendChild(card);
  });

  updateThreads();
}
