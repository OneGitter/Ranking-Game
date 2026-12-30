import { RANK_COUNT } from '../config.js';
import './Header.css';

// The game's name and a one-line summary of what you do.
export default function Header() {
  return (
    <header className="header">
      <h1 className="header__title">Ranking Game</h1>
      <p className="header__summary">Rank {RANK_COUNT} things, one at a time.</p>
    </header>
  );
}
