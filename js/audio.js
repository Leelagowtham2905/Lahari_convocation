/**
 * THE LAHARI DOSSIER — Audio Manager
 * -----------------------------------
 * Optional background music & page-turn sound effects.
 * Never autoplays before user interaction; fails gracefully if audio files are absent.
 */

export function createAudioManager() {
  let isEnabled = false;
  let bgAudio = null;
  let pageAudio = null;

  const toggleBtn = document.getElementById("audioToggleBtn");
  const audioLabel = document.getElementById("audioLabel");

  function initAudioObjects() {
    if (!bgAudio) {
      bgAudio = new Audio("assets/audio/ambient-keepsake.mp3");
      bgAudio.loop = true;
      bgAudio.volume = 0.25;
      bgAudio.addEventListener("error", () => {
        bgAudio = null;
      });
    }
    if (!pageAudio) {
      pageAudio = new Audio("assets/audio/page-turn.mp3");
      pageAudio.volume = 0.35;
      pageAudio.addEventListener("error", () => {
        pageAudio = null;
      });
    }
  }

  function updateUI() {
    if (!toggleBtn || !audioLabel) return;
    toggleBtn.setAttribute("aria-pressed", String(isEnabled));
    audioLabel.textContent = isEnabled ? "Sound On" : "Sound Off";
  }

  function toggle() {
    initAudioObjects();
    isEnabled = !isEnabled;
    if (isEnabled && bgAudio) {
      bgAudio.play().catch(() => {
        // Missing file or browser restriction — fail gracefully
      });
    } else if (bgAudio) {
      bgAudio.pause();
    }
    updateUI();
  }

  function playPageTurn() {
    if (!isEnabled) return;
    initAudioObjects();
    if (pageAudio) {
      pageAudio.currentTime = 0;
      pageAudio.play().catch(() => {});
    }
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", toggle);
  }

  updateUI();

  return {
    playPageTurn,
    isEnabled: () => isEnabled,
  };
}
