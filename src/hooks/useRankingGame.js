import { useState } from 'react';
import { RANK_COUNT } from '../config.js';
import { shuffle } from '../utils/shuffle.js';

// One entry per slot: the first is rank 1. null means the slot is empty.
const EMPTY_RANKING = Array(RANK_COUNT).fill(null);

// What there is before the first game: empty slots, and no items yet.
const NO_GAME = { queue: [], ranking: EMPTY_RANKING, isHardMode: false };

// Shuffles the full list, takes the items for one game, and starts with every slot empty.
function createGame(allItems, isHardMode) {
  const queue = shuffle(allItems).slice(0, RANK_COUNT); // in the order they will appear
  return { queue, ranking: EMPTY_RANKING, isHardMode };
}

function getStage(queue, placedCount) {
  if (queue.length === 0) return 'ready'; // the start screen
  if (placedCount < RANK_COUNT) return 'playing';
  return 'finished';
}

// All the rules of the game are here. The components only show what this returns.
export function useRankingGame(allItems) {
  const [game, setGame] = useState(NO_GAME);

  // The hard mode toggle. After a game it can differ from game.isHardMode, because by then
  // it's a choice for the next game and shouldn't unlock or lock the finished one.
  const [isHardMode, setIsHardMode] = useState(false);

  const { queue, ranking } = game;

  // Items are ranked in queue order, so the number already placed points at the next one.
  const placedCount = ranking.filter((item) => item !== null).length;
  const currentItem = queue[placedCount] ?? null; // null when there's nothing left to rank

  const stage = getStage(queue, placedCount);
  const canMoveItems = stage !== 'ready' && !game.isHardMode;

  function startGame() {
    setGame(createGame(allItems, isHardMode));
  }

  function placeCurrentItem(slot) {
    const isTaken = ranking[slot] !== null;
    if (isTaken) return;

    const newRanking = [...ranking];
    newRanking[slot] = currentItem;
    setGame({ ...game, ranking: newRanking });
  }

  // Moves a ranked item to another slot. If that slot is taken, the two items swap places.
  function moveItem(fromSlot, toSlot) {
    if (!canMoveItems) return; // in hard mode, ranked items are locked

    const newRanking = [...ranking];
    newRanking[toSlot] = ranking[fromSlot];
    newRanking[fromSlot] = ranking[toSlot];
    setGame({ ...game, ranking: newRanking });
  }

  // Switching restarts a game that has ranked items, so the screen asks the player first.
  function changeHardMode(isOn) {
    setIsHardMode(isOn);

    if (stage !== 'playing') return; // it will apply to the next game
    if (placedCount === 0) setGame({ ...game, isHardMode: isOn });
    else setGame(createGame(allItems, isOn));
  }

  return {
    stage,
    ranking,
    currentItem,
    placedCount,
    isHardMode,
    canMoveItems,
    startGame,
    placeCurrentItem,
    moveItem,
    changeHardMode,
  };
}
