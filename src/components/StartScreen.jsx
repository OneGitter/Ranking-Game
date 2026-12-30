import Button from './Button.jsx';
import HardModeToggle from './HardModeToggle.jsx';
import './StartScreen.css';

// Shown before the first game, where the current item goes later. It draws attention to
// hard mode, because switching it later restarts the game.
export default function StartScreen({ isHardMode, onHardModeChange, onStart }) {
  return (
    <div className="start-screen">
      <div className={isHardMode ? 'start-screen__mode start-screen__mode--hard' : 'start-screen__mode'}>
        <HardModeToggle isOn={isHardMode} onChange={onHardModeChange} isLarge />
        <p className="start-screen__effect">
          {isHardMode
            ? 'On: every item is locked once you rank it.'
            : 'Off: you can move items after ranking them.'}
        </p>
        <p className="start-screen__note">You can switch later, but that restarts the game.</p>
      </div>

      <Button onClick={onStart}>Start game</Button>
    </div>
  );
}
