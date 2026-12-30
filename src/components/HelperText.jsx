import { RANK_COUNT } from '../config.js';
import './HelperText.css';

function getMessage(placedCount) {
  const isFirstItem = placedCount === 0;
  const isLastItem = placedCount === RANK_COUNT - 1;

  if (isFirstItem) {
    return `Pick a slot, from 1 (best) to ${RANK_COUNT} (worst). Choose carefully: you can't move it later.`;
  }

  if (isLastItem) {
    return 'This is the last one, so it goes in the only empty slot left.';
  }

  return "Where does this one belong? Pick any empty slot. Placed items can't be moved.";
}

// Tells you what to do next. The message depends on how far into the game you are.
export default function HelperText({ placedCount }) {
  return <p className="helper-text">{getMessage(placedCount)}</p>;
}
