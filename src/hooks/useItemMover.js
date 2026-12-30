import { useEffect, useRef, useState } from 'react';

// How far a press has to travel, in pixels, to count as a drag and not as a click or tap.
const DRAG_DISTANCE = 8;

// Finds the slot at a point on the screen. Every slot has its position in "data-slot".
function findSlotAt(x, y) {
  const slot = document.elementFromPoint(x, y)?.closest('[data-slot]');
  return slot ? Number(slot.dataset.slot) : null;
}

// Lets the player move ranked items in two ways:
//  - Drag an item to another slot. This is what getDragHandlers() is for.
//  - Pick an item (click, tap or Enter), then pick its new slot: pickItem() and finishMove().
// Both end in moveItem(), which belongs to the rules in useRankingGame.js.
export function useItemMover({ ranking, canMoveItems, moveItem }) {
  const [movingFrom, setMovingFrom] = useState(null); // the slot of the item being moved
  const [drag, setDrag] = useState(null); // only during a drag: { x, y, overSlot }
  const press = useRef(null); // a press on a ranked item, which may turn into a drag
  const dragEndedAt = useRef(-Infinity); // when the last drag ended, in milliseconds

  function stopMoving() {
    press.current = null;
    setMovingFrom(null);
    setDrag(null);
  }

  function finishMove(toSlot) {
    moveItem(movingFrom, toSlot);
    stopMoving();
  }

  // Letting go after a drag also counts as a click, at practically the same moment.
  // The slots use this to tell it apart from a real click.
  function isEndOfDrag(clickEvent) {
    return clickEvent.timeStamp - dragEndedAt.current < 50;
  }

  // Escape puts a picked item back.
  const isPicked = movingFrom !== null && drag === null;
  useEffect(() => {
    if (!isPicked) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMovingFrom(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPicked]);

  // The event handlers that make a slot draggable. These events cover mouse, finger and pen.
  function getDragHandlers(slot) {
    const isMovable = canMoveItems && ranking[slot] !== null;
    if (!isMovable) return {};

    return {
      onPointerDown(event) {
        const isMainPointer = event.isPrimary && event.button === 0; // first finger or main button
        if (!isMainPointer) return;

        const { pointerId, clientX, clientY } = event;
        press.current = { pointerId, startX: clientX, startY: clientY, isDrag: false };
        event.currentTarget.setPointerCapture(pointerId); // keep following it outside the slot
      },

      onPointerMove(event) {
        if (press.current?.pointerId !== event.pointerId) return;

        const x = event.clientX - press.current.startX;
        const y = event.clientY - press.current.startY;
        if (Math.hypot(x, y) >= DRAG_DISTANCE) press.current.isDrag = true;
        if (!press.current.isDrag) return;

        setMovingFrom(slot);
        setDrag({ x, y, overSlot: findSlotAt(event.clientX, event.clientY) });
      },

      onPointerUp(event) {
        if (press.current?.pointerId !== event.pointerId) return;

        const { isDrag } = press.current;
        press.current = null;
        if (!isDrag) return; // a plain click or tap, which the slot handles

        dragEndedAt.current = event.timeStamp;
        const toSlot = findSlotAt(event.clientX, event.clientY);
        if (toSlot !== null) moveItem(slot, toSlot);
        stopMoving();
      },

      onPointerCancel: stopMoving,
    };
  }

  return {
    movingFrom,
    drag,
    pickItem: setMovingFrom,
    finishMove,
    stopMoving,
    isEndOfDrag,
    getDragHandlers,
  };
}
