# Ranking Game

You get 10 things, one at a time, and have to rank each one before you see the next.

## Run it

```bash
npm install
npm run dev
```

Then open the address it prints, usually http://localhost:5173.

To play on your phone, run `npm run dev -- --host` instead. Then open the "Network" address
on a phone that's on the same Wi-Fi.

## Change the things to rank

Edit `public/items.json` and refresh the page. It's a plain list of text:

```json
["Pizza", "Sushi", "Tacos"]
```

- The list needs at least 10 different items. If it has more, each game picks 10 at random.
- Names up to about 40 characters always show in full. Longer ones may be cut off with "…"
  in the ranking on small phones.

## Where to make changes

| To change                           | Open                            |
| ----------------------------------- | ------------------------------- |
| The things to rank                  | `public/items.json`             |
| How many items are in a game        | `src/config.js`                 |
| The rules of the game               | `src/hooks/useRankingGame.js`   |
| Colours and font                    | `src/index.css`                 |
| The phone and laptop layouts        | `src/components/Game.css`       |
| The helper text under the item      | `src/components/HelperText.jsx` |
| The tooltip text                    | `src/components/RankSlot.jsx`   |
| The "How to play" steps             | `src/components/HowToPlay.jsx`  |
| The messages for a broken item list | `src/utils/loadItems.js`        |

## How the components fit together

Each one is in `src/components`, with a CSS file of the same name next to it.
`App` is one level up, in `src`.

```
App                     loads the item list, then shows the game or a message
├─ StatusMessage        "Loading…", or what's wrong with the item list
└─ Game                 puts the screen together
   ├─ Header            the title and tagline
   ├─ HowToPlay         the rules in three steps
   ├─ Progress          "Item 3 of 10"
   ├─ CurrentItem       the card with the item to rank, and the pile under it
   ├─ HelperText        what to do next
   ├─ FinishedMessage   replaces the three above when the game ends
   └─ RankingBoard      the ranking, always on screen
      └─ RankSlot       one numbered slot
         └─ Tooltip     the bubble that appears on hover
```
