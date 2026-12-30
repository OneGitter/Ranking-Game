import './Button.css';

// The game's standard button. Use kind="secondary" for the quieter choice of two.
export default function Button({ kind = 'primary', onClick, children }) {
  return (
    <button type="button" className={`button button--${kind}`} onClick={onClick}>
      {children}
    </button>
  );
}
