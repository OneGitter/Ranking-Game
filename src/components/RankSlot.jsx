import { useId } from 'react';
import { RANK_COUNT } from '../config.js';
import Tooltip from './Tooltip.jsx';
import './RankSlot.css';

// Marks which end of the ranking is which, while those slots are still empty.
function getEmptyLabel(rank) {
  if (rank === 1) return 'Best';
  if (rank === RANK_COUNT) return 'Worst';
  return '';
}

// One numbered slot. Click an empty one to place the current item; a filled one is locked.
export default function RankSlot({ rank, item, currentItem, onPlace }) {
  const tooltipId = useId();
  const isFilled = item !== null;

  const tooltipText = isFilled
    ? `“${item}” is locked in. Placed items can't be moved.`
    : `Place “${currentItem}” at number ${rank}`;

  return (
    <li className={isFilled ? 'rank-slot rank-slot--filled' : 'rank-slot rank-slot--empty'}>
      <Tooltip id={tooltipId} text={tooltipText}>
        <button
          type="button"
          className="rank-slot__button"
          aria-disabled={isFilled}
          aria-describedby={tooltipId}
          onClick={onPlace}
        >
          <span className="rank-slot__number">{rank}</span>
          <span className="rank-slot__box">
            <span className="rank-slot__text">{isFilled ? item : getEmptyLabel(rank)}</span>
            {!isFilled && <span className="visually-hidden">Empty slot</span>}
          </span>
        </button>
      </Tooltip>
    </li>
  );
}
