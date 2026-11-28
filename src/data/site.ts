// Temporary site-wide content used by the layout components.
// In Phase 4 this moves into the Keystatic "Site settings" singleton.

export const site = {
  name: 'Daniel Wan',
  title: 'Daniel Wan, Mechatronics Student',
  description:
    'Portfolio of Daniel Wan, a mechatronics student at Simon Fraser University focused on mechanical design, rapid prototyping and systems integration.',
  email: 'dwa140@sfu.ca',

  // Links in the navbar and footer (Framer: Nav Link 1 / 2)
  nav: [
    { label: 'Projects', href: '/projects' },
    { label: 'Experiences', href: '/experiences' },
  ],

  // Footer "pager" social buttons. URLs are placeholders until you give me the real ones.
  socials: [
    { label: 'Insta', href: '#' },
    { label: 'LinkedIn', href: '#' },
  ],
};
