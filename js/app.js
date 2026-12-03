/**
 * THE LAHARI DOSSIER — Main Application Entry
 * -------------------------------------------
 * Hydrates all scenes from js/data.js and wires up modules.
 */

import { DOSSIER_DATA } from "./data.js";
import { createAudioManager } from "./audio.js";
import { createPageFlipEngine } from "./page-flip.js";
import { initNavigation } from "./navigation.js";
import { initMemoryBoard } from "./memory-board.js";
import {
  initEnvelopeTriggers,
  renderWitnessCards,
  triggerVerdictCelebration,
  initForeverButton,
} from "./letters.js";
import { initTranslator } from "./translator.js";

function populateParagraphs(containerId, paragraphs) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = paragraphs.map((p) => `<p>${p}</p>`).join("");
}

function hydrateContent() {
  const { opening, family, sister, verdict, brotherLetter } = DOSSIER_DATA;

  // Scene 2: Opening Statement
  const openingHeading = document.getElementById("openingHeading");
  const openingMessage = document.getElementById("openingMessage");
  const openingPhoto = document.getElementById("openingPhoto");
  const openingPhotoCaption = document.getElementById("openingPhotoCaption");

  if (openingHeading) openingHeading.textContent = opening.heading;
  if (openingMessage) openingMessage.textContent = opening.message;
  if (openingPhoto) openingPhoto.src = opening.photo;
  if (openingPhotoCaption) openingPhotoCaption.textContent = opening.photoCaption;

  // Scene 4: Family
  const familyHeading = document.getElementById("familyHeading");
  const familySubheading = document.getElementById("familySubheading");
  const familyMainPhoto = document.getElementById("familyMainPhoto");
  const familyMiniRow = document.getElementById("familyMiniRow");
  const familyLetterGreeting = document.getElementById("familyLetterGreeting");
  const familyLetterSignOff = document.getElementById("familyLetterSignOff");

  if (familyHeading) familyHeading.textContent = family.heading;
  if (familySubheading) familySubheading.textContent = family.subheading;
  if (familyMainPhoto) familyMainPhoto.src = family.mainPhoto;
  if (familyLetterGreeting) familyLetterGreeting.textContent = family.letterGreeting;
  if (familyLetterSignOff) familyLetterSignOff.textContent = family.letterSignOff;
  populateParagraphs("familyLetterBody", family.letterBody);

  if (familyMiniRow && Array.isArray(family.gallery)) {
    familyMiniRow.innerHTML = family.gallery
      .map((src, idx) => `<img src="${src}" alt="Family memory ${idx + 1}" loading="lazy" />`)
      .join("");
  }

  // Scene 5: Sister
  const sisterHeading = document.getElementById("sisterHeading");
  const sisterSubheading = document.getElementById("sisterSubheading");
  const sisterPhoto = document.getElementById("sisterPhoto");
  const sisterPhotoCaption = document.getElementById("sisterPhotoCaption");
  const sisterLetterGreeting = document.getElementById("sisterLetterGreeting");
  const sisterLetterSignOff = document.getElementById("sisterLetterSignOff");

  if (sisterHeading) sisterHeading.textContent = sister.heading;
  if (sisterSubheading) sisterSubheading.textContent = sister.subheading;
  if (sisterPhoto) sisterPhoto.src = sister.photo;
  if (sisterPhotoCaption) sisterPhotoCaption.textContent = sister.photoCaption;
  if (sisterLetterGreeting) sisterLetterGreeting.textContent = sister.letterGreeting;
  if (sisterLetterSignOff) sisterLetterSignOff.textContent = sister.letterSignOff;
  populateParagraphs("sisterLetterBody", sister.letterBody);

  // Scene 7: Final Verdict
  const certCourt = document.getElementById("certCourt");
  const certCitation = document.getElementById("certCitation");
  const verdictValue = document.getElementById("verdictValue");
  const certClosing = document.getElementById("certClosing");
  const approvedStamp = document.getElementById("approvedStamp");

  if (certCourt) certCourt.textContent = verdict.courtTitle;
  if (certCitation) certCitation.textContent = verdict.citation;
  if (verdictValue) verdictValue.textContent = verdict.verdictValue;
  if (certClosing) certClosing.textContent = verdict.closingLine;
  if (approvedStamp) approvedStamp.textContent = verdict.stampText;

  // Scene 8: Brother's Letter
  const brotherPreface = document.getElementById("brotherPreface");
  const brotherGreeting = document.getElementById("brotherGreeting");
  const brotherSignOff = document.getElementById("brotherSignOff");
  const brotherFinalPhoto = document.getElementById("brotherFinalPhoto");
  const brotherPhotoCaption = document.getElementById("brotherPhotoCaption");
  const keepForeverBtn = document.getElementById("keepForeverBtn");

  if (brotherPreface) brotherPreface.textContent = brotherLetter.preface;
  if (brotherGreeting) brotherGreeting.textContent = brotherLetter.greeting;
  if (brotherSignOff) brotherSignOff.textContent = brotherLetter.signOff;
  if (brotherFinalPhoto) brotherFinalPhoto.src = brotherLetter.finalPhoto;
  if (brotherPhotoCaption) brotherPhotoCaption.textContent = brotherLetter.finalPhotoCaption;
  if (keepForeverBtn) keepForeverBtn.textContent = brotherLetter.buttonText;
  populateParagraphs("brotherBody", brotherLetter.paragraphs);
}

document.addEventListener("DOMContentLoaded", () => {
  hydrateContent();

  const audio = createAudioManager();
  const pageFlip = createPageFlipEngine({
    audio,
    onSceneEnter: (sceneIndex) => {
      if (sceneIndex === 6) {
        triggerVerdictCelebration();
      }
    },
  });

  initNavigation(pageFlip);
  initMemoryBoard(DOSSIER_DATA.investigationPhotos);
  renderWitnessCards(DOSSIER_DATA.witnesses);
  initEnvelopeTriggers();
  initForeverButton();
  initTranslator({ onRestoreEnglish: hydrateContent });
});
