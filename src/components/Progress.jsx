import { RANK_COUNT } from '../config.js';
import './Progress.css';

// Shows how far into the game you are.
export default function Progress({ placedCount }) {
  return <p className="progress">{`Item ${placedCount + 1} of ${RANK_COUNT}`}</p>;
}
