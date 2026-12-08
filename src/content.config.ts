// Astro content collections: how the site reads the files Keystatic writes.
// The schemas here mirror keystatic.config.ts. If you add a field in Keystatic,
// add it here too so pages can use it.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Keystatic writes empty optional fields as "" or null; treat both as "not set".
const optionalText = z
  .string()
  .nullish()
  .transform((v) => (v ? v : undefined));

const projects = defineCollection({
  loader: glob({ pattern: '*.mdoc', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      shortTitle: z.string(),
      cardText: optionalText,
      date: z.coerce.date(),
      showMonth: z.boolean().default(true),
      summary: z.string(),
      place: optionalText,
      role: optionalText,
      skills: z.array(z.string()).default([]),
      link: optionalText,
      // Documents linked under the summary (Keystatic stores the file's public path)
      files: z.array(z.object({ label: z.string(), file: optionalText })).default([]),
      coverImage: image(),
      coverAlt: z.string(),
      tint: optionalText,
      gallery: z.array(z.object({ image: image(), alt: z.string().default('') })).default([]),
      inProgress: z.boolean().default(false),
      featured: z.boolean().default(true),
      order: z.number().nullish(),
    }),
});

// Singletons: one YAML file each in src/content/singletons/
const singleton = <S extends z.ZodTypeAny>(name: string, schema: S | ((ctx: { image: () => z.ZodTypeAny }) => S)) =>
  defineCollection({
    loader: glob({ pattern: `${name}.yaml`, base: './src/content/singletons' }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    schema: schema as any,
  });

const site = singleton('site', ({ image }) =>
  z.object({
    name: z.string(),
    siteTitle: z.string(),
    description: z.string(),
    email: z.string(),
    nav: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    socials: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    ogImage: image().nullish(),
  }),
);

const home = singleton(
  'home',
  z.object({
    heroTitle: z.string(),
    heroIntro: z.string().default(''),
    faq: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
    faqContactText: z.string().default(''),
  }),
);

const about = singleton('about', ({ image }) =>
  z.object({
    headline: z.string().default(''),
    intro: z.string().default(''),
    location: z.string().default(''),
    hobbies: z.string().default(''),
    skillsText: z.string().default(''),
    skills: z.array(z.string()).default([]),
    photo: image(),
    photoAlt: z.string().default(''),
    photoCaption: z.string().default(''),
    backPhoto: image().nullish(),
    backPhotoAlt: z.string().default(''),
    backPhotoCaption: z.string().default(''),
    thirdPhoto: image().nullish(),
    thirdPhotoAlt: z.string().default(''),
    thirdPhotoCaption: z.string().default(''),
  }),
);

const resume = singleton(
  'resume',
  z.object({
    intro: z.string().default(''),
    experience: z
      .array(
        z.object({
          company: z.string(),
          role: z.string(),
          start: z.string(),
          end: z.string(),
          location: z.string().default(''),
          bullets: z.array(z.string()).default([]),
        }),
      )
      .default([]),
    education: z
      .array(
        z.object({
          school: z.string(),
          program: z.string(),
          start: z.string(),
          end: z.string(),
          notes: z.string().default(''),
        }),
      )
      .default([]),
    skills: z.array(z.string()).default([]),
    certifications: z.array(z.string()).default([]),
  }),
);

export const collections = { projects, site, home, about, resume };
