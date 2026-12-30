import { useState } from 'react';
import { RANK_COUNT } from '../config.js';
import { useItemMover } from '../hooks/useItemMover.js';
import { useRankingGame } from '../hooks/useRankingGame.js';
import CurrentItem from './CurrentItem.jsx';
import FinishedMessage from './FinishedMessage.jsx';
import HardModeToggle from './HardModeToggle.jsx';
import Header from './Header.jsx';
import HelperText from './HelperText.jsx';
import HowToPlay from './HowToPlay.jsx';
import Progress from './Progress.jsx';
import RankingBoard from './RankingBoard.jsx';
import RestartQuestion from './RestartQuestion.jsx';
import StartScreen from './StartScreen.jsx';
import './Game.css';

// Puts the whole screen together: the play side, and the ranking next to it.
export default function Game({ items }) {
  const {
    stage, // 'ready', 'playing' or 'finished'
    ranking,
    currentItem,
    placedCount,
    isHardMode,
    canMoveItems,
    startGame,
    placeCurrentItem,
    moveItem,
    changeHardMode,
  } = useRankingGame(items);

  const mover = useItemMover({ ranking, canMoveItems, moveItem });
  const isMoving = mover.movingFrom !== null;

  const [isAskingToRestart, setIsAskingToRestart] = useState(false);

  // Used for both "Start game" and "Play again".
  function handleStart() {
    mover.stopMoving();
    startGame();
  }

  // A click on a slot can mean three things, depending on what's going on.
  function handleSlotClick(slot, event) {
    if (mover.isEndOfDrag(event)) return;

    if (isMoving) mover.finishMove(slot);
    else if (ranking[slot] === null) placeCurrentItem(slot);
    else if (canMoveItems) mover.pickItem(slot);
  }

  function handleHardModeChange(isOn) {
    mover.stopMoving();

    const wouldLoseRanking = stage === 'playing' && placedCount > 0;
    if (wouldLoseRanking) setIsAskingToRestart(!isAskingToRestart);
    else changeHardMode(isOn);
  }

  function handleRestart() {
    setIsAskingToRestart(false);
    changeHardMode(!isHardMode); // this also starts a new game
  }

  const helperText = (
    <HelperText placedCount={placedCount} canMoveItems={canMoveItems} isMoving={isMoving} />
  );

  return (
    <main className="game">
      <div className="game__play-side">
        <Header />
        <HowToPlay />

        {/* aria-live makes screen readers announce what changes in here, like each new item. */}
        <section className="game__play-area" aria-label="Current item" aria-live="polite">
          {stage === 'ready' && (
            <StartScreen
              isHardMode={isHardMode}
              onHardModeChange={handleHardModeChange}
              onStart={handleStart}
            />
          )}

          {stage === 'playing' && (
            <>
              <div className="game__status">
                <Progress placedCount={placedCount} />
                <HardModeToggle isOn={isHardMode} onChange={handleHardModeChange} />
              </div>
              <CurrentItem
                item={currentItem}
                cardsLeft={RANK_COUNT - placedCount - 1}
                isOnHold={isMoving}
              />
              {helperText}
            </>
          )}

          {isAskingToRestart && (
            <RestartQuestion
              isHardMode={isHardMode}
              placedCount={placedCount}
              onRestart={handleRestart}
              onKeepPlaying={() => setIsAskingToRestart(false)}
            />
          )}

          {stage === 'finished' && (
            <FinishedMessage
              isHardMode={isHardMode}
              onHardModeChange={handleHardModeChange}
              onPlayAgain={handleStart}
            >
              {helperText}
            </FinishedMessage>
          )}
        </section>
      </div>

      <RankingBoard
        ranking={ranking}
        currentItem={currentItem}
        canMoveItems={canMoveItems}
        mover={mover}
        isPaused={stage === 'ready' || isAskingToRestart}
        onSlotClick={handleSlotClick}
      />
    </main>
  );
}
