# Pieter Wigboldus Games

An overview of the public games by Pieter Wigboldus, with a link to play each game and, if it is public, a link to its code. One static page for GitHub Pages: plain HTML and CSS, no build.

Each card has a **Screenshots** button. It opens a dialog (the browser's own `<dialog>`, in `viewer.js`) with that game's screenshots: one large, with small ones below to pick from, and previous and next by button, arrow key or swipe. The pictures are in `shots/<game>/`: `N.webp` is 1280×800 (Svenska Rallyt: 1280×720) and `N-s.webp` (480×300) is the small version; the card lists them in a hidden `.shots` block, and without JavaScript the button opens the first picture. The screenshots come from the games' own store assets (Svenska Rallyt, Timmy, Albertsmaheert, TripScouts) or were taken from the game in a browser (the others).

| Game | Play | Code |
|---|---|---|
| Svenska Rallyt | https://w3nl.github.io/svenska-rallyt/ | [w3nl/svenska-rallyt](https://github.com/w3nl/svenska-rallyt) |
| Timmy | https://w3nl.github.io/timmy/ | [w3nl/timmy](https://github.com/w3nl/timmy) |
| Het Geheim van de Albertsmaheert | https://albertsmaheert.nl/escaperoom/ | [w3nl/albertsmaheert](https://github.com/w3nl/albertsmaheert) |
| TripScouts | https://tripscouts.online/ | [w3nl/tripscouts](https://github.com/w3nl/tripscouts) |
| Tiny Chicken | https://w3nl.github.io/tiny-chicken/ | not public |
| Villa Villekulla: Locked In with Mr Nilsson | https://kakelbont.online/ | [w3nl/pippi](https://github.com/w3nl/pippi) |
| Sinterklaas: Het Grote Pakjesavontuur | https://5december.online/ | [w3nl/sinterklaas](https://github.com/w3nl/sinterklaas) |
| Hello, IT: The Basement Lockdown | https://w3nl.github.io/it/ | [w3nl/it](https://github.com/w3nl/it) |
| TunnelVue | https://tunnelvue.nl/ | [w3nl/tunnelvue](https://github.com/w3nl/tunnelvue) |

All nine are web apps (installable, playable offline).

Svenska Rallyt has [a page of its own](https://rallyt.online/) ([w3nl/svenska-rallyt-promo](https://github.com/w3nl/svenska-rallyt-promo)) with its tracks, cars, films and downloads, which its card links to. A short promo video of Svenska Rallyt is [on YouTube](https://www.youtube.com/watch?v=fJFR1GlGtSc). It is also an Android app on [Google Play](https://play.google.com/store/apps/details?id=nl.w3nl.svenskarallyt) and a Linux app in the [Snap Store](https://snapcraft.io/svenska-rallyt) (`sudo snap install svenska-rallyt`).

A short promo video of Timmy is [on YouTube](https://www.youtube.com/watch?v=A3Ps9a6_drY). Timmy is also a Linux app (in the [Snap Store](https://snapcraft.io/timmy-game): `sudo snap install timmy-game`), an Android app on [Google Play](https://play.google.com/store/apps/details?id=nl.w3nl.timmy) and a Chrome app (for Chrome on a computer or a Chromebook) in the [Chrome Web Store](https://chromewebstore.google.com/detail/timmy/geiodhfefnpakphpbbllpiiplmffkfpp). It can also be played on [itch.io](https://w3news.itch.io/timmy).

A short promo video of Het Geheim van de Albertsmaheert is [on YouTube](https://www.youtube.com/watch?v=qKLTVBIQ2ek). It is also an Android app on [Google Play](https://play.google.com/store/apps/details?id=nl.albertsmaheert.escaperoom), a Linux app in the [Snap Store](https://snapcraft.io/albertsmaheert) (`sudo snap install albertsmaheert`) and a Chrome app (for Chrome on a computer or a Chromebook) in the [Chrome Web Store](https://chromewebstore.google.com/detail/het-geheim-van-de-alberts/menijigcnfkinaebpnbciflmhehijjnp).

TripScouts is also a Linux app (in the [Snap Store](https://snapcraft.io/tripscouts): `sudo snap install tripscouts`), an Android app on [Google Play](https://play.google.com/store/apps/details?id=nl.w3nl.cabinweek) and a Chrome app (for Chrome on a computer or a Chromebook) in the [Chrome Web Store](https://chrome.google.com/webstore/detail/pcpdooenjphohflgmclkpachhfonjokc).

Private games are not listed here.

## Files

- `index.html`: the page, with a card per game.
- `style.css`: the styles, with a dark and a light theme (it follows the device).
- `icons/`: the app icon of each game, copied from its repository.
- `.nojekyll`: GitHub Pages serves the files as they are.
- `docs/funding.md` and `docs/funding/`: the texts and pictures for the support pages on [GitHub Sponsors](https://github.com/sponsors/w3nl) and [Patreon](https://www.patreon.com/w3news), for all the games and the open-source packages; `docs/funding/make.py` makes the pictures from `shots/`.

## Adding a game

1. Copy its app icon into `icons/` (an SVG if the game has one, otherwise its 192 px PNG).
2. Copy an `<article class="game">` in `index.html` and fill in the name, the kind of game, a few sentences, the languages, the play link and the code link. Leave out the code link if the code is not public. `--accent` is the colour of the line on top of the card.
3. Add the game to the table above.

## Publishing

Settings → Pages → Build and deployment: **Deploy from a branch**, branch `main`, folder `/ (root)`. The page is then at https://w3nl.github.io/games/.

`index.html` loads `style.css?v=N` and `viewer.js?v=N`. Raise that number whenever you change one of them, so a browser that already has the new page never keeps an old stylesheet or script from its cache (GitHub Pages lets browsers keep files for 10 minutes).
