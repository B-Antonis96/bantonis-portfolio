import type { DocumentLink } from '@/data/portfolio';

export type InternshipSection = {
  title: string;
  command: string;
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
  eyebrow: string;
  focusKicker: string;
  focusCardLabels: {
    role: string;
    period: string;
    organization: string;
  };
  commands: {
    overview: string;
    context: string;
    contribution: string;
    approach: string;
    learning: string;
    documents: string;
  };
  overview: string;
  context: string[];
  contribution: string[];
  approach: string[];
  learning: string[];
  documents: DocumentLink[];
  sections: InternshipSection[];
  navigation: {
    backHomeLabel: string;
  };
  sectionLabels: {
    overview: string;
    context: string;
    contribution: string;
    approach: string;
    learning: string;
    documents: string;
  };
};

export const internshipCaseStudy: InternshipCaseStudy = {
  slug: 'internship',
  title: 'Internship',
  summary:
    'A structured overview of my internship assignment, my contribution, and the mandatory supporting documents.',
  metadataTitle: 'Internship — Bryan Antonis',
  metadataDescription:
    'Internship overview with summary, contribution, approach, reflection, and supporting documents.',
  company: 'Stage / Internship',
  role: 'DevOps / Platform Engineer Intern',
  period: '2023 — 2024',
  focus: ['Assignment', 'Contribution', 'Approach', 'Documents'],
  eyebrow: 'Bachelor internship case study',
  focusKicker: 'Case study focus',
  focusCardLabels: {
    role: 'Role',
    period: 'Period',
    organization: 'Organization',
  },
  commands: {
    overview: 'internship / focus',
    context: 'internship / technical context',
    contribution: 'internship / contribution',
    approach: 'internship / approach',
    learning: 'internship / reflection',
    documents: 'internship / documents',
  },
  overview:
    'This section is meant as a concise case study of the internship assignment. The emphasis is on what the assignment was, how I approached it, and what I delivered, without turning the page into a week-by-week logbook.',
  context: [
    'Operational support in an existing technical environment',
    'Automation and platform-related tasks with practical business impact',
    'Documentation and validation work to make recurring tasks safer and clearer',
  ],
  contribution: [
    'Supported platform and automation work for internal users and delivery teams',
    'Improved clarity around recurring operational procedures',
    'Contributed to safer workflows by introducing checks and structure',
  ],
  approach: [
    'Understood the current process before proposing automation',
    'Documented recurring tasks so they could be reviewed and reused',
    'Focused on practical improvements that reduced avoidable risk',
  ],
  learning: [
    'How infrastructure work depends on both technical execution and communication',
    'Why safe automation and clear documentation matter in real environments',
    'How to contribute in an existing platform context without exposing sensitive details',
  ],
  documents: [
    {
      title: 'Project Plan',
      description: 'Mandatory internship planning document.',
      format: 'PDF',
      required: true,
      available: false,
      openInNewTab: true,
    },
    {
      title: 'Realization / Thesis',
      description: 'Mandatory realization document using the full 5W1H approach.',
      format: 'PDF',
      required: true,
      available: false,
      openInNewTab: true,
    },
    {
      title: 'Reflection',
      description: 'Mandatory reflection document.',
      format: 'PDF',
      required: true,
      available: false,
      openInNewTab: true,
    },
  ],
  navigation: {
    backHomeLabel: 'Back to home',
  },
  sectionLabels: {
    overview: 'Overview',
    context: 'Context',
    contribution: 'My Contribution',
    approach: 'Approach',
    learning: 'Reflection & Learning',
    documents: 'Documents',
  },
  sections: [
    {
      title: 'Assignment Summary',
      command: 'internship / assignment summary',
      body:
        'Use this block for the abstract or synopsis of the internship assignment. This is the place to explain the assignment clearly in past tense and in a concise professional style.',
    },
    {
      title: 'Supporting Notes',
      command: 'internship / supporting notes',
      items: [
        'Keep the focus on what the internship assignment was and how it was handled',
        'Avoid a chronological week-by-week report structure',
        'Keep confidential details abstract where necessary',
      ],
    },
  ],
};
