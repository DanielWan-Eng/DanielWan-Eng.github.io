// Fade-in-on-scroll, like Framer's "appear" effects.
// Any element with a `data-reveal` attribute starts hidden and fades in
// the first time it scrolls into view. Without JavaScript everything is
// simply visible, because the hiding CSS only applies when <html> has the
// `js` class that this script adds.

document.documentElement.classList.add('js');

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.2 },
);

document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
