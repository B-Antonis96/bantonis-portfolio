export type InternshipSection = {
  title: string;
  body?: string;
  items?: string[];
};

export type InternshipCaseStudy = {
  slug: string;
  title: string;
  summary: string;
  metadataTitle: string;
  metadataDescription: string;
  company: string;
  role: string;
  period: string;
  focus: string[];
  overview: string;
  scope: string[];
  contributions: string[];
  challenges: string[];
  learning: string[];
  stack: string[];
  highlights: string[];
  sections: InternshipSection[];
  navigation: {
    backHomeLabel: string;
    backExperienceLabel: string;
  };
  sectionLabels: {
    overview: string;
    scope: string;
    contributions: string;
    challenges: string;
    learning: string;
    stack: string;
    highlights: string;
  };
};

// Kept separate from the normal project data so the internship page can evolve or disappear cleanly later.
export const internshipCaseStudy: InternshipCaseStudy = {
  slug: 'internship',
  title: 'Internship Case Study',
  summary:
    'A long-form look at my internship work around platform reliability, automation, delivery safety, and internal operational support.',
  metadataTitle: 'Internship — Bryan Antonis',
  metadataDescription:
    'A case study page about my internship work in platform reliability, automation, and operations.',
  company: 'Stage / Internship',
  role: 'DevOps / Platform Engineer Intern',
  period: '2023 — 2024',
  focus: ['Automation', 'Platform Reliability', 'Documentation', 'Operations'],
  overview:
    'This page documents the internship as one connected case study rather than a collection of smaller projects. The work centered on improving operational consistency, reducing manual tasks, and making platform changes safer for internal teams.',
  scope: [
    'Supported daily platform and automation work for internal users and delivery teams',
    'Worked on scripts, runbooks, validation steps, and operational improvements',
    'Focused on practical changes that improved clarity, repeatability, and safety',
  ],
  contributions: [
    'Improved deployment confidence with validation checks and safer workflows',
    'Reduced repetitive manual work through scripting and infrastructure-oriented automation',
    'Documented procedures and runbooks to make recurring operational tasks easier to follow',
    'Helped turn implicit team knowledge into clearer, reusable technical steps',
  ],
  challenges: [
    'Working in an existing environment with established constraints and team practices',
    'Balancing speed of delivery with caution around operational risk',
    'Understanding systems deeply enough to automate them without hiding important details',
  ],
  learning: [
    'How platform work depends as much on communication and documentation as on scripting',
    'Why safe automation matters more than automation for its own sake',
    'How to approach unfamiliar infrastructure by observing, documenting, and iterating carefully',
  ],
  stack: ['Linux', 'GitLab', 'CI/CD', 'Ansible', 'Python', 'Shell', 'Documentation'],
  highlights: [
    'Deployment safety improvements through checks and process refinement',
    'Better operational clarity through runbooks and internal documentation',
    'Hands-on exposure to platform engineering concerns in a real team setting',
  ],
  navigation: {
    backHomeLabel: 'Back to home',
    backExperienceLabel: 'Back to experience',
  },
  sectionLabels: {
    overview: 'Overview',
    scope: 'Scope',
    contributions: 'Contributions',
    challenges: 'Challenges',
    learning: 'Learning',
    stack: 'Tech Stack',
    highlights: 'Key Highlights',
  },
  sections: [
    {
      title: 'Context',
      body:
        'The internship was less about building a single isolated application and more about contributing to reliability and maintainability across an existing technical environment. That made the work broader, more operational, and closer to real platform engineering than a typical portfolio project.',
    },
    {
      title: 'Assignment',
      body:
        'My role focused on supporting automation and platform-related work where repeatability, visibility, and safe execution mattered. The main value came from improving workflows and reducing uncertainty around technical changes.',
    },
    {
      title: 'Approach',
      items: [
        'Start by understanding the current process before proposing automation',
        'Document recurring work so the team can review and reuse it',
        'Add validation and structure where manual work created avoidable risk',
        'Prefer small, practical improvements over broad rewrites',
      ],
    },
    {
      title: 'Outcome',
      items: [
        'More consistent operational workflows',
        'Clearer documentation for recurring tasks and troubleshooting',
        'A better understanding of how delivery safety and reliability are handled in practice',
      ],
    },
  ],
};
