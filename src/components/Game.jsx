import { RANK_COUNT } from '../config.js';
import { useRankingGame } from '../hooks/useRankingGame.js';
import CurrentItem from './CurrentItem.jsx';
import FinishedMessage from './FinishedMessage.jsx';
import Header from './Header.jsx';
import HelperText from './HelperText.jsx';
import HowToPlay from './HowToPlay.jsx';
import Progress from './Progress.jsx';
import RankingBoard from './RankingBoard.jsx';
import './Game.css';

// Puts the whole screen together: the play side, and the ranking next to it.
export default function Game({ items }) {
  const { ranking, currentItem, placedCount, placeCurrentItem, startNewGame } =
    useRankingGame(items);

  const isFinished = placedCount === RANK_COUNT;

  return (
    <main className="game">
      <div className="game__play-side">
        <Header />
        <HowToPlay />

        {/* aria-live makes screen readers announce each new item. */}
        <section className="game__play-area" aria-label="Current item" aria-live="polite">
          {isFinished ? (
            <FinishedMessage onPlayAgain={startNewGame} />
          ) : (
            <>
              <Progress placedCount={placedCount} />
              <CurrentItem item={currentItem} cardsLeft={RANK_COUNT - placedCount - 1} />
              <HelperText placedCount={placedCount} />
            </>
          )}
        </section>
      </div>

      <RankingBoard ranking={ranking} currentItem={currentItem} onPlace={placeCurrentItem} />
    </main>
  );
}
