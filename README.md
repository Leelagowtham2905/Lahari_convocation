# THE LAHARI DOSSIER

A personal digital graduation keepsake for **Vennam Lahari** (BBA LL.B., KL University, 2021–2026), built with vanilla HTML5, CSS3, and ES6+ JavaScript.

## Running Locally

Because the site uses ES6 modules (`<script type="module">`), serve it with any static HTTP server:

```bash
npx serve .
# or
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Customizing Photographs & Messages

All content is centralized in [`js/data.js`](js/data.js):
- **College Memories (Scene 3)**: `DOSSIER_DATA.investigationPhotos` — 8 college photos from `images/college/` paired with the 8 messages from `messages/College Messages.txt`, plus 2 editable placeholder slots.
- **Family & Sister Letters (Scenes 4 & 5)**: `DOSSIER_DATA.family` and `DOSSIER_DATA.sister` — using photos from `images/family & friends/` with editable letter spaces.
- **Witness Statements (Scene 6)**: `DOSSIER_DATA.witnesses` — add or edit friend cards in the array.
- **Brother's Final Letter (Scene 8)**: `DOSSIER_DATA.brotherLetter` — pre-populated from `messages/Final Message.txt`.
- **Optional Audio**: Place `ambient-keepsake.mp3` and `page-turn.mp3` inside `assets/audio/`. Missing audio files fail gracefully.

## Deploying to Vercel

1. Push this folder to GitHub or run `vercel` from the project root.
2. No build command or framework preset is required (static site).
