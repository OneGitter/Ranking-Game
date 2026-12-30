# Ranking Game

You get 10 things, one at a time, and have to rank each one before you see the next.

## Run it

```bash
npm install
npm run dev
```

Then open the address it prints, usually http://localhost:5173.

To play on your phone, run `npm run dev -- --host` instead. Then open the "Network" address
on a phone that's on the same Wi-Fi. Only one of these can run at a time, so stop the other first.

## Publish it

Every push to `main` builds the game and publishes it to GitHub Pages, at
https://onegitter.github.io/Ranking-Game/. The steps are in `.github/workflows/deploy.yml`, and
the repository's Actions tab shows how each one went.

This needs one setting on GitHub: under Settings > Pages, "Source" has to be "GitHub Actions".

## Change the things to rank

Edit `public/items.json` and refresh the page. It's a plain list of text:

```json
["Pizza", "Sushi", "Tacos"]
```

- The list needs at least 10 different items. If it has more, each game picks 10 at random.
- Names up to about 40 characters always show in full. Longer ones may be cut off with "…"
  in the ranking on small phones.

## Hard mode

- **Off:** ranked items can be moved, even after the last one is placed. Drag an item, or pick it
  and then its new slot. If that slot is taken, the two items swap places.
- **On:** every item is locked once it's ranked.

You choose the mode on the start screen, or next to "Play again" for the next game. Switching
during a game restarts it. If anything is ranked by then, the game asks first.

## Where to make changes

| To change                            | Open                                 |
| ------------------------------------ | ------------------------------------ |
| The things to rank                   | `public/items.json`                  |
| How many items are in a game         | `src/config.js`                      |
| The rules of the game                | `src/hooks/useRankingGame.js`        |
| How dragging and picking items work  | `src/hooks/useItemMover.js`          |
| Colours and font                     | `src/index.css`                      |
| The phone and laptop layouts         | `src/components/Game.css`            |
| The start screen                     | `src/components/StartScreen.jsx`     |
| The hard mode toggle and its tooltip | `src/components/HardModeToggle.jsx`  |
| The question before a restart        | `src/components/RestartQuestion.jsx` |
| The helper text under the item       | `src/components/HelperText.jsx`      |
| The tooltips in the ranking          | `src/components/RankSlot.jsx`        |
| The "How to play" steps              | `src/components/HowToPlay.jsx`       |
| The messages for a broken item list  | `src/utils/loadItems.js`             |

To start with hard mode on, change `useState(false)` to `useState(true)` for `isHardMode` in
`src/hooks/useRankingGame.js`.

## How the components fit together

Each one is in `src/components`, with a CSS file of the same name next to it.
`App` is one level up, in `src`.

```
App                     loads the item list, then shows the game or a message
├─ StatusMessage        "Loading…", or what's wrong with the item list
└─ Game                 puts the screen together
   ├─ Header            the title and tagline
   ├─ HowToPlay         the rules in four steps
   │
   │  before a game
   ├─ StartScreen       the large hard mode toggle and "Start game"
   │
   │  during a game
   ├─ Progress          "Item 3 of 10"
   ├─ HardModeToggle    the hard mode switch and its tooltip
   ├─ CurrentItem       the card with the item to rank, and the pile under it
   ├─ HelperText        what to do next
   ├─ RestartQuestion   shown when hard mode is switched and there's a ranking to lose
   │
   │  after a game
   ├─ FinishedMessage   "Play again", with the toggle for the next game
   │
   └─ RankingBoard      the ranking, always on screen
      └─ RankSlot       one numbered slot
         └─ Tooltip     the bubble that appears on hover (HardModeToggle uses it too)
```

`Button` is the standard button for the start screen, the question and "Play again".
