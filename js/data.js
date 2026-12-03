/**
 * THE LAHARI DOSSIER — Central Data & Content Module
 * --------------------------------------------------
 * Edit this file to customize photographs, dates, titles, and personal messages.
 * All image paths are relative to the project root (index.html).
 */

export const DOSSIER_DATA = {
  identity: {
    title: "THE LAHARI DOSSIER",
    caseNo: "KL-2021-2026",
    subject: "VENNAM LAHARI",
    qualification: "BBA LL.B.",
    institution: "KL University",
    years: "2021–2026",
  },

  // Scene 2: Opening Statement
  opening: {
    heading: "Dear Lahari, this one's all about you.",
    message:
      "Five years ago, a new chapter began. Little did you know how many beautiful stories were waiting to unfold.",
    // Using the uploaded starting portrait
    photo: "images/opening-lahari.jpg",
    photoCaption: "Vennam Lahari • BBA LL.B. (2021–2026)",
  },

  // Scene 3: Five Years Under Investigation (Corkboard + LAHARI Thread)
  // 8 real college photos paired with the 8 messages from messages/College Messages.txt,
  // plus 2 editable placeholder slots (total 10) for future additions.
  investigationPhotos: [
    {
      id: "col-1",
      src: "images/college/WhatsApp Image 2026-11-06 at 6.39.27 PM.jpeg",
      title: "Exhibit A — Quiet Grace",
      date: "Year 1 • 2021",
      trackLabel: "TRACK 01 • MEMORY",
      caption:
        "Some moments don't need words, only a quiet heart that feels everything. Looking back, you carried so much grace and strength, even when no one noticed. You were always more than you believed. Never forget how deeply you are loved, and how beautifully you shine just by being exactly who you are.",
    },
    {
      id: "col-2",
      src: "images/college/WhatsApp Image 2026-11-07 at 12.47.52 PM.jpeg",
      title: "Exhibit B — Warm Gatherings",
      date: "Year 1 • 2022",
      trackLabel: "TRACK 02 • MEMORY",
      caption:
        "Remember the laughter, the closeness, and that feeling of belonging to something wonderful? Those days gave you people who still smile when they think of you. You made every gathering warmer just by showing up. Hold on to that joy, because you are loved far more than you will ever know.",
    },
    {
      id: "col-3",
      src: "images/college/WhatsApp Image 2026-11-07 at 3.07.34 PM (1).jpeg",
      title: "Exhibit C — Moment of Pride",
      date: "Year 2 • 2022",
      trackLabel: "TRACK 03 • MEMORY",
      caption:
        "All the hard work, the sleepless nights, and the courage to keep going finally became a moment of pride. Remember how it felt when your effort was celebrated? You earned every bit of it. Be proud of how far you have come, and know that so many people are proud of you.",
    },
    {
      id: "col-4",
      src: "images/college/WhatsApp Image 2026-12-02 at 10.08.26 AM.jpeg",
      title: "Exhibit D — Side by Side",
      date: "Year 3 • 2023",
      trackLabel: "TRACK 04 • MEMORY",
      caption:
        "Dressed up, smiling, and standing side by side, those were days full of simple happiness. Friendships like these become the sweetest memories we carry forever. You were part of that magic, and you made it so much brighter for everyone. Cherish those smiles, because you are truly loved, today and always.",
    },
    {
      id: "col-5",
      src: "images/college/WhatsApp Image 2026-12-02 at 10.08.41 AM.jpeg",
      title: "Exhibit E — Brave Heart",
      date: "Year 3 • 2024",
      trackLabel: "TRACK 05 • MEMORY",
      caption:
        "Do you remember the nerves before speaking, and the courage you found anyway? That brave heart is still inside you. You turned fear into strength again and again, and it was beautiful to watch. Never doubt yourself, because you are capable, admired, and loved by more people than you realise.",
    },
    {
      id: "col-6",
      src: "images/college/WhatsApp Image 2026-12-02 at 10.09.26 AM.jpeg",
      title: "Exhibit F — Quiet Beauty",
      date: "Year 4 • 2024",
      trackLabel: "TRACK 06 • MEMORY",
      caption:
        "There is a quiet beauty in you that people notice without being told. Memories like these remind us how much you have grown, and how gracefully you carried every challenge. You deserve all the happiness life can give. Always remember how special you are, and how deeply you are cherished.",
    },
    {
      id: "col-7",
      src: "images/college/WhatsApp Image 2026-12-02 at 10.09.53 AM (1).jpeg",
      title: "Exhibit G — Shared Dreams",
      date: "Year 5 • 2025",
      trackLabel: "TRACK 07 • MEMORY",
      caption:
        "Standing together with the people who believed in you, you shared goals, dreams and a lot of unforgettable memories. Those bonds were built on trust and kindness. You were never alone in that journey. Remember how much you mattered then, and how much you still matter to everyone who loves you.",
    },
    {
      id: "col-8",
      src: "images/college/WhatsApp Image 2026-12-02 at 10.09.53 AM.jpeg",
      title: "Exhibit H — Golden Chaos",
      date: "Year 5 • 2026",
      trackLabel: "TRACK 08 • MEMORY",
      caption:
        "Some memories never fade, they just glow a little softer with time. The friendships, the proud smiles and the happy chaos of college days will always be yours to keep. You gave so much love to those moments. Now let them remind you how lovable, valued and special you truly are.",
    },
  ],

  // Scene 4: Her Family
  // Uses family photos from images/family & friends/ with editable letter space
  family: {
    heading: "Her Family",
    subheading: "The roots that held you steady through every storm.",
    mainPhoto: "images/family & friends/family.jpeg",
    gallery: [
      "images/family & friends/family-1.jpeg",
      "images/family & friends/family-2.jpeg",
      "images/family & friends/family-3.jpeg",
    ],
    letterGreeting: "Congratulations, Lahari Amma! ❤️",
    letterBody: [
      "We are so incredibly proud of you and everything you have achieved. Watching you grow, work hard, and reach this beautiful milestone fills our hearts with immense happiness and pride.",
      "This is just the beginning of many wonderful things waiting for you. May you continue to reach greater heights, achieve all your dreams, and find happiness and success in every step of your journey.",
      "No matter how far you go or how big your achievements become, you will always be our little girl. Keep smiling, stay strong, and never stop believing in yourself.",
    ],
    letterSignOff: "With all our love, blessings, and best wishes.\nWe are always proud of you, Amma Nana! ❤️",
  },

  // Scene 5: Her Sister
  sister: {
    heading: "For My Forever Sister",
    subheading: "A bond written in laughter, late-night talks, and quiet understanding.",
    photo: "images/family & friends/WhatsApp Image 2026-11-07 at 12.47.52 PM (1).jpeg",
    photoCaption: "Always by your side",
    letterGreeting: "Congratulations Chelli ❤️",
    letterBody: [
      "So happy and proud to see you achieving great things. From watching you as a little kid to seeing the wonderful person you’ve grown into, it’s been such a beautiful journey.",
      "This is just the beginning, and I wish you many more milestones, bigger achievements and endless happiness. Keep growing, keep shining and keep making us proud. ❤️✨",
    ],
    letterSignOff: "Forever yours,\nYour Sister",
  },

  // Scene 6: The People Who Made It Magic (Friends)
  // Data-driven: add or edit friends easily here
  witnesses: [
    {
      witnessNo: "TRACK 01 • THE CIRCLE",
      name: "The Forever Circle",
      photo: "images/family & friends/friends.jpeg",
      statement:
        "Hey Lahari! We love you to the core. Thank you for holding our little group of three together. No matter where life takes us or what phase you're going through, you'll always have your two souls cheering for you, standing beside you, and celebrating every little victory. Always! ❤️",
      signature: "— With all our love",
    },
    {
      witnessNo: "TRACK 02 • GOLDEN HOURS",
      name: "The ultimate hangout buddy",
      photo: "images/family & friends/friends-1.jpeg",
      statement:
        "Lahari, some people just make every moment better, and you're definitely one of them! From random plans to endless conversations and silly adventures, hanging out with you is always fun. Here's to many more laughs, crazy plans, endless leg-pulling and memories together. Our friendship always stays the same! ❤️",
      signature: "— Always cheering for you",
    },
    {
      witnessNo: "TRACK 03 • 5 YEARS OF EMOTIONS",
      name: "The best people who made life lighter with all emotions 5 years",
      photo: "images/family & friends/friends-group.jpg",
      statement:
        "The squad that gave you unlimited irritation, endless laughter, occasional support and a whole lot of nonsense! We've been annoying, supportive, crazy and everything in between. But at the end of the day, we became family and made memories we'll carry forever. ❤️",
      signature: "— Your 5-Year Squad",
    },
  ],

  // Scene 7: The Final Verdict
  verdict: {
    courtTitle: "THE COURT OF LIFE",
    citation:
      "THE COURT OF LIFE HEREBY RECOGNIZES VENNAM LAHARI FOR SUCCESSFULLY COMPLETING HER FIVE-YEAR JOURNEY AND EARNING HER BBA LL.B. DEGREE.",
    verdictLabel: "VERDICT",
    verdictValue: "EXCEPTIONAL",
    closingLine:
      "A lifetime of happiness, courage, success, and beautiful new beginnings.",
    stampText: "APPROVED",
  },

  // Scene 8: A Letter From Her Brother (from messages/Final Message.txt)
  brotherLetter: {
    preface: "One last thing, before you close this file...",
    greeting: "Dear Lawyer Papa,",
    paragraphs: [
      "Congratulations, lawyer papa, on completing your law degree and receiving it!",
      "On this auspicious day, nenu wish chesedhi okathey: nv challa challa heights grow avuthavu. The amount of patience and hard work you put in will always be admirable.",
      "I don't know what you want to become, but your family and I are always with you as your supporting hands, and we are really proud of you.",
      "We are proud of how you handle people with so many different kinds of mindsets, whether in your office or on our common bench. Thank you for existing and for making us admire you every single day. Nv chestavu, chestuney unthavu.",
      "This is to remember that you won the gold medal, not just in your degree, but in all aspects of life.",
    ],
    signOff: "With all the love,\nYour brother",
    finalPhoto: "images/brother-final.jpg",
    finalPhotoCaption: "Gold medalist in life & law.",
    buttonText: "KEEP THIS LITTLE PIECE OF FOREVER",
  },
};
