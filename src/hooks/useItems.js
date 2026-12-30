import { useEffect, useState } from 'react';
import { loadItems } from '../utils/loadItems.js';

// Loads the item list once, when the app opens.
// "status" is 'loading', then either 'ready' (use "items") or 'error' (show "error").
export function useItems() {
  const [state, setState] = useState({ status: 'loading', items: [], error: '' });

  useEffect(() => {
    let isCancelled = false;

    loadItems()
      .then((items) => {
        if (!isCancelled) setState({ status: 'ready', items, error: '' });
      })
      .catch((error) => {
        if (!isCancelled) setState({ status: 'error', items: [], error: error.message });
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  return state;
}
