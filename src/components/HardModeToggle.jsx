import { useId } from 'react';
import Tooltip from './Tooltip.jsx';
import './HardModeToggle.css';

const TOOLTIP =
  'Hard mode locks every item once you rank it. Switching during a game restarts the game.';

// The switch for hard mode. "isLarge" is for the start screen, where it should stand out.
export default function HardModeToggle({ isOn, onChange, isLarge = false }) {
  const tooltipId = useId();

  return (
    <Tooltip id={tooltipId} text={TOOLTIP}>
      <button
        type="button"
        role="switch"
        className={isLarge ? 'hard-mode-toggle hard-mode-toggle--large' : 'hard-mode-toggle'}
        aria-checked={isOn}
        aria-describedby={tooltipId}
        onClick={() => onChange(!isOn)}
      >
        Hard mode
        <span className="hard-mode-toggle__track" />
      </button>
    </Tooltip>
  );
}
