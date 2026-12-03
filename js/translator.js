/**
 * THE LAHARI DOSSIER — English / Telugu Translator
 * -------------------------------------------------
 * Toggles all visible text between English and Telugu (తెలుగు).
 */

const TE_TRANSLATIONS = {
  coverTitle: "ది లహరి డాసియర్",
  coverSubtitle: "అధికారిక స్నాతకోత్సవ & జ్ఞాపకాల సంపుటి",
  openCaseBtn: "మీ కేస్ ఫైల్ తెరవండి",
  openingHeading: "ప్రియమైన లహరి, ఇదంతా నీ కోసమే.",
  openingMessage:
    "ఐదేళ్ల క్రితం ఒక కొత్త అధ్యాయం మొదలైంది. ఎన్నో అందమైన జ్ఞాపకాలు నీ కోసం వేచి ఉన్నాయని అప్పుడు నీకు తెలియదు.",
  turnPage: "పేజీ తిప్పండి →",
  boardHeading: "ఐదేళ్ల జ్ఞాపకాల పరిశోధన",
  boardHint: "ప్రతి జ్ఞాపకాన్ని తాకి LAHARI అక్షరాలను వెలిగించండి.",
  familyHeading: "కుటుంబం",
  familySubheading: "ప్రతి తుఫానులోనూ నిన్ను నిలబెట్టిన వేర్లు.",
  familyGreeting: "అభినందనలు, లహరి అమ్మా! ❤️",
  familyBody: [
    "నీవు సాధించిన ప్రతి విజయాన్ని చూసి మేము ఎంతో గర్వపడుతున్నాము. నీవు ఎదగడం, కష్టపడటం, ఈ అందమైన మైలురాయిని చేరుకోవడం మా హృదయాలను ఆనందంతో నింపింది.",
    "ఇది నీ జీవితంలో ఎన్నో అద్భుతమైన విజయాలకు ఆరంభం మాత్రమే. నీవు మరిన్ని ఉన్నత శిఖరాలను అధిరోహించి, నీ కలలన్నింటినీ నెరవేర్చుకోవాలని కోరుకుంటున్నాము.",
    "నీవు ఎంత ఎత్తుకు ఎదిగినా, మాకు ఎప్పటికీ మా చిన్నారి పాపవే. ఎప్పుడూ నవ్వుతూ, ధైర్యంగా ఉంటూ నీపై నీకు నమ్మకం ఉంచుకో.",
  ],
  familySignOff: "మా ప్రేమ, ఆశీస్సులతో,\nఎప్పటికీ గర్వపడే అమ్మా నాన్న! ❤️",
  sisterHeading: "నా ప్రియమైన చెల్లి కోసం",
  sisterSubheading: "నవ్వులు, కబుర్లు, మరియు అంతులేని ప్రేమతో అల్లిన బంధం.",
  sisterGreeting: "అభినందనలు చెల్లి ❤️",
  sisterBody: [
    "నీవు గొప్ప విజయాలు సాధిస్తుండటం చూసి చాలా సంతోషంగా మరియు గర్వంగా ఉంది. చిన్నప్పటి నుండి నిన్ను చూస్తూ, ఇప్పుడు ఒక అద్భుతమైన వ్యక్తిగా ఎదగడం చూడటం ఎంతో అందమైన ప్రయాణం.",
    "ఇది ఆరంభం మాత్రమే. నీకు మరిన్ని విజయాలు, అంతులేని సంతోషం కలగాలని కోరుకుంటున్నాను. ఇలాగే ఎదుగుతూ, మెరుస్తూ మమ్మల్ని గర్వపడేలా చేస్తూ ఉండు. ❤️✨",
  ],
  sisterSignOff: "ఎప్పటికీ నీ,\nఅక్క",
  friendsHeading: "జీవితాన్ని అందంగా మార్చిన స్నేహితులు",
  friendsSubtitle: "ప్రతి కార్డును తాకి వారి ప్రేమపూర్వక సందేశాన్ని చదవండి.",
  certCourt: "జీవిత న్యాయస్థానం",
  certCitation:
    "వెన్నం లహరి తన ఐదేళ్ల విద్యా ప్రయాణాన్ని విజయవంతంగా పూర్తి చేసి BBA LL.B. పట్టా పొందినందుకు జీవిత న్యాయస్థానం సగర్వంగా గుర్తిస్తోంది.",
  verdictValue: "అద్భుతం (EXCEPTIONAL)",
  certClosing: "జీవితాంతం సంతోషం, ధైర్యం, విజయం మరియు కొత్త ఆరంభాలు కలగాలని ఆకాంక్షిస్తున్నాము.",
  brotherPreface: "ఈ ఫైల్ మూసే ముందు, చివరిగా ఒక్క మాట...",
  brotherGreeting: "ప్రియమైన లాయర్ పాపా,",
  brotherSignOff: "అంతులేని ప్రేమతో,\nనీ అన్నయ్య",
  foreverBtn: "ఈ అందమైన జ్ఞాపకాన్ని ఎప్పటికీ దాచుకో",
};

export function initTranslator({ onRestoreEnglish }) {
  let isTelugu = false;
  const btn = document.getElementById("langToggleBtn");
  const label = document.getElementById("langLabel");

  function setText(selector, text) {
    const el = document.querySelector(selector);
    if (el && text) el.textContent = text;
  }

  function applyTelugu() {
    setText(".cover-title", TE_TRANSLATIONS.coverTitle);
    setText(".cover-subtitle", TE_TRANSLATIONS.coverSubtitle);
    setText("#openCaseBtn", TE_TRANSLATIONS.openCaseBtn);
    setText("#openingHeading", TE_TRANSLATIONS.openingHeading);
    setText("#openingMessage", TE_TRANSLATIONS.openingMessage);
    setText("[data-next]", TE_TRANSLATIONS.turnPage);
    setText("#scene-2 .editorial-heading", TE_TRANSLATIONS.boardHeading);
    setText("#scene-2 .board-hint", TE_TRANSLATIONS.boardHint);
    setText("#familyHeading", TE_TRANSLATIONS.familyHeading);
    setText("#familySubheading", TE_TRANSLATIONS.familySubheading);
    setText("#familyLetterGreeting", TE_TRANSLATIONS.familyGreeting);
    setText("#familyLetterSignOff", TE_TRANSLATIONS.familySignOff);
    const famBody = document.getElementById("familyLetterBody");
    if (famBody) famBody.innerHTML = TE_TRANSLATIONS.familyBody.map((p) => `<p>${p}</p>`).join("");

    setText("#sisterHeading", TE_TRANSLATIONS.sisterHeading);
    setText("#sisterSubheading", TE_TRANSLATIONS.sisterSubheading);
    setText("#sisterLetterGreeting", TE_TRANSLATIONS.sisterGreeting);
    setText("#sisterLetterSignOff", TE_TRANSLATIONS.sisterSignOff);
    const sisBody = document.getElementById("sisterLetterBody");
    if (sisBody) sisBody.innerHTML = TE_TRANSLATIONS.sisterBody.map((p) => `<p>${p}</p>`).join("");

    setText("#scene-5 .editorial-heading", TE_TRANSLATIONS.friendsHeading);
    setText("#scene-5 .editorial-subtitle", TE_TRANSLATIONS.friendsSubtitle);
    setText("#certCourt", TE_TRANSLATIONS.certCourt);
    setText("#certCitation", TE_TRANSLATIONS.certCitation);
    setText("#verdictValue", TE_TRANSLATIONS.verdictValue);
    setText("#certClosing", TE_TRANSLATIONS.certClosing);
    setText("#brotherPreface", TE_TRANSLATIONS.brotherPreface);
    setText("#brotherGreeting", TE_TRANSLATIONS.brotherGreeting);
    setText("#brotherSignOff", TE_TRANSLATIONS.brotherSignOff);
    setText("#keepForeverBtn", TE_TRANSLATIONS.foreverBtn);
  }

  if (btn) {
    btn.addEventListener("click", () => {
      isTelugu = !isTelugu;
      btn.setAttribute("aria-pressed", String(isTelugu));
      if (label) label.textContent = isTelugu ? "English" : "తెలుగు";

      if (isTelugu) {
        applyTelugu();
      } else {
        setText(".cover-title", "THE LAHARI DOSSIER");
        setText(".cover-subtitle", "OFFICIAL CONVOCATION & MEMORY ARCHIVE");
        setText("#openCaseBtn", "OPEN YOUR CASE FILE");
        setText("[data-next]", "TURN THE PAGE →");
        setText("#scene-2 .editorial-heading", "Five Years Under Investigation");
        setText("#scene-5 .editorial-heading", "The People Who Made It Magic");
        setText("#scene-5 .editorial-subtitle", "Tap any memory card to flip it over and read the note behind the smile.");
        if (onRestoreEnglish) onRestoreEnglish();
      }
    });
  }
}
