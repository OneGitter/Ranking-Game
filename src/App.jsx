import Game from './components/Game.jsx';
import StatusMessage from './components/StatusMessage.jsx';
import { useItems } from './hooks/useItems.js';

// Loads the list of things to rank, then starts the game with it.
export default function App() {
  const { status, items, error } = useItems();

  if (status === 'loading') {
    return <StatusMessage title="Loading the game…" />;
  }

  if (status === 'error') {
    return (
      <StatusMessage title="The game can't start yet">
        {error} Once that's fixed, refresh this page.
      </StatusMessage>
    );
  }

  return <Game items={items} />;
}
