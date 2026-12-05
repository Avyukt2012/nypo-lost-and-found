# Reunite: lost and found for schools and colonies

NYPO 2026 Round 3 (Junior track). A web app where people report lost and found items, browse the board, and get their things back without sharing phone numbers or emails.

**Live app:** https://avyukt2012.github.io/nypo-lost-and-found/

## Features

- **Post a lost or found item** with name, category, where, when (date and optional time) and a short description. Required fields are validated.
- **Browse all listings** with a Lost / Found / All toggle and category chips (water bottle, ID card, calculator, keys and more).
- **Private connection.** No phone or email field exists anywhere. On a found item, tap **This is mine**. Both open a private in-app chat that only the two people can see. Phone numbers and emails typed into public listings are automatically replaced with `[hidden]`.
- **Mark as Returned.** The person who posted the item marks it returned (from the item or from the chat). It leaves the active board and moves to the **Reunited** page.
- **Search** across name, description, place and category.
- **Photo upload**, resized in the browser before saving.
- **AI matching.** A small sentence-embedding AI model (MiniLM, via Transformers.js) runs inside the browser, with no API key and no server. It compares what lost and found items *mean*, so a found "Sipper" matches a lost "water bottle" and "spectacles" matches "reading glasses". The AI score is combined with category, colour, place and date, and each match shows its percentage and the reasons. If the model can't load, the app falls back to keyword matching.
- **AI auto-category.** Type an item name in the report form and the same AI model picks the category ("sipper" → Water bottle, "tiffin box" → Bag). You can still change it.
- **Possible reunions panel** at the top of the board. Signed in, it shows AI matches for *your* listings ("Yours: Blue Milton water bottle ↔ Blue steel bottle by Kabir") and opens the other person's listing. As a guest it shows the strongest pairs on the whole board.
- **Simple accounts:** first name, class or flat, and a 4-digit PIN (stored hashed). No email or phone number is ever asked for.
- **AI photo description.** Add a photo and a second in-browser AI model (CLIP, via Transformers.js) works out what the item is and its colour, then fills in the name, category and description ("Navy blue steel flask", Water bottle). It never overwrites what you typed. First use downloads the model once; after that it is cached.
- **Ownership checks.** When someone claims a found item, the finder sees four checks in the chat: whether the claimer reported it lost *before* it was found (with the AI match score), an AI comparison of the claimer's own old photo against the finder's photo, an optional detail only the owner would know, and a required in-person check (unlock it, name on it) that must be ticked before the handover.
- **Handover code, so the wrong person can't take it.** In each private chat the owner sees a 4-digit code. The finder must enter it when handing the item over, and only the right code closes the listing as returned to that owner.
- **One-tap places.** Common school and colony spots (Library, Canteen, Main gate, School bus, Clubhouse...) fill the "Where" field in one tap.
- **Installable web app** (home screen, full screen), mobile-first with a bottom tab bar, light and dark mode.

## Try it

1. Open the live link. The board comes with sample listings, including a lost "Blue Milton water bottle" and a found "Blue steel bottle" that the AI matches.
2. Tap **Sign in**, choose Riya and enter PIN **1111** (all sample accounts use 1111). Open the found blue bottle and tap **This is mine**.
3. Switch to Kabir (top right, PIN 1111). The claim is in his Inbox. Reply, then tap **Mark returned**.
4. To see both sides live, open the app in two tabs and sign in as a different person in each. Messages appear in the other tab instantly.

Use **Reset demo data** at the bottom of the page to start over.

## How it works

Plain HTML, CSS and JavaScript with no frameworks or build step, so it runs straight from GitHub Pages. The AI model (about 23 MB) downloads once on first visit and then stays cached. Listings, chats and users are saved in the browser's `localStorage`; the current user is kept per tab in `sessionStorage`, and tabs sync through the `storage` event.

Files: `index.html` (layout), `styles.css` (design), `app.js` (all logic).
