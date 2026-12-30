import { RANK_COUNT } from '../config.js';
import RankSlot from './RankSlot.jsx';
import './RankingBoard.css';

// On phones turned sideways, the slots are split into two columns of this many rows.
const SIDEWAYS_ROWS = Math.ceil(RANK_COUNT / 2);

// The ranking itself. It stays on screen the whole time.
// "mover" comes from useItemMover.js and handles moving ranked items.
// "isPaused" fades the ranking and makes it ignore clicks, before a game and during a question.
export default function RankingBoard({
  ranking,
  currentItem,
  canMoveItems,
  mover,
  isPaused,
  onSlotClick,
}) {
  const { movingFrom, drag, getDragHandlers } = mover;
  const movingItem = movingFrom === null ? null : ranking[movingFrom];

  return (
    <section
      className={drag ? 'ranking-board ranking-board--dragging' : 'ranking-board'}
      aria-labelledby="ranking-board-title"
      inert={isPaused}
    >
      <h2 id="ranking-board-title" className="ranking-board__title">
        Your ranking
      </h2>

      <ol className="ranking-board__slots" style={{ '--sideways-rows': SIDEWAYS_ROWS }}>
        {ranking.map((item, slot) => (
          <RankSlot
            key={slot}
            rank={slot + 1}
            item={item}
            currentItem={currentItem}
            movingItem={movingItem}
            isMovable={canMoveItems && item !== null}
            isDropTarget={drag?.overSlot === slot && slot !== movingFrom}
            drag={slot === movingFrom ? drag : null}
            dragHandlers={getDragHandlers(slot)}
            onClick={(event) => onSlotClick(slot, event)}
          />
        ))}
      </ol>
    </section>
  );
}
