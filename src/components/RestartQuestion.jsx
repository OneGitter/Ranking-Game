import Button from './Button.jsx';
import './RestartQuestion.css';

// Asked when hard mode is switched during a game, so one stray tap can't wipe the ranking.
export default function RestartQuestion({ isHardMode, placedCount, onRestart, onKeepPlaying }) {
  const title = isHardMode ? 'Turn off hard mode?' : 'Turn on hard mode?';
  const effect = isHardMode
    ? "You'll be able to move ranked items."
    : 'Every item will lock once you rank it.';
  const loss = placedCount === 1 ? 'your ranked item' : `your ${placedCount} ranked items`;

  return (
    <div className="restart-question">
      <h2 className="restart-question__title">{title}</h2>
      <p className="restart-question__text">
        {effect} This restarts the game and clears {loss}.
      </p>
      <div className="restart-question__buttons">
        <Button onClick={onRestart}>Restart</Button>
        <Button kind="secondary" onClick={onKeepPlaying}>
          Keep playing
        </Button>
      </div>
    </div>
  );
}
