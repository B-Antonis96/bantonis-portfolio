export type ExternalLink = {
  label: string;
  href: string;
};

export type DocumentLink = {
  title: string;
  description?: string;
  href?: string;
  format?: string;
  required?: boolean;
  available?: boolean;
  openInNewTab?: boolean;
};

export type MediaItem = {
  type: 'image' | 'video' | 'embed';
  src: string;
  alt?: string;
  caption?: string;
};

export type ContactItem = {
  label: string;
  value: string;
  href?: string;
};

export type SocialItem = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  timeline: string;
  tags: string[];
  context: string;
  contribution: string[];
  teamContext?: string;
  approach: string[];
  results: string[];
  evidence: string[];
  systemOverview: string[];
  stack: string[];
  links: ExternalLink[];
  documents?: DocumentLink[];
  media: MediaItem[];
};

export type Profile = {
  name: string;
  role: string;
  location: string;
  email: string;
  github?: string;
  linkedin?: string;
  tagline: string;
};

export type ExperienceItem = {
  slug: string;
  company: string;
  title: string;
  period: string;
  location?: string;
  employmentType?: string;
  summary: string;
  sections: {
    label: string;
    items: string[];
  }[];
  technologies?: string[];
};

export type EducationItem = {
  slug: string;
  programme: string;
  institution: string;
  period: string;
  focus: string;
  competencies: string[];
  evidence?: ExternalLink;
  technologies?: string[];
};

export const homeContent = {
  hero: {
    eyebrow: 'Bachelor Portfolio',
    title: 'Graduation portfolio for a DevOps-oriented IT profile.',
    purpose:
      'This site bundles my profile, work experience, internship case study, and selected projects in one structured portfolio for external reviewers.',
    primaryCtaLabel: 'View projects',
    secondaryCtaLabel: 'View internship',
    aboutCtaLabel: 'cat about.md',
    photoAltSuffix: 'profile photo',
  },
  experience: {
    heading: 'Experience',
    description:
      'A concise overview of roles, responsibilities, and work deliveries without disclosing confidential details.',
    allExperienceLabel: 'All experience',
  },
  about: {
    heading: 'About Me',
    intro:
      'I am a DevOps-oriented student with a strong interest in automation, infrastructure, and operational reliability.',
    paragraphs: [
      'I prefer practical systems that are easy to understand, maintain, and hand over. My work usually combines Linux, scripting, CI/CD, infrastructure tooling, and documentation.',
      'This portfolio is structured as a graduation portfolio: a short introduction to who I am, a concise overview of my work experience, a dedicated internship section, and a selection of achievements and projects.',
    ],
    photoAltSuffix: 'profile photo',
    cv: {
      label: 'Download CV',
      href: '/Bryan-Antonis-CV.md',
      downloadName: 'Bryan-Antonis-CV.md',
    },
    contactHeading: 'Contact Details',
    socialsHeading: 'Socials',
    skillsHeading: 'Skills',
  },
};

export const profile: Profile = {
  name: 'Bryan Antonis',
  role: 'DevOps Engineer',
  location: 'Belgium',
  email: 'bryan.antonis96@gmail.com',
  github: 'https://github.com/B-Antonis96',
  linkedin: 'https://linkedin.com/in/bryan-antonis',
  tagline: 'Focused on automation, platform reliability, and clear technical delivery.',
};

export const aboutContacts: ContactItem[] = [
  {
    label: 'Location',
    value: profile.location,
  },
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
];

export const aboutSocials: SocialItem[] = [
  {
    label: 'LinkedIn',
    href: profile.linkedin ?? '',
  },
  {
    label: 'GitHub',
    href: profile.github ?? '',
  },
].filter((item) => item.href);

export const skills = [
  'Kubernetes / OpenShift',
  'CI/CD (GitLab, Tekton)',
  'Linux / Networking',
  'IaC (Ansible, Terraform)',
  'Observability (Prometheus, Grafana)',
  'Java / Spring',
  'Python',
];

export const experience: ExperienceItem[] = [
  {
    slug: 'internship-platform',
    company: 'Stage / Internship',
    title: 'DevOps / Platform Engineer',
    period: '2023 — 2024',
    employmentType: 'Internship',
    summary:
      'Supported platform reliability, automation, and delivery workflows in a professional internship context.',
    sections: [
      {
        label: 'Context',
        items: [
          'Worked in a platform-oriented environment where reliability, repeatability, and clear handover were important.',
          'Focused on operational support and automation without exposing confidential internal details.',
        ],
      },
      {
        label: 'Responsibilities',
        items: [
          'Support safe deployment and operational workflows for internal technical users.',
          'Document technical procedures so work could be reviewed, repeated, and maintained.',
        ],
      },
      {
        label: 'Key tasks',
        items: [
          'Added health checks and validation steps around deployment and infrastructure changes.',
          'Used scripting and infrastructure automation to reduce recurring manual work.',
        ],
      },
      {
        label: 'Deliveries / results',
        items: [
          'Reviewer-safe delivery evidence for automation and platform support work.',
          'Improved structure around operational checks, documentation, and handover material.',
        ],
      },
    ],
    technologies: ['Linux', 'CI/CD', 'Scripting', 'Infrastructure automation', 'Platform operations'],
  },
  {
    slug: 'school-lab',
    company: 'School Project / Lab',
    title: 'DevOps Engineer',
    period: '2024 — Present',
    employmentType: 'Student project work',
    summary:
      'Built and documented technical environments that focus on repeatability, reliability, and safe change management.',
    sections: [
      {
        label: 'Learning context',
        items: [
          'Used school and lab work to connect Software Development practice with DevOps-oriented operations.',
          'Built technical environments where implementation choices could be tested, documented, and explained.',
        ],
      },
      {
        label: 'My contribution',
        items: [
          'Designed repeatable workflows for infrastructure and service changes.',
          'Structured documentation around setup, validation, and operational use.',
        ],
      },
      {
        label: 'Technical work',
        items: [
          'Set up GitOps-oriented workflows for infrastructure and application changes.',
          'Standardized monitoring dashboards and automated recurring validation steps.',
        ],
      },
      {
        label: 'Result',
        items: [
          'Reusable CI/CD and automation workflows for portfolio evidence.',
          'Monitoring baselines, validation procedures, and clearer technical handover material.',
        ],
      },
    ],
    technologies: ['Kubernetes', 'GitOps', 'Prometheus', 'Grafana', 'Ansible'],
  },
];

export const education: EducationItem[] = [
  {
    slug: 'bachelor-software-development',
    programme: 'Bachelor IT - Software Development',
    institution: 'Bachelor programme',
    period: 'In progress',
    focus:
      'Software Development studies with a practical DevOps profile: implementation, automation, infrastructure, and technical delivery evidence.',
    competencies: [
      'Software design and implementation with maintainability in mind',
      'CI/CD, Linux, infrastructure automation, and operational reliability',
      'Technical documentation, validation, and evidence-based communication',
    ],
    technologies: ['Java / Spring', 'Python', 'CI/CD', 'Linux', 'DevOps'],
  },
];

export const projects: Project[] = [
  {
    slug: 'homelab-platform',
    title: 'Homelab Platform',
    summary:
      'A modular Kubernetes homelab used to practice GitOps, monitoring, and operational consistency.',
    role: 'Platform / DevOps Engineer',
    timeline: 'Q1 2024 — ongoing',
    tags: ['Kubernetes', 'GitOps', 'Monitoring'],
    context:
      'This project serves as a controlled environment for testing infrastructure changes, deployment workflows, and observability patterns.',
    contribution: [
      'Designed and maintained the GitOps workflow for infrastructure and application changes',
      'Set up the monitoring baseline with dashboards and alerting structure',
      'Added backup and restore validation flows to improve operational confidence',
    ],
    approach: [
      'Codified infrastructure and deployment changes through version-controlled workflows',
      'Used dashboards and alerting to make service health visible',
      'Focused on repeatable operational procedures instead of one-off manual actions',
    ],
    results: [
      'A more structured and reproducible environment for technical experimentation',
      'Better visibility into service health and deployment impact',
      'Clearer recovery procedures through backup validation',
    ],
    evidence: [
      'GitOps deployment flow',
      'Observability dashboard screenshots',
      'Backup and restore validation setup',
    ],
    systemOverview: [
      'K3s cluster with GitOps controller',
      'Prometheus and Grafana for monitoring',
      'Automated backup validation workflows',
    ],
    stack: ['Kubernetes', 'Argo CD', 'Prometheus', 'Grafana', 'Ansible'],
    links: [],
    media: [
      {
        type: 'image',
        src: '/globe.svg',
        alt: 'Cluster topology diagram',
      },
      {
        type: 'image',
        src: '/window.svg',
        alt: 'Observability dashboard',
      },
    ],
  },
  {
    slug: 'ceph-migration',
    title: 'Ceph Migration Toolkit',
    summary:
      'Automation support for storage migrations with pre-checks, reporting, and rollback-oriented preparation.',
    role: 'DevOps Engineer (Automation & Storage)',
    timeline: 'Q3 2023',
    tags: ['Ceph', 'Ansible', 'Storage'],
    context:
      'The goal was to make storage migration work more structured and less risky by adding repeatable checks and operational guidance.',
    contribution: [
      'Prepared validation logic before migration activities started',
      'Structured the migration workflow so progress and results were easier to follow',
      'Added rollback-oriented thinking and reporting to support safer execution',
    ],
    teamContext:
      'This was handled in a broader operational context, so the emphasis is on my contribution to the workflow and safeguards rather than on disclosing environment-specific details.',
    approach: [
      'Started from pre-flight validation and clear stop conditions',
      'Focused on reducing avoidable manual risk during migration work',
      'Kept the process observable with logs and reporting outputs',
    ],
    results: [
      'More consistent preparation for migration work',
      'Better visibility into execution and follow-up',
      'A safer structure for teams working with storage changes',
    ],
    evidence: [
      'Validation checks and health gates',
      'Migration workflow structure',
      'Reporting and rollback preparation',
    ],
    systemOverview: [
      'Ceph cluster checks',
      'Ansible orchestration for migration runs',
      'Structured logs and reporting output',
    ],
    stack: ['Ceph', 'Ansible', 'Python', 'Linux'],
    links: [],
    media: [
      {
        type: 'image',
        src: '/projects/ceph-migration.svg',
        alt: 'Ceph migration toolkit preview',
      },
      {
        type: 'image',
        src: '/window.svg',
        alt: 'Playbook run summary',
      },
    ],
  },
];
