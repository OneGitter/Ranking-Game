import './Tooltip.css';

// Shows a small bubble when you hover over the children, or reach them with the keyboard.
// Give the child aria-describedby={id} so screen readers read the bubble's text too.
// side="left" puts the bubble to the left on laptops. Otherwise it's above.
export default function Tooltip({ id, text, side = 'above', children }) {
  return (
    <div className={`tooltip tooltip--${side}`}>
      {children}
      {/* A new key restarts the bubble's delay when its text changes. */}
      <span key={text} id={id} role="tooltip" className="tooltip__bubble">
        {text}
      </span>
    </div>
  );
}
