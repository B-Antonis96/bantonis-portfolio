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
  context: string[];
  contribution?: string[];
  teamContext?: string;
  approach?: string[];
  results?: string[];
  evidence?: string[];
  systemOverview?: string[];
  stack: string[];
  links: ExternalLink[];
  documents?: DocumentLink[];
  media?: MediaItem[];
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
    eyebrow: 'Bachelor Graduation Portfolio',
    title: 'Software development portfolio with a DevOps engineering profile.',
    purpose:
      'This portfolio presents my profile, professional experience, internship case study, education, and selected technical projects for external reviewers.',
    image: {
      src: '/bryan.png',
      width: 2116,
      height: 2172,
    },
    primaryCtaLabel: 'View projects',
    secondaryCtaLabel: 'View internship',
    aboutCtaLabel: 'cat about.md',
    photoAltSuffix: 'profile photo',
  },
  experience: {
    heading: 'Experience',
    description:
      'A concise overview of my professional experience, internship work, education, responsibilities, and technical delivery evidence.',
    allExperienceLabel: 'All experience',
  },
  about: {
    heading: 'About Me',
    intro:
      'I am a bachelor student in Software Development with professional experience as a DevOps Engineer.',
    image: {
      src: '/avatar.png',
      width: 750,
      height: 750,
    },
    paragraphs: [
      'My technical profile combines application development, automation, infrastructure, CI/CD, Linux, observability, and clear technical documentation.',
      'I prefer practical systems that are maintainable, repeatable, and easy to hand over. This portfolio brings together my internship case study, work experience, education, and selected technical projects as evidence of my bachelor-level IT competences.',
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
  role: 'DevOps Engineer / Software Development Student',
  location: 'Belgium',
  email: 'bryan.antonis96@gmail.com',
  github: 'https://github.com/B-Antonis96',
  linkedin: 'https://linkedin.com/in/bryan-antonis',
  tagline:
    'Combining software development, automation, platform reliability, and clear technical delivery.',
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
  'Java / Quarkus / Spring',
  'REST APIs',
  'Maven',
  'Kubernetes / OpenShift',
  'CI/CD',
  'Linux / Networking',
  'IaC (Ansible, Terraform)',
  'Observability (Prometheus, Grafana)',
  'Python / Scripting',
];

export const experience: ExperienceItem[] = [
  {
    slug: 'devops-engineer',
    company: 'Professional Experience',
    title: 'DevOps Engineer',
    period: '2024 — Present',
    employmentType: 'Work experience',
    summary:
      'Worked on automation, platform reliability, CI/CD, observability, infrastructure support, and operational delivery in technical environments.',
    sections: [
      {
        label: 'Context',
        items: [
          'Worked in technical environments where reliability, repeatability, and safe change management were important.',
          'Combined infrastructure, automation, monitoring, documentation, and operational support responsibilities.',
        ],
      },
      {
        label: 'Responsibilities',
        items: [
          'Support reliable technical environments for internal users, developers, and delivery flows.',
          'Improve recurring operational work through automation, scripting, validation, and documentation.',
        ],
      },
      {
        label: 'Key tasks',
        items: [
          'Worked with CI/CD, Linux, infrastructure tooling, monitoring, and deployment-related workflows.',
          'Documented technical procedures so changes and operational checks could be reviewed and repeated.',
        ],
      },
      {
        label: 'Deliveries / results',
        items: [
          'More structured automation, monitoring, validation, and handover material.',
          'Practical delivery evidence that connects DevOps work with maintainable technical implementation.',
        ],
      },
    ],
    technologies: [
      'Linux',
      'CI/CD',
      'Kubernetes',
      'OpenShift',
      'Ansible',
      'Prometheus',
      'Grafana',
      'Scripting',
    ],
  },
  {
    slug: 'fenics-internship',
    company: 'Imas NV / Van Genechten Packaging Group',
    title: 'Software Development Intern',
    period: '2025 — 2026',
    employmentType: 'Bachelor internship',
    summary:
      'Contributed to the modernisation of the Fenics ERP system by helping connect existing RMI-based functionality to REST-based Quarkus services through a temporary WildFly transition layer.',
    sections: [
      {
        label: 'Context',
        items: [
          'Worked in a large, historically grown Java enterprise application with a Swing client, WildFly backend, and RMI-based communication.',
          'Supported a phased migration towards REST-based Quarkus services while the existing Swing client remained operational.',
        ],
      },
      {
        label: 'Responsibilities',
        items: [
          'Analyse existing RMI methods, management beans, object structures, and backend flows.',
          'Adapt selected WildFly backend components so calls could be forwarded to corresponding Quarkus REST services.',
        ],
      },
      {
        label: 'Key tasks',
        items: [
          'Applied the migration approach within Masterdata and RawMaterials based on the existing HR reference.',
          'Handled technical issues around Java compatibility, request structures, JSON serialisation, REST calls, and error handling.',
        ],
      },
      {
        label: 'Deliveries / results',
        items: [
          'Reusable migration approach and technical guidelines for future Fenics migrations.',
          'Supporting Podman setup for more consistent local Quarkus development and validation.',
        ],
      },
    ],
    technologies: [
      'Java',
      'WildFly',
      'Quarkus',
      'REST',
      'RMI',
      'Maven',
      'Podman',
      'Swing',
    ],
  },
];

export const education: EducationItem[] = [
  {
    slug: 'bachelor-software-development',
    programme: 'Bachelor in Applied Computer Science - Software Development',
    institution: 'Thomas More',
    period: 'In progress',
    focus:
      'Software Development studies with a practical focus on application development, maintainability, technical analysis, automation, and professional delivery evidence.',
    competencies: [
      'Analyse and implement maintainable software solutions in complex technical contexts',
      'Work with Java, REST-based communication, backend integration, and structured development workflows',
      'Combine software development with CI/CD, Linux, automation, documentation, and validation',
    ],
    technologies: ['Java', 'REST APIs', 'Maven', 'Python', 'CI/CD', 'Linux', 'DevOps'],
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
    context: [
      'This project serves as a controlled environment for testing infrastructure changes, deployment workflows, and observability patterns.',
    ],
    contribution: [],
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
    context: [
      'The goal was to make storage migration work more structured and less risky by adding repeatable checks and operational guidance.',
    ],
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
