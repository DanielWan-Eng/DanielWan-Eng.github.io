// Temporary project list shared by the Home ticker and the /projects page.
// In Phase 4 this is replaced by Keystatic entries in src/content/projects/.
//
// `tint` is Framer's per-project "Disk Color": it tints the glass card.
import type { ImageMetadata } from 'astro';
import scaraCover from '../assets/projects/scara-cover.png';
import placeholder from '../assets/placeholder-project.svg';

export interface ProjectSummary {
  title: string;
  slug: string;
  image: ImageMetadata;
  alt: string;
  tint?: string;
}

export const projects: ProjectSummary[] = [
  {
    title: 'SCARA 5-DOF',
    slug: 'scara',
    image: scaraCover,
    alt: 'Custom 5-axis SCARA robot arm with a red electronics enclosure, on a white background',
    tint: 'rgb(168 44 44 / 0.24)',
  },
  { title: 'Project Two', slug: 'project-two', image: placeholder, alt: 'Placeholder image' },
  { title: 'Project Three', slug: 'project-three', image: placeholder, alt: 'Placeholder image' },
  { title: 'Project Four', slug: 'project-four', image: placeholder, alt: 'Placeholder image' },
];
