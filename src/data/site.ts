// Temporary site-wide content used by the layout components.
// In Phase 4 this moves into the Keystatic "Site settings" singleton.

export const site = {
  name: 'Daniel Wan',
  title: 'Daniel Wan, Mechatronics Student',
  description:
    'Portfolio of Daniel Wan, a mechatronics student at Simon Fraser University focused on mechanical design, rapid prototyping and systems integration.',
  email: 'dwa140@sfu.ca',

  // Links in the navbar and footer. Framer has Projects + Experiences;
  // About was added for the new /about page (Framer's navbar allows up to 5).
  nav: [
    { label: 'Projects', href: '/projects' },
    { label: 'Experiences', href: '/experiences' },
    { label: 'About', href: '/about' },
  ],

  // Footer "pager" social buttons. URLs are placeholders until you give me the real ones.
  socials: [
    { label: 'Insta', href: '#' },
    { label: 'LinkedIn', href: '#' },
  ],
};
