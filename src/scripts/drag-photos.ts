// Draggable polaroids, like the About photos in Framer.
// Framer settings: free drag in any direction, the photo stays where you drop
// it (no snap-back, no momentum), and it grows to 105% while held.
//
// Any element with `data-draggable` can be dragged. The script only stores how
// far it has moved in two CSS variables (--drag-x, --drag-y); the CSS adds
// them to the element's own position, so the layout code stays in CSS.

let topLayer = 10; // the last photo you touched sits on top of the others

document.querySelectorAll<HTMLElement>('[data-draggable]').forEach((el) => {
  let offsetX = 0;
  let offsetY = 0;
  let startX = 0;
  let startY = 0;
  let activePointer: number | null = null; // the finger/mouse doing the dragging

  el.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || activePointer !== null) return; // left button, touch or pen
    event.preventDefault(); // stops the browser from dragging the <img> file
    activePointer = event.pointerId;
    try {
      el.setPointerCapture(event.pointerId); // keep receiving moves outside the photo
    } catch {
      // not available for every pointer; the drag still works over the photo
    }
    startX = event.clientX - offsetX;
    startY = event.clientY - offsetY;
    el.style.zIndex = String(++topLayer);
    el.classList.add('is-dragging');
  });

  // Moves and releases are watched on the whole window, so a fast drag that
  // slips off the photo keeps going.
  window.addEventListener('pointermove', (event) => {
    if (event.pointerId !== activePointer) return;
    offsetX = event.clientX - startX;
    offsetY = event.clientY - startY;
    el.style.setProperty('--drag-x', `${offsetX}px`);
    el.style.setProperty('--drag-y', `${offsetY}px`);
  });

  const drop = (event: PointerEvent) => {
    if (event.pointerId !== activePointer) return;
    activePointer = null;
    el.classList.remove('is-dragging');
  };
  window.addEventListener('pointerup', drop);
  window.addEventListener('pointercancel', drop);
});
