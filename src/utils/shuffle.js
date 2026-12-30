// Returns a new array with the same entries in random order (Fisher-Yates shuffle).
// Every possible order is equally likely, and the original array isn't changed.
export function shuffle(list) {
  const shuffled = [...list];

  for (let last = shuffled.length - 1; last > 0; last--) {
    const random = Math.floor(Math.random() * (last + 1));
    [shuffled[last], shuffled[random]] = [shuffled[random], shuffled[last]];
  }

  return shuffled;
}
