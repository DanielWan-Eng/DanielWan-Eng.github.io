// Temporary resume content for the Experiences page. PLACEHOLDERS: replace
// with your real history. In Phase 4 this moves into the Keystatic
// "Resume" singleton, so you can edit it in the browser instead.

export interface ExperienceEntry {
  company: string;
  role: string;
  start: string;
  end: string; // "Present" if ongoing
  location?: string;
  bullets: string[];
}

export interface EducationEntry {
  school: string;
  program: string;
  start: string;
  end: string;
  notes?: string;
}

export const resume = {
  experience: [
    {
      company: 'Company name',
      role: 'Role title',
      start: '2025',
      end: 'Present',
      location: 'City, BC',
      bullets: [
        'Placeholder: what you built, designed or improved.',
        'Placeholder: a result with a number, if you have one.',
      ],
    },
    {
      company: 'Another company or design team',
      role: 'Role title',
      start: '2024',
      end: '2025',
      location: 'City, BC',
      bullets: ['Placeholder: responsibilities and outcomes.'],
    },
  ] satisfies ExperienceEntry[],

  education: [
    {
      school: 'Simon Fraser University',
      program: 'Mechatronic Systems Engineering (placeholder: check program name)',
      start: 'Start year',
      end: 'Expected year',
      notes: 'Focus on mechanical design, rapid prototyping and systems integration.',
    },
  ] satisfies EducationEntry[],

  skills: [
    'SolidWorks',
    'FEA',
    '3D printing',
    'Rapid prototyping',
    'C++',
    'Python',
    'Kinematics',
    'Stepper motor control',
  ],

  certifications: [] as string[],
};
