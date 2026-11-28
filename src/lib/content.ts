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

/** Split multi-paragraph text (blank line between paragraphs) into paragraphs. */
export const paragraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
