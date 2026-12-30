import { useState } from 'react';
import { RANK_COUNT } from '../config.js';
import './HowToPlay.css';

// The rules in four steps.
// Laptop: always visible. Phone: opens from a button, which leaves more room for the ranking.
export default function HowToPlay() {
  const [isOpen, setIsOpen] = useState(false); // only used on phones

  return (
    <div className={isOpen ? 'how-to-play how-to-play--open' : 'how-to-play'}>
      <button
        type="button"
        className="how-to-play__button"
        aria-expanded={isOpen}
        aria-controls="how-to-play-steps"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? 'Close' : 'How to play'}
      </button>

      {/* Covers the game while the steps are open. A tap outside the steps then only closes
          them. Without it, the same tap would also place the current item in a slot. */}
      {isOpen && <div className="how-to-play__backdrop" onClick={() => setIsOpen(false)} />}

      <div id="how-to-play-steps" className="how-to-play__steps">
        <h2 className="how-to-play__title">How to play</h2>
        <ol className="how-to-play__list">
          <li>You get {RANK_COUNT} items, but see only one at a time.</li>
          <li>Rank each one from 1 (best) to {RANK_COUNT} (worst).</li>
          <li>To move a ranked item, drag it, or pick it and then its new slot.</li>
          <li>In hard mode, ranked items are locked.</li>
        </ol>
      </div>
    </div>
  );
}
