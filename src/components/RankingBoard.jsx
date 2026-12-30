import { RANK_COUNT } from '../config.js';
import RankSlot from './RankSlot.jsx';
import './RankingBoard.css';

// On phones turned sideways, the slots are split into two columns of this many rows.
const SIDEWAYS_ROWS = Math.ceil(RANK_COUNT / 2);

// The ranking itself. It stays on screen for the whole game.
export default function RankingBoard({ ranking, currentItem, onPlace }) {
  return (
    <section className="ranking-board" aria-labelledby="ranking-board-title">
      <h2 id="ranking-board-title" className="ranking-board__title">
        Your ranking
      </h2>

      <ol className="ranking-board__slots" style={{ '--sideways-rows': SIDEWAYS_ROWS }}>
        {ranking.map((item, index) => (
          <RankSlot
            key={index}
            rank={index + 1}
            item={item}
            currentItem={currentItem}
            onPlace={() => onPlace(index)}
          />
        ))}
      </ol>
    </section>
  );
}
