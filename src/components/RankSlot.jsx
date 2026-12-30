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

// "movingItem" is the ranked item being moved, if there is one.
function getTooltipText({ rank, item, currentItem, movingItem, isMovable }) {
  if (movingItem && movingItem === item) return `Put “${item}” back`;
  if (movingItem && item) return `Swap “${movingItem}” with “${item}”`;
  if (movingItem) return `Move “${movingItem}” to number ${rank}`;

  if (!item) return `Place “${currentItem}” at number ${rank}`;
  if (isMovable) return `Drag “${item}” to move it, or click it and then its new slot.`;
  return `“${item}” is locked. Ranked items can't be moved in hard mode.`;
}

// One numbered slot of the ranking.
// "drag" is how far the item has been dragged, { x, y }, or null when it isn't being dragged.
// "isDropTarget" is true while another item is being dragged over this slot.
export default function RankSlot({
  rank,
  item,
  currentItem,
  movingItem,
  isMovable,
  isDropTarget,
  drag,
  dragHandlers,
  onClick,
}) {
  const tooltipId = useId();
  const isFilled = item !== null;
  const isPicked = isFilled && item === movingItem && !drag;

  const classNames = [
    'rank-slot',
    isFilled ? 'rank-slot--filled' : 'rank-slot--empty',
    isMovable && 'rank-slot--movable',
    isPicked && 'rank-slot--picked',
    drag && 'rank-slot--dragging',
    isDropTarget && 'rank-slot--drop-target',
  ];

  return (
    <li className={classNames.filter(Boolean).join(' ')} data-slot={rank - 1}>
      <Tooltip
        id={tooltipId}
        text={getTooltipText({ rank, item, currentItem, movingItem, isMovable })}
        side="left"
      >
        <button
          type="button"
          className="rank-slot__button"
          aria-disabled={isFilled && !isMovable}
          aria-describedby={tooltipId}
          onClick={onClick}
          {...dragHandlers}
        >
          <span className="rank-slot__number">{rank}</span>
          {/* A new key makes React redraw the box when its item changes, which replays its animation. */}
          <span
            key={item ?? 'empty'}
            className="rank-slot__box"
            style={drag ? { transform: `translate(${drag.x}px, ${drag.y}px)` } : undefined}
          >
            <span className="rank-slot__text">{isFilled ? item : getEmptyLabel(rank)}</span>
            {!isFilled && <span className="visually-hidden">Empty slot</span>}
          </span>
        </button>
      </Tooltip>
    </li>
  );
}
