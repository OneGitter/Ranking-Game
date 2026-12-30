import Button from './Button.jsx';
import HardModeToggle from './HardModeToggle.jsx';
import './FinishedMessage.css';

// Takes the current item's place once every slot is filled. The ranking stays where it is.
// "children" is the helper text. The toggle is there to choose the mode of the next game.
export default function FinishedMessage({ isHardMode, onHardModeChange, onPlayAgain, children }) {
  return (
    <div className="finished-message">
      <h2 className="finished-message__title">Your ranking is complete</h2>
      {children}
      <div className="finished-message__actions">
        <Button onClick={onPlayAgain}>Play again</Button>
        <HardModeToggle isOn={isHardMode} onChange={onHardModeChange} />
      </div>
    </div>
  );
}
