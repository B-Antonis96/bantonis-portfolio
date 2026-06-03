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
          'Support platform and container-related environments involving OpenShift, Kubernetes, CEPH, and Linux systems.',
          'Contribute to GitLab administration, technical documentation, monitoring automation, and handover material.',
        ],
      },
      {
        label: 'Key tasks',
        items: [
          'Developed and automated recurring operational tasks, including OOP Python scripts, Bash scripts, backup-related services, recovery-support tooling, monitoring agents, and infrastructure checks.',
          'Worked with Jenkins and Java/Groovy-based pipeline logic for CI/CD-related workflows.',
          'Supported backend-oriented monitoring by helping automate SNMP and Elastic Agent setups through Ansible.',
          'Assisted with IoT-related work, including support, debugging, and technical involvement with Smartbox devices used in factory environments.',
        ],
      },
      {
        label: 'Technical scope',
        items: [
          'Worked with Linux servers, OpenShift/Kubernetes hosts, iDRAC, physical server setup, cabling, virtual machines, and infrastructure automation.',
          'Used Ansible extensively to automate configuration, deployment, monitoring setup, service management, and recurring operational work across multiple systems.',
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
      'A self-hosted bare-metal platform used to run internal services, development workloads, AI experiments, backups, and network-integrated automation in a controlled home environment.',
    role: 'Platform / DevOps Engineer',
    timeline: 'Ongoing',
    tags: ['Podman', 'Linux', 'Self-hosting', 'Automation'],
    context: [
      'The homelab runs at home on a dedicated Intel NUC and is used as a controlled environment for self-hosted services, development workloads, infrastructure experiments, and operational practice.',
      'The setup is intentionally kept practical: Rocky Linux runs headless on bare metal, while services are containerized with Podman instead of introducing Kubernetes before it is needed.',
      'The platform is integrated with a broader home network setup, including VLANs, internal DNS, NAS-based storage, and VPN-only remote access.',
    ],
    contribution: [
      'Designed and maintained the base platform on an Intel NUC 11 Extreme Kit with 64 GB RAM, local storage, and an RTX 2060 for AI-related workloads.',
      'Containerized and operated internal services with Podman, including GitLab, a wiki, Nexus, Ollama with a web UI, test applications, databases, and temporary development workloads.',
      'Set up backup flows from the homelab server to a Synology NAS using systemd timers and rsync.',
      'Built Bash and Python scripts to support operational tasks such as backups, maintenance, service handling, and internal automation.',
    ],
    approach: [
      'Kept the platform simple and maintainable by using bare-metal Rocky Linux with Podman as the main runtime.',
      'Used macvlan networking for selected containers so services can receive their own IP addresses on the local network.',
      'Separated home network traffic through VLANs for main, guest, storage, IoT, and secure use cases.',
      'Kept services internal-only and accessed remotely through VPN instead of exposing them publicly.',
    ],
    results: [
      'A practical self-hosted platform for running private development tools, internal services, AI experiments, and temporary test applications.',
      'A repeatable backup routine to a Synology NAS, executed every three hours during the day through systemd and rsync within Python based software.',
      'A controlled environment to test infrastructure ideas before applying similar concepts in professional or larger environments.',
      'A clear growth path towards a future single-node OKD setup for deeper Kubernetes/OpenShift practice outside work.',
    ],
    evidence: [
      'Cockpit dashboard screenshots',
      'Sanitized service overview',
      'Sanitized Podman container setup',
      'Backup timer/service configuration',
      'Homelab topology diagram',
    ],
    systemOverview: [
      'Intel NUC 11 Extreme Kit NUC11BTMi7 with RTX 2060, 64 GB RAM, and approximately 3.5 TB local storage.',
      'Rocky Linux headless bare-metal host running Podman containers.',
      'Synology DS423+ NAS with 6 TB used as a separate backup target.',
      'Internal services including GitLab, wiki, Nexus, Ollama web UI, test applications, databases, and temporary development workloads.',
      'Network integration with VLANs, internal DNS, macvlan-based container networking, and VPN-only remote access.',
    ],
    stack: [
      'Rocky Linux',
      'Podman',
      'systemd',
      'rsync',
      'Bash',
      'Python',
      'GitLab',
      'Nexus',
      'Ollama',
      'macvlan',
      'Synology NAS',
      'WireGuard',
    ],
    links: [],
    media: [
      {
        type: 'image',
        src: '/projects/homelab-platform/topology.png',
        alt: 'Homelab topology diagram',
      },
      {
        type: 'image',
        src: '/projects/homelab-platform/cockpit-dashboard.png',
        alt: 'Cockpit dashboard of the homelab server',
      },
    ],
  },
];
