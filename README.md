# Reunite: lost and found for schools and colonies

NYPO 2026 Round 3 (Junior track). A web app where people report lost and found items, browse the board, and get their things back without sharing phone numbers or emails.

**Live app:** https://avyukt2012.github.io/nypo-lost-and-found/

## Features

**Must-haves**
- **Post a lost or found item** with name, category, where, when (date and optional time) and a short description. Required fields are validated.
- **Browse all listings** with a Lost / Found / All toggle and category chips (water bottle, ID card, calculator, keys and more).
- **Private connection.** No phone or email field exists anywhere. On a found item, tap **This is mine** and answer a question only the owner would know. On a lost item, tap **I found this**. Both open a private in-app chat that only the two people can see. Phone numbers and emails typed into public listings are automatically replaced with `[hidden]`.
- **Mark as Returned.** The person who posted the item marks it returned (from the item or from the chat). It leaves the active board and moves to the **Reunited** page.

**Good-to-haves**
- Search bar (searches name, description, place and category).
- Photo upload (resized in the browser before saving).
- **AI matching.** A small sentence-embedding AI model (MiniLM, via Transformers.js) runs inside the browser, with no API key and no server. It compares what lost and found items *mean*, so a found "Sipper" matches a lost "water bottle" and "spectacles" matches "reading glasses". The AI score is combined with category, colour, place and date, and each match shows its percentage and the reasons. If the model can't load, the app falls back to keyword matching.
- Mobile-first design with a bottom tab bar, light and dark mode.

## Try it

1. Open the live link. The board comes with sample listings, including a lost "Blue Milton water bottle" and a found "Blue steel bottle" that the AI matches.
2. Tap **Pick a name** (no password) and choose Riya. Open the found blue bottle and tap **This is mine**.
3. Switch user to Kabir (top right). The claim is in his Inbox. Reply, then tap **Mark returned**.
4. To see both sides live, open the app in two tabs and pick a different user in each. Messages appear in the other tab instantly.

Use **Reset demo data** at the bottom of the page to start over.

## How it works

Plain HTML, CSS and JavaScript with no frameworks or build step, so it runs straight from GitHub Pages. The AI model (about 23 MB) downloads once on first visit and then stays cached. Listings, chats and users are saved in the browser's `localStorage`; the current user is kept per tab in `sessionStorage`, and tabs sync through the `storage` event.

Files: `index.html` (layout), `styles.css` (design), `app.js` (all logic).
