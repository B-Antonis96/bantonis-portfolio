////////////////////////////
//// PORTFOLIO DATA TYPES ///
////////////////////////////

// Type ExternalLink: Describes external navigation buttons for projects and evidence.
export type ExternalLink = {
  label: string;
  href: string;
};

// Type DocumentLink: Describes downloadable documents or documents that will be added later.
export type DocumentLink = {
  title: string;
  description?: string;
  href?: string;
  format?: string;
  required?: boolean;
  available?: boolean;
  openInNewTab?: boolean;
};

// Type MediaItem: Normalizes images, videos, and embeds for project media.
export type MediaItem = {
  type: 'image' | 'video' | 'embed';
  src: string;
  alt?: string;
  caption?: string;
};

// Type ContactItem: Describes a contact row with an optional clickable link.
export type ContactItem = {
  label: string;
  value: string;
  href?: string;
};

// Type SocialItem: Describes an external profile shown as a social link.
export type SocialItem = {
  label: string;
  href: string;
};

// Type ProjectCallout: Describes an optional freeform text block for project detail sidebars.
export type ProjectCallout = {
  title: string;
  body: string;
};

// Type Project: Describes the full project case, including optional extension fields.
export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  timeline: string;
  tags: string[];
  context: string[];
  // Block projectOptionalDetails: Keeps extra case-study fields available without mandatory rendering.
  contribution?: string[];
  teamContext?: string;
  approach?: string[];
  results?: string[];
  evidence?: string[];
  systemOverview?: string[];
  callout?: ProjectCallout;
  stack: string[];
  links: ExternalLink[];
  documents?: DocumentLink[];
  media?: MediaItem[];
};

// Type Profile: Describes the core identity reused by the hero, footer, and metadata.
export type Profile = {
  name: string;
  role: string;
  location: string;
  email: string;
  github?: string;
  linkedin?: string;
  tagline: string;
};

// Type ExperienceItem: Describes work experience with sections and an optional technology list.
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

// Type EducationItem: Describes education entries with focus, competencies, and optional evidence.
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

////////////////////////////
//// HOME CONTENT DATA ///
////////////////////////////

// Block homeContent: Bundles copy and image metadata for the homepage hero, experience, and about sections.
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

//////////////////////
//// PROFILE DATA ///
//////////////////////

// Block profile: Central personal details reused by components.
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

////////////////////////
//// CONTACT DATA ///
////////////////////////

// Block aboutContacts: Converts profile details into contact rows on the about section.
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

// Block aboutSocials: Builds social links and filters out missing profile URLs.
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

////////////////////
//// SKILLS DATA ///
////////////////////

// Block skills: List of core skills shown as tag chips.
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

////////////////////////
//// EXPERIENCE DATA ///
////////////////////////

// Block experience: Work experience entries for the experience page and optional previews.
export const experience: ExperienceItem[] = [
  {
    slug: 'devops-engineer-imas',
    company: 'Imas NV / Van Genechten Packaging Group',
    title: 'DevOps Engineer',
    period: '2021 — Present',
    employmentType: 'Work experience',
    summary:
      'Started at Imas NV after my Graduate Programming internship and grew into a DevOps role at the intersection of infrastructure, automation, application platforms, and operational support for the Van Genechten Packaging Group IT environment.',
    sections: [
      {
        label: 'Context',
        items: [
          'Joined Imas NV after completing my Graduate Programming internship in 2021.',
          'Grew into a DevOps role because of my ability to work between software development and infrastructure.',
          'Worked in the internal IT organisation that supports Van Genechten Packaging Group across private cloud, application platforms, and factory-related technical environments.',
        ],
      },
      {
        label: 'Responsibilities',
        items: [
          'Support and automate private cloud and application platform environments, including virtual machines, host servers, SSL certificates, deployment support, and environment configuration.',
          'Maintain operational tooling using Ansible, Bash, Python, Jenkins pipelines, and systemd-based services.',
          'Support platform and container-related environments involving OpenShift, Kubernetes, Podman, Tekton-based workflows, and Linux systems.',
          'Contribute to GitLab administration, technical documentation, monitoring automation, and handover material.',
        ],
      },
      {
        label: 'Key tasks',
        items: [
          'Automated recurring operational tasks such as service setup, backup-related services, recovery-support scripts, monitoring agents, and infrastructure checks.',
          'Worked with Jenkins and Java/Groovy-based pipeline logic for CI/CD-related workflows.',
          'Supported backend-oriented monitoring by helping automate SNMP and Elastic Agent setups through Ansible.',
          'Assisted with IoT-related work, including support, debugging, and technical involvement with Smartbox devices used in factory environments.',
        ],
      },
      {
        label: 'Technical scope',
        items: [
          'Worked with Linux servers, OpenShift/Kubernetes hosts, iDRAC, physical server setup, cabling, virtual machines, and infrastructure automation.',
          'Supported infrastructure and automation around business-critical application environments, including WildFly-based runtime environments.',
          'Used scripting and configuration management to make operational work more repeatable, maintainable, and easier to hand over.',
        ],
      },
    ],
    technologies: [
      'Linux',
      'OpenShift',
      'Kubernetes',
      'Podman',
      'Ansible',
      'Jenkins',
      'Tekton',
      'GitLab',
      'Python',
      'Bash',
      'Java / Groovy',
      'WildFly',
      'systemd',
      'SNMP',
      'Elastic Agent',
      'Grafana',
      'VMs',
      'iDRAC',
    ],
  },
];

///////////////////////
//// EDUCATION DATA ///
///////////////////////

// Block education: Education entries shown under the full experience page.
export const education: EducationItem[] = [
  {
    slug: 'bachelor-software-development',
    programme: 'Bachelor in Applied Computer Science - Software Development',
    institution: 'Thomas More',
    period: '2022 — 2026',
    focus:
      'Bachelor programme followed through a work-study trajectory while working as a DevOps Engineer at Imas NV. The programme strengthened my software development background and connected it with my professional experience in automation, infrastructure, CI/CD, and technical delivery.',
    competencies: [
      'Analyse and implement software solutions in complex existing application environments.',
      'Work with backend communication, REST integration, Java-based systems, Maven projects, and structured development workflows.',
      'Combine software development with DevOps practices such as CI/CD, Linux, automation, infrastructure support, monitoring, and validation.',
      'Balance professional work, long-term study, project documentation, and technical delivery in a work-study context.',
    ],
    technologies: [
      'Java',
      'REST APIs',
      'Maven',
      'Python',
      'CI/CD',
      'Linux',
      'DevOps',
      'Documentation',
    ],
  },
  {
    slug: 'graduate-programming',
    programme: 'Graduate Programming',
    institution: 'Thomas More',
    period: 'Graduated in 2021',
    focus:
      'Initial higher-education programme in programming, completed before starting my professional DevOps role at Imas NV.',
    competencies: [
      'Programming fundamentals and practical software development.',
      'Internship experience that led to a professional role at Imas NV.',
      'Foundation for later growth into a profile combining software development and infrastructure.',
    ],
    technologies: ['Programming', 'Software development', 'Internship'],
  },
];

////////////////////
//// PROJECT DATA ///
////////////////////

// Block projects: Project cases that feed the project browser and detail pages.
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
    callout: {
      title: 'Context',
      body:
        'The homelab is intentionally treated as a learning environment: changes can be tested, observed and repeated before similar patterns are used in more critical settings.',
    },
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
    callout: {
      title: 'Throwback',
      body:
        'This project reflects operational work where preparation, validation and clear fallback thinking mattered more than adding another one-off script.',
    },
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
