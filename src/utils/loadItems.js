import { ITEMS_FILE, RANK_COUNT } from '../config.js';

// Reads the JSON file and returns its contents as an array of strings.
// If the file can't be used, it throws an error whose message is shown to the player.
export async function loadItems() {
  const text = await readFile();
  const items = parseItems(text);

  if (items.length < RANK_COUNT) {
    throw new Error(
      `The game needs at least ${RANK_COUNT} different items, but ${ITEMS_FILE} has ${items.length}.`,
    );
  }

  return items;
}

async function readFile() {
  // "no-cache" makes the browser check for a newer file, so edits show up on refresh.
  const url = import.meta.env.BASE_URL + ITEMS_FILE;
  const response = await fetch(url, { cache: 'no-cache' }).catch(() => null);

  // For a missing file, some servers (Vite's included) send back the app's own HTML page.
  const isWebPage = response?.headers.get('content-type')?.includes('text/html');

  if (!response?.ok || isWebPage) {
    throw new Error(`${ITEMS_FILE} couldn't be loaded. Check that it's in the "public" folder.`);
  }

  return response.text();
}

function parseItems(text) {
  let data;

  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(
      `${ITEMS_FILE} isn't valid JSON. Look for a missing quote mark, or a missing or extra comma.`,
    );
  }

  const isListOfText = Array.isArray(data) && data.every((item) => typeof item === 'string');

  if (!isListOfText) {
    throw new Error(`${ITEMS_FILE} should be a plain list of text, like ["Pizza", "Sushi"].`);
  }

  // Leave out blank entries and repeats, so the same thing never comes up twice in a game.
  const cleaned = data.map((item) => item.trim()).filter((item) => item !== '');
  return [...new Set(cleaned)];
}
