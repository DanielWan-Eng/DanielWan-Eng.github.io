// Small helpers so pages and components don't repeat content-loading code.
// Everything here reads the files Keystatic edits (see src/content.config.ts).
import { getCollection, getEntry } from 'astro:content';

/** Read a singleton (site, home, about, resume). Fails the build with a clear message if missing. */
async function singleton<C extends 'site' | 'home' | 'about' | 'resume'>(name: C) {
  const entry = await getEntry(name, name);
  if (!entry) throw new Error(`Missing content file src/content/singletons/${name}.yaml`);
  return entry.data;
}

export const getSite = () => singleton('site');
export const getHome = () => singleton('home');
export const getAbout = () => singleton('about');
export const getResume = () => singleton('resume');

/**
 * All projects, sorted by `order` (lowest first) and then newest date first.
 * Projects without an order come after those with one.
 */
export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => {
    const oa = a.data.order ?? Infinity;
    const ob = b.data.order ?? Infinity;
    if (oa !== ob) return oa - ob;
    return b.data.date.getTime() - a.data.date.getTime();
  });
}

/** What a ProjectCard shows, for every project, numbered in list order. */
export async function getProjectCards() {
  return (await getProjects()).map((p, i) => ({
    featured: p.data.featured,
    inProgress: p.data.inProgress,
    title: p.data.shortTitle,
    href: `/projects/${p.id}`,
    image: p.data.coverImage,
    alt: p.data.coverAlt,
    tint: p.data.tint,
    text: p.data.cardText ?? p.data.summary,
    skills: p.data.skills,
    number: i + 1,
    date: p.data.date,
    when: projectDate(p.data),
    year: p.data.date.getUTCFullYear(), // UTC: dates are stored as midnight UTC
  }));
}

/**
 * A project's date as shown on cards and project pages: "Mar 2026", or just
 * "2026" when Show month is off. withPresent adds " – present" for projects
 * still in progress (used on the project page). UTC, because dates are stored
 * as midnight UTC (local time could show the previous month).
 */
export function projectDate(
  data: { date: Date; showMonth: boolean; inProgress: boolean },
  withPresent = false,
) {
  const year = data.date.getUTCFullYear();
  const month = data.date.toLocaleString('en', { month: 'short', timeZone: 'UTC' });
  const start = data.showMonth ? `${month} ${year}` : `${year}`;
  return withPresent && data.inProgress ? `${start} – present` : start;
}

/**
 * Turn *words between asterisks* into italics, for plain-text fields like the
 * Home intro. Everything else is escaped, so it's safe to use with set:html.
 */
export const withItalics = (text: string) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');

/** Split multi-paragraph text (blank line between paragraphs) into paragraphs. */
export const paragraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
