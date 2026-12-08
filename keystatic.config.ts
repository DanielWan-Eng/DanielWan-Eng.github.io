// Keystatic: the visual editor at localhost:4321/keystatic (only during `npm run dev`).
// It reads and writes plain files in this repo:
//   src/content/projects/*.mdoc   one file per project
//   src/content/singletons/*.yaml site settings, home, about, resume
//   src/assets/...                uploaded images
// Astro reads the same files through src/content.config.ts.
import { config, collection, singleton, fields } from '@keystatic/core';
import { colorField } from './src/keystatic/color-field';

// Images are stored under src/ so Astro can optimise them with <Image />.
const image = (label: string, directory: string, description?: string, required = false) =>
  fields.image({ label, description, directory, publicPath: `/${directory}/`, validation: { isRequired: required } });

export default config({
  storage: { kind: 'local' },

  ui: {
    brand: { name: 'Daniel Wan portfolio' },
    navigation: {
      Content: ['projects'],
      Pages: ['home', 'about', 'resume'],
      Settings: ['site'],
    },
  },

  collections: {
    projects: collection({
      label: 'Projects',
      slugField: 'title',
      path: 'src/content/projects/*',
      format: { contentField: 'body' },
      entryLayout: 'content',
      columns: ['title', 'date'],
      schema: {
        title: fields.slug({
          name: { label: 'Title', description: 'Full title, shown on the project page' },
          slug: { label: 'URL slug', description: 'Used in the address: /projects/<slug>' },
        }),
        shortTitle: fields.text({
          label: 'Short title',
          description: 'Label on the project cards, e.g. "SCARA 5-DOF"',
          validation: { isRequired: true },
        }),
        cardText: fields.text({
          label: 'Card description (optional)',
          description: 'One short line on the project cards. Leave empty to use the start of the summary.',
        }),
        date: fields.date({
          label: 'Date',
          description: 'Used for sorting (newest first) and the date shown on the card and page',
          validation: { isRequired: true },
        }),
        showMonth: fields.checkbox({
          label: 'Show month',
          description: 'Show the month before the year, e.g. "Mar 2026". Untick to show only the year.',
          defaultValue: true,
        }),
        summary: fields.text({
          label: 'Summary',
          description: 'Short description shown at the top of the project page',
          multiline: true,
          validation: { isRequired: true },
        }),
        place: fields.text({ label: 'Place', description: 'e.g. "IEEE 2026 AGM", a course, or a company' }),
        role: fields.text({ label: 'Role (optional)', description: 'e.g. "Lead mechanical designer"' }),
        skills: fields.array(fields.text({ label: 'Skill' }), {
          label: 'Skills used',
          itemLabel: (props) => props.value,
        }),
        link: fields.url({ label: 'Link (optional)', description: 'Repo, demo or write-up. Shows a "View project" button.' }),
        files: fields.array(
          fields.object({
            label: fields.text({ label: 'Label', description: 'e.g. "Final presentation"', validation: { isRequired: true } }),
            // Uploaded files go to public/files/projects/ and are served as-is
            file: fields.file({
              label: 'File',
              description: 'A PDF or any file people can open or download',
              directory: 'public/files/projects',
              publicPath: '/files/projects/',
            }),
          }),
          {
            label: 'Files (optional)',
            description: 'Documents to open from the project page, e.g. a report or presentation. Shown as links under the summary.',
            itemLabel: (props) => props.fields.label.value || 'File',
          },
        ),
        coverImage: image('Card image', 'src/assets/projects', 'Shown on the project cards', true),
        coverAlt: fields.text({ label: 'Card image description (alt text)', validation: { isRequired: true } }),
        tint: colorField({
          label: 'Card colour (optional)',
          description: 'Tints the glass card on the Home page and the Projects page. Pick any colour; the card keeps it see-through.',
        }),
        gallery: fields.array(
          fields.object({
            image: image('Image', 'src/assets/projects', undefined, true),
            alt: fields.text({ label: 'Description (alt text)' }),
          }),
          { label: 'Gallery', description: 'Framed images on the project page, in order', itemLabel: (props) => props.fields.alt.value || 'Image' },
        ),
        inProgress: fields.checkbox({ label: 'In progress', description: 'Still being built: shows an "In progress" note on the card and project page', defaultValue: false }),
        featured: fields.checkbox({ label: 'Featured', description: 'Show in the scrolling row on the Home page', defaultValue: true }),
        order: fields.integer({ label: 'Order (optional)', description: 'Lower numbers come first. Leave empty to sort by date.' }),
        body: fields.markdoc({
          label: 'Write-up (optional)',
          description: 'Longer description shown under the summary',
          options: { image: { directory: 'src/assets/projects', publicPath: '/src/assets/projects/' } },
        }),
      },
    }),
  },

  singletons: {
    site: singleton({
      label: 'Site settings',
      path: 'src/content/singletons/site',
      format: 'yaml',
      schema: {
        name: fields.text({ label: 'Your name', validation: { isRequired: true } }),
        siteTitle: fields.text({ label: 'Site title', description: 'Browser tab title on the home page', validation: { isRequired: true } }),
        description: fields.text({ label: 'SEO description', multiline: true, validation: { isRequired: true } }),
        email: fields.text({ label: 'Email', validation: { isRequired: true } }),
        nav: fields.array(
          fields.object({ label: fields.text({ label: 'Label' }), href: fields.text({ label: 'Link', description: 'e.g. /projects' }) }),
          { label: 'Navigation links', itemLabel: (props) => props.fields.label.value },
        ),
        socials: fields.array(
          fields.object({ label: fields.text({ label: 'Label', description: 'Text on the button, e.g. "LinkedIn"' }), url: fields.text({ label: 'URL' }) }),
          { label: 'Social links', itemLabel: (props) => props.fields.label.value },
        ),
        ogImage: image('Social share image (optional)', 'src/assets/site', 'Shown when the site is shared on social media, 1200×630'),
      },
    }),

    home: singleton({
      label: 'Home page',
      path: 'src/content/singletons/home',
      format: 'yaml',
      schema: {
        heroTitle: fields.text({ label: 'Big title', validation: { isRequired: true } }),
        heroIntro: fields.text({ label: 'Intro under your name', description: 'Put *asterisks* around words to make them italic', multiline: true }),
        faq: fields.array(
          fields.object({
            question: fields.text({ label: 'Question' }),
            answer: fields.text({ label: 'Answer', multiline: true }),
          }),
          { label: 'FAQ sticky notes', itemLabel: (props) => props.fields.question.value },
        ),
        faqContactText: fields.text({ label: 'Text on the last (contact) note' }),
      },
    }),

    about: singleton({
      label: 'About',
      path: 'src/content/singletons/about',
      format: 'yaml',
      schema: {
        headline: fields.text({ label: 'Headline', description: 'Top of the About page' }),
        intro: fields.text({ label: 'Intro', multiline: true }),
        location: fields.text({ label: 'Location' }),
        hobbies: fields.text({ label: 'First sticky note ("Hello!")', description: 'Leave a blank line between paragraphs', multiline: true }),
        skillsText: fields.text({ label: 'Second sticky note ("Right now")', description: 'Leave a blank line between paragraphs', multiline: true }),
        skills: fields.array(fields.text({ label: 'Skill' }), { label: 'Skill tags', itemLabel: (props) => props.value }),
        photo: image('Front polaroid photo', 'src/assets/about', undefined, true),
        photoAlt: fields.text({ label: 'Front photo description (alt text)' }),
        photoCaption: fields.text({ label: 'Front photo caption', defaultValue: 'Good to meet you' }),
        backPhoto: image('Middle polaroid photo', 'src/assets/about'),
        backPhotoAlt: fields.text({ label: 'Middle photo description (alt text)' }),
        backPhotoCaption: fields.text({ label: 'Middle photo caption' }),
        thirdPhoto: image('Bottom polaroid photo', 'src/assets/about'),
        thirdPhotoAlt: fields.text({ label: 'Bottom photo description (alt text)' }),
        thirdPhotoCaption: fields.text({ label: 'Bottom photo caption' }),
      },
    }),

    resume: singleton({
      label: 'Resume / Experiences',
      path: 'src/content/singletons/resume',
      format: 'yaml',
      schema: {
        intro: fields.text({ label: 'Intro', multiline: true }),
        experience: fields.array(
          fields.object({
            company: fields.text({ label: 'Company or team' }),
            role: fields.text({ label: 'Role' }),
            start: fields.text({ label: 'Start', description: 'e.g. "May 2025"' }),
            end: fields.text({ label: 'End', description: 'e.g. "Present"' }),
            location: fields.text({ label: 'Location' }),
            bullets: fields.array(fields.text({ label: 'Bullet point', multiline: true }), { label: 'Bullet points', itemLabel: (props) => props.value }),
          }),
          { label: 'Experience', itemLabel: (props) => `${props.fields.role.value} · ${props.fields.company.value}` },
        ),
        education: fields.array(
          fields.object({
            school: fields.text({ label: 'School' }),
            program: fields.text({ label: 'Program' }),
            start: fields.text({ label: 'Start' }),
            end: fields.text({ label: 'End' }),
            notes: fields.text({ label: 'Notes', multiline: true }),
          }),
          { label: 'Education', itemLabel: (props) => props.fields.school.value },
        ),
        skills: fields.array(fields.text({ label: 'Skill' }), { label: 'Skills', itemLabel: (props) => props.value }),
        certifications: fields.array(fields.text({ label: 'Certification' }), { label: 'Certifications', itemLabel: (props) => props.value }),
      },
    }),
  },
});
