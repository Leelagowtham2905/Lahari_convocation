/**
 * THE LAHARI DOSSIER — Navigation Controller
 * ------------------------------------------
 * Connects buttons, keyboard arrow keys, and mobile swipe gestures
 * to the 3D page-flip engine.
 */

export function initNavigation(pageFlip) {
  const openCaseBtn = document.getElementById("openCaseBtn");
  const homeBtn = document.getElementById("homeBtn");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  if (openCaseBtn) {
    openCaseBtn.addEventListener("click", () => pageFlip.openCaseFile());
  }

  if (homeBtn) {
    homeBtn.addEventListener("click", () => pageFlip.goToCover());
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => pageFlip.prev());
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => pageFlip.next());
  }

  // Inline "TURN THE PAGE" buttons
  document.querySelectorAll("[data-next]").forEach((btn) => {
    btn.addEventListener("click", () => pageFlip.next());
  });

  // Keyboard arrow navigation
  document.addEventListener("keydown", (e) => {
    if (pageFlip.isBusy()) return;
    if (e.key === "ArrowRight") {
      pageFlip.next();
    } else if (e.key === "ArrowLeft") {
      pageFlip.prev();
    }
  });

  // Mobile swipe navigation
  let touchStartX = 0;
  let touchStartY = 0;

  document.addEventListener(
    "touchstart",
    (e) => {
      if (e.changedTouches.length > 0) {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
      }
    },
    { passive: true }
  );

  document.addEventListener(
    "touchend",
    (e) => {
      if (pageFlip.isBusy() || pageFlip.getCurrentScene() === 0) return;
      if (e.changedTouches.length === 0) return;

      const dx = e.changedTouches[0].screenX - touchStartX;
      const dy = e.changedTouches[0].screenY - touchStartY;

      // Only trigger horizontal swipe if it's clearly horizontal
      if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (dx < 0) {
          pageFlip.next();
        } else {
          pageFlip.prev();
        }
      }
    },
    { passive: true }
  );
}
