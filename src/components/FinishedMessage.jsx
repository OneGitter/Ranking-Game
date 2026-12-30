import './FinishedMessage.css';

// Takes the current item's place once every slot is filled. The ranking stays where it is.
export default function FinishedMessage({ onPlayAgain }) {
  return (
    <div className="finished-message">
      <h2 className="finished-message__title">Your ranking is complete</h2>
      <p className="finished-message__text">Play again for a freshly shuffled list.</p>
      <button type="button" className="finished-message__button" onClick={onPlayAgain}>
        Play again
      </button>
    </div>
  );
}
