// Smooth mouse-wheel scrolling, matching the Framer site's feel.
//
// Framer's "Smooth Scroll" component uses the Lenis library. This does the
// same thing in a few lines, without adding a library:
//   - the mouse wheel moves a *target* position;
//   - every frame, the page covers a fixed share of the distance left to the
//     target (Lenis's "lerp" mode). Far from the target it moves fast, close
//     to it it slows down, so it glides and settles. Because it is one
//     continuous chase rather than a new animation per wheel tick, fast
//     scrolling stays smooth and steady in both directions;
//   - touch screens, the keyboard and dragging the scrollbar stay native
//     (Lenis leaves those alone by default too);
//   - it switches off for people who ask for reduced motion.

// How much of the remaining distance to cover per 1/60s frame (Lenis's
// default is 0.1). Higher = snappier, lower = floatier.
const LERP = 0.1;

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let current = window.scrollY; // where the page is (kept as a decimal, not rounded)
let target = window.scrollY; // where the page is heading
let animating = false;
let lastTime = 0;

const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

function frame(now: number) {
  if (!animating) return;
  // Frame-rate independent: the same feel at 60Hz and 144Hz
  const dt = Math.min((now - lastTime) / 1000, 0.1);
  lastTime = now;
  current += (target - current) * (1 - Math.exp(-60 * LERP * dt));

  if (Math.abs(target - current) < 0.5) {
    current = target;
    animating = false;
  }
  window.scrollTo(0, current);
  if (animating) requestAnimationFrame(frame);
}

// True if the wheel is over something that scrolls by itself (a scrollable
// box inside the page): leave that to the browser.
function insideScrollableBox(el: EventTarget | null, deltaY: number): boolean {
  let node = el instanceof Element ? el : null;
  while (node && node !== document.body && node !== document.documentElement) {
    const { overflowY } = getComputedStyle(node);
    const canScroll = (overflowY === 'auto' || overflowY === 'scroll') && node.scrollHeight > node.clientHeight;
    if (canScroll) {
      const atTop = node.scrollTop <= 0;
      const atBottom = node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
      if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) return true;
    }
    node = node.parentElement;
  }
  return false;
}

window.addEventListener(
  'wheel',
  (event) => {
    if (reduceMotion.matches) return;
    if (event.ctrlKey) return; // pinch / Ctrl+wheel zoom
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return; // sideways scrolling
    if (insideScrollableBox(event.target, event.deltaY)) return;

    event.preventDefault();

    // Wheel distance in pixels (some mice report lines or pages instead)
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;

    if (!animating) {
      // Start from wherever the page really is (it may have been moved by
      // the keyboard, the scrollbar or a link since the last glide)
      current = target = window.scrollY;
    }
    target = Math.min(Math.max(target + event.deltaY * unit, 0), maxScroll());

    if (!animating) {
      animating = true;
      lastTime = performance.now();
      requestAnimationFrame(frame);
    }
  },
  { passive: false },
);

// Any other kind of scrolling takes over immediately
const stop = () => {
  animating = false;
};
window.addEventListener('keydown', stop);
window.addEventListener('pointerdown', stop);
window.addEventListener('touchstart', stop, { passive: true });
