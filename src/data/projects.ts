// Temporary project data shared by the Home ticker, the /projects list and
// the /projects/[slug] detail pages. In Phase 4 this is replaced by Keystatic
// entries in src/content/projects/.
//
// Field names follow the Framer "Projects" CMS collection:
//   shortTitle → card label ("Title Shortened"), title → detail heading,
//   tint → "Disk Color", place / skills / year → the detail page facts.
import type { ImageMetadata } from 'astro';
import placeholder from '../assets/placeholder-project.svg';

import scaraCover from '../assets/projects/scara/cover.png';
import scaraEvent from '../assets/projects/scara/poster-event.jpg';
import scaraPoster from '../assets/projects/scara/ieee-poster.png';
import scaraFea from '../assets/projects/scara/fea-result.png';
import scaraCad from '../assets/projects/scara/cad-workspace.png';

export interface GalleryImage {
  image: ImageMetadata;
  alt: string;
}

export interface Project {
  slug: string;
  /** Full title on the detail page */
  title: string;
  /** Short label on the cards */
  shortTitle: string;
  description: string;
  place?: string;
  skills?: string;
  year?: string;
  /** Optional external link (repo, demo, write-up) */
  link?: string;
  cover: GalleryImage;
  tint?: string;
  gallery: GalleryImage[];
}

const placeholderProject = (n: string, slug: string): Project => ({
  slug,
  title: `Project ${n}`,
  shortTitle: `Project ${n}`,
  description: 'Placeholder project. Real content will come from Keystatic in Phase 4.',
  place: 'Place',
  skills: 'Skills used',
  year: '2026',
  cover: { image: placeholder, alt: 'Placeholder image' },
  gallery: [{ image: placeholder, alt: 'Placeholder image' }],
});

export const projects: Project[] = [
  {
    slug: 'scara',
    title: '5 DOF SCARA + IEEE Poster',
    shortTitle: 'SCARA 5-DOF',
    description:
      'A fully functional, custom-engineered 5-axis SCARA manipulator designed for desktop automation. Modeled entirely in SolidWorks with kinematic testing before being brought into the physical realm via 3D printing and prototyping. Built for precision and for fun.',
    place: 'IEEE 2026 AGM',
    skills: '5-DOF Kinematics, C++ Motion Control, Python GUI Development, Stepper Motor Interfacing, FEA Structural Optimization',
    year: '2026',
    cover: {
      image: scaraCover,
      alt: 'Custom 5-axis SCARA robot arm with a red electronics enclosure, on a white background',
    },
    tint: 'rgb(168 44 44 / 0.24)',
    gallery: [
      { image: scaraEvent, alt: 'Daniel standing next to his IEEE poster and the SCARA robot at the event' },
      { image: scaraPoster, alt: 'IEEE poster: Budget-Driven Design and Structural Optimization of a 5-DOF SCARA Robot' },
      { image: scaraFea, alt: 'FEA stress plot of a robot bracket, colour-coded from blue (low) to red (high)' },
      { image: scaraCad, alt: 'CAD render of the SCARA robot with its reachable workspace shaded in green' },
      { image: scaraCover, alt: 'The finished SCARA robot on a white background' },
    ],
  },
  placeholderProject('Two', 'project-two'),
  placeholderProject('Three', 'project-three'),
  placeholderProject('Four', 'project-four'),
];
