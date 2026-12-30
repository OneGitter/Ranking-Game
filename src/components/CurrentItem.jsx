import { RANK_COUNT } from '../config.js';
import './CurrentItem.css';

// Draws one more card edge below the top card for every item still to come,
// so the pile gets thinner as you play.
function getPileShadow(cardsLeft) {
  const layers = ['0 1px 0 var(--card-edge)'];

  for (let n = 1; n <= cardsLeft; n++) {
    layers.push(`0 calc(${n} * var(--pile-step)) 0 var(--card)`);
    layers.push(`0 calc(${n} * var(--pile-step) + 1px) 0 var(--card-edge)`);
  }

  return layers.join(', ');
}

// Space kept free below the card, enough for the pile at its thickest.
const PILE_SPACE = `calc(${RANK_COUNT - 1} * var(--pile-step) + 1px)`;

// Names with more letters than this get smaller text, so the card doesn't grow.
const LONG_NAME_LENGTH = 40;

// The card with the item you have to rank now. "isOnHold" fades it while a ranked item is being moved.
export default function CurrentItem({ item, cardsLeft, isOnHold }) {
  const isLong = item.length > LONG_NAME_LENGTH;
  const nameClass = isLong ? 'current-item__name current-item__name--long' : 'current-item__name';

  const pileStyle = { boxShadow: getPileShadow(cardsLeft), marginBottom: PILE_SPACE };

  return (
    <div className={isOnHold ? 'current-item current-item--on-hold' : 'current-item'} style={pileStyle}>
      {/* A new key makes React redraw the name, which replays its entrance animation. */}
      <p key={item} className={nameClass}>
        {item}
      </p>
    </div>
  );
}
