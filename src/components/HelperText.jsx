import { RANK_COUNT } from '../config.js';
import './HelperText.css';

const MOVING_MESSAGE = 'Moving an item. Choose its new slot, or put it back to cancel.';

const NORMAL_MESSAGES = {
  first: `Pick a slot, from 1 (best) to ${RANK_COUNT} (worst). You can move the item later.`,
  middle: 'Pick any empty slot. To move a ranked item, drag it, or pick it and then its new slot.',
  last: 'This is the last one, so it goes in the only empty slot left. You can still move the others.',
  finished: 'You can still move items around. Play again for a freshly shuffled list.',
};

const HARD_MODE_MESSAGES = {
  first: `Pick a slot, from 1 (best) to ${RANK_COUNT} (worst). Choose carefully: you can't move it later.`,
  middle: "Where does this one belong? Pick any empty slot. Ranked items can't be moved.",
  last: 'This is the last one, so it goes in the only empty slot left.',
  finished: 'Play again for a freshly shuffled list.',
};

// Tells you what to do next, depending on the mode and how far into the game you are.
export default function HelperText({ placedCount, canMoveItems, isMoving }) {
  const messages = canMoveItems ? NORMAL_MESSAGES : HARD_MODE_MESSAGES;

  let message = messages.middle;
  if (placedCount === 0) message = messages.first;
  if (placedCount === RANK_COUNT - 1) message = messages.last;
  if (placedCount === RANK_COUNT) message = messages.finished;
  if (isMoving) message = MOVING_MESSAGE;

  return <p className="helper-text">{message}</p>;
}
