import { useState } from 'react';
import { RANK_COUNT } from '../config.js';
import { shuffle } from '../utils/shuffle.js';

// Shuffles the full list, takes the items for one game, and starts with every slot empty.
function createGame(allItems) {
  return {
    // The items for this game, in the order they will appear.
    queue: shuffle(allItems).slice(0, RANK_COUNT),
    // One entry per slot: ranking[0] is rank 1. null means the slot is empty.
    ranking: Array(RANK_COUNT).fill(null),
  };
}

// All the rules of the game are here. The components only show what this returns.
export function useRankingGame(allItems) {
  const [game, setGame] = useState(() => createGame(allItems));
  const { queue, ranking } = game;

  // Items are ranked in queue order, so the number already placed points at the next one.
  const placedCount = ranking.filter((item) => item !== null).length;
  const currentItem = queue[placedCount] ?? null; // null once every slot is filled

  function placeCurrentItem(slotIndex) {
    const isTaken = ranking[slotIndex] !== null;
    if (isTaken) return; // placements are final

    const newRanking = [...ranking];
    newRanking[slotIndex] = currentItem;
    setGame({ queue, ranking: newRanking });
  }

  function startNewGame() {
    setGame(createGame(allItems));
  }

  return { ranking, currentItem, placedCount, placeCurrentItem, startNewGame };
}
