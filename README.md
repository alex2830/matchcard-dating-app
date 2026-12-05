# MatchCard — Dating Discovery Card

One profile, two honest decisions, and a match that pauses the deck.

MatchCard extracts the discovery card of a dating app I designed into a standalone component — deliberately **unbranded**: the app it comes from is not named, and every profile is fictional. The portraits are **AI-generated images of fictional people** (in `assets/`), created for this demo; initials on the profile's gradient remain as the fallback if a portrait fails to load. All demo data is **sample data**.

**Live demo:** https://alex2830.github.io/matchcard/

## The pattern

| Rule | Why |
|---|---|
| **One card at a time** | Discovery is a one-second decision. The card carries who, how near, one honest line and shared interests — nothing the second doesn't need. |
| **Pass and Like are equals** | Same size, same reach. A pass that is hard to tap manufactures likes nobody meant. |
| **A match pauses the deck** | Liking a profile that liked you back stops the stack on the moment, with a suggested first message ready. Browsing resumes only on "Keep browsing". |
| **Counter and history never lie** | "2 of 5" and the decision history derive from the same state that renders the card — no stored copies to drift. |
| **The deck ends honestly** | When everyone nearby has been seen, the component says so and offers a restart instead of silently recycling profiles. |

Vanilla JS in `components/matchcard.js` (+ `matchcard.css`); a React implementation of the same contract in `react/matchcard-react.jsx`.

## Use it

```html
<link rel="stylesheet" href="components/matchcard.css">
<div class="matchcard" id="deck">
  <div class="matchcard__head"><h3>Discover</h3><span class="matchcard__count" data-count></span></div>
  <p class="matchcard__note">Sample profiles — concept component</p>
  <div class="matchcard__stage" data-stage></div>
  <div class="matchcard__history" data-history></div>
</div>
<script src="components/matchcard.js"></script>
<script>MatchCard.MatchCard(document.getElementById('deck'), [
  {name:'Maya', age:29, distance:'2 mi', bio:'…', interests:['Hiking','Baking'],
   from:'#f6a45c', to:'#e8437c'},
  {name:'Jordan', age:31, distance:'4 mi', bio:'…', interests:['Design','Jazz'],
   from:'#8e44ad', to:'#e8437c', match:true, opener:'Hi Jordan — …'}
]);</script>
```

Run the demo by opening `index.html` in a browser (or serve the folder with any static server).

## Built with

- **Designed with:** Figma
- **Built with:** HTML5 · CSS3 · JavaScript · React (JSX sketch)
  - Languages — HTML5, CSS3, JavaScript (vanilla); plus React (JSX component sketch)
  - Applications — GitHub Pages (live demo hosting)
- **Live demo:** GitHub Pages

© 2026 Alex Camarena Burdier. All rights reserved — see LICENSE.
