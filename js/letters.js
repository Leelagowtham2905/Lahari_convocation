/**
 * THE LAHARI DOSSIER — Letters, Witness Cards & Final Verdict Effects
 * -------------------------------------------------------------------
 */

export function initEnvelopeTriggers() {
  document.querySelectorAll("[data-open-envelope]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const containerId = btn.getAttribute("data-open-envelope");
      const container = document.getElementById(containerId);
      if (!container) return;
      container.classList.add("is-open");
      const unfolded = container.querySelector(".letter-unfolded");
      if (unfolded) {
        unfolded.setAttribute("aria-hidden", "false");
      }
    });
  });
}

export function renderWitnessCards(witnesses) {
  const grid = document.getElementById("witnessGrid");
  if (!grid) return;

  grid.innerHTML = "";
  witnesses.forEach((w) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "witness-card";
    card.setAttribute("aria-label", `${w.witnessNo} ${w.name} — click to read statement`);

    const photoHtml = w.photo
      ? `<img src="${w.photo}" alt="${w.name}" loading="lazy" />`
      : `<div class="placeholder-photo">ADD FRIEND PHOTO<br/><small>Edit js/data.js</small></div>`;

    card.innerHTML = `
      <div class="witness-card-inner">
        <div class="witness-face front">
          <span class="legal-tag">${w.witnessNo}</span>
          <div class="witness-photo-box">${photoHtml}</div>
          <h3 class="witness-name">${w.name}</h3>
          <span class="flip-back-hint">Tap to read note →</span>
        </div>
        <div class="witness-face back">
          <div>
            <span class="legal-tag">${w.witnessNo} • LINER NOTE</span>
            <p class="witness-statement-text">${w.statement}</p>
          </div>
          <div class="witness-signature">${w.signature}</div>
        </div>
      </div>
    `;

    card.addEventListener("click", () => {
      card.classList.toggle("is-flipped");
    });

    grid.appendChild(card);
  });
}

export function triggerVerdictCelebration() {
  const stamp = document.getElementById("approvedStamp");
  if (stamp) {
    stamp.classList.remove("is-stamped");
    // Force reflow so animation replays cleanly if revisited
    void stamp.offsetWidth;
    stamp.classList.add("is-stamped");
  }

  const canvas = document.getElementById("confettiCanvas");
  if (!canvas) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  canvas.width = canvas.offsetWidth || 700;
  canvas.height = canvas.offsetHeight || 500;

  const colors = ["#D9C58F", "#8C414B", "#E8C8C0", "#8B9A84", "#583B32"];
  const pieces = Array.from({ length: 48 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height * 0.5,
    w: 6 + Math.random() * 6,
    h: 4 + Math.random() * 4,
    vy: 1.4 + Math.random() * 2.2,
    vx: (Math.random() - 0.5) * 1.2,
    rot: Math.random() * Math.PI * 2,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));

  let frame = 0;
  function draw() {
    frame += 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += 0.04;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    if (frame < 180) {
      requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  requestAnimationFrame(draw);
}

export function initForeverButton() {
  const btn = document.getElementById("keepForeverBtn");
  const toast = document.getElementById("foreverToast");
  if (!btn || !toast) return;

  btn.addEventListener("click", () => {
    toast.textContent = "Saved in your heart forever — Congratulations, Advocate Vennam Lahari ♥";
  });
}
