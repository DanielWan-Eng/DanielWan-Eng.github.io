// Cursor-following tilt for the project cards (Framer "3D Hover", effect
// "evade", tilt limit 3°). The side of the card under the cursor dips away
// from you; the CSS in ProjectCard.astro adds the 105% growth.
//
// One listener for the whole page, so it also works for the carousel's
// repeated cards. It only stores two CSS variables per card.

const TILT_LIMIT = 3; // degrees, from Framer

const canHover = window.matchMedia('(hover: hover)');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.addEventListener('pointermove', (event) => {
  if (!canHover.matches || reduceMotion.matches) return;
  const card = (event.target as Element | null)?.closest<HTMLElement>('.project-card');
  if (!card) return;

  const box = card.getBoundingClientRect();
  // Cursor position across the card, from -1 (left/top) to 1 (right/bottom)
  const x = ((event.clientX - box.left) / box.width) * 2 - 1;
  const y = ((event.clientY - box.top) / box.height) * 2 - 1;

  // "Evade": the edge nearest the cursor tips away from the viewer
  card.style.setProperty('--tilt-x', `${(-y * TILT_LIMIT).toFixed(2)}deg`);
  card.style.setProperty('--tilt-y', `${(x * TILT_LIMIT).toFixed(2)}deg`);
});

// Level out again when the cursor leaves a card
document.addEventListener('pointerout', (event) => {
  const card = (event.target as Element | null)?.closest<HTMLElement>('.project-card');
  if (card && !card.contains(event.relatedTarget as Node | null)) {
    card.style.removeProperty('--tilt-x');
    card.style.removeProperty('--tilt-y');
  }
});
