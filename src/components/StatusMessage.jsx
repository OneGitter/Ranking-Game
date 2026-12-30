import './StatusMessage.css';

// A full-page message, shown while the item list loads or when it can't be used.
export default function StatusMessage({ title, children }) {
  return (
    <main className="status-message">
      <h1 className="status-message__title">{title}</h1>
      {children && <p className="status-message__text">{children}</p>}
    </main>
  );
}
