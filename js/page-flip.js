/**
 * THE LAHARI DOSSIER — 3D Page-Flip Engine
 * -----------------------------------------
 * Manages transitions between Scene 0 (Cover) and Scenes 1..7 (Book Pages).
 * Locks navigation during transitions to prevent animation conflicts.
 */

const SCENE_LABELS = [
  "CASE COVER",
  "OPENING STATEMENT",
  "UNDER INVESTIGATION",
  "HER FAMILY",
  "HER SISTER",
  "WITNESS STATEMENTS",
  "THE FINAL VERDICT",
  "BROTHER'S LETTER",
];

export function createPageFlipEngine({ audio, onSceneEnter }) {
  let currentScene = 0;
  let isTransitioning = false;
  const totalScenes = 8; // 0..7

  const coverScene = document.getElementById("scene-0");
  const caseFileWrapper = document.getElementById("caseFileWrapper");
  const bookShell = document.getElementById("bookShell");
  const bookNav = document.getElementById("bookNav");
  const pageCounter = document.getElementById("pageCounter");
  const progressBar = document.getElementById("progressBar");
  const progressFill = document.getElementById("progressFill");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const navDots = document.getElementById("navDots");

  // Build progress dots for scenes 1..7
  if (navDots) {
    navDots.innerHTML = "";
    for (let i = 1; i < totalScenes; i += 1) {
      const dot = document.createElement("span");
      dot.className = "nav-dot";
      dot.dataset.dot = String(i);
      navDots.appendChild(dot);
    }
  }

  function updateChrome(index) {
    if (pageCounter) {
      pageCounter.textContent =
        index === 0 ? SCENE_LABELS[0] : `PAGE ${index} / ${totalScenes - 1} • ${SCENE_LABELS[index]}`;
    }
    const pct = Math.round((index / (totalScenes - 1)) * 100);
    if (progressFill) progressFill.style.width = `${pct}%`;
    if (progressBar) progressBar.setAttribute("aria-valuenow", String(index));

    if (prevBtn) prevBtn.disabled = index <= 1;
    if (nextBtn) nextBtn.disabled = index >= totalScenes - 1;

    if (navDots) {
      navDots.querySelectorAll(".nav-dot").forEach((dot) => {
        dot.classList.toggle("active", Number(dot.dataset.dot) === index);
      });
    }
  }

  function openCaseFile() {
    if (isTransitioning || currentScene !== 0) return;
    isTransitioning = true;
    audio.playPageTurn();

    if (caseFileWrapper) {
      caseFileWrapper.classList.add("is-opening");
    }

    setTimeout(() => {
      if (coverScene) coverScene.classList.remove("active");
      if (bookShell) {
        bookShell.classList.remove("hidden");
        bookShell.setAttribute("aria-hidden", "false");
      }
      if (bookNav) bookNav.classList.remove("hidden");

      const firstPage = document.getElementById("scene-1");
      if (firstPage) firstPage.classList.add("active");

      currentScene = 1;
      updateChrome(1);
      isTransitioning = false;
      if (onSceneEnter) onSceneEnter(1);
    }, 900);
  }

  function goToCover() {
    if (isTransitioning || currentScene === 0) return;
    isTransitioning = true;

    const activePage = document.getElementById(`scene-${currentScene}`);
    if (activePage) activePage.classList.remove("active");

    if (bookShell) {
      bookShell.classList.add("hidden");
      bookShell.setAttribute("aria-hidden", "true");
    }
    if (bookNav) bookNav.classList.add("hidden");

    if (caseFileWrapper) caseFileWrapper.classList.remove("is-opening");
    if (coverScene) coverScene.classList.add("active");

    currentScene = 0;
    updateChrome(0);
    isTransitioning = false;
  }

  function goToScene(targetIndex) {
    if (isTransitioning) return;
    if (targetIndex < 1 || targetIndex >= totalScenes || targetIndex === currentScene) return;

    isTransitioning = true;
    audio.playPageTurn();

    const direction = targetIndex > currentScene ? "next" : "prev";
    const outgoing = document.getElementById(`scene-${currentScene}`);
    const incoming = document.getElementById(`scene-${targetIndex}`);

    if (outgoing) {
      outgoing.classList.remove("active");
      outgoing.classList.add(direction === "next" ? "flip-out-next" : "flip-out-prev");
    }
    if (incoming) {
      incoming.classList.add("active");
    }

    setTimeout(() => {
      if (outgoing) {
        outgoing.classList.remove("flip-out-next", "flip-out-prev");
      }
      currentScene = targetIndex;
      updateChrome(currentScene);
      isTransitioning = false;
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (onSceneEnter) onSceneEnter(currentScene);
    }, 520);
  }

  function next() {
    if (currentScene === 0) {
      openCaseFile();
    } else {
      goToScene(currentScene + 1);
    }
  }

  function prev() {
    if (currentScene > 1) {
      goToScene(currentScene - 1);
    }
  }

  updateChrome(0);

  return {
    openCaseFile,
    goToCover,
    goToScene,
    next,
    prev,
    getCurrentScene: () => currentScene,
    isBusy: () => isTransitioning,
  };
}
