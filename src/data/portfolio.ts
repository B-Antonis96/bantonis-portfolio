import type { ContentListVariant } from '@/types/content';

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

// Type ProjectTextSection: Lets a project define one extra titled text section.
export type ProjectTextSection = {
  title: string;
  body: string;
};

// Type ProjectListSection: Lets a project define one extra titled list section.
export type ProjectListSection = {
  title: string;
  items: string[];
  listVariant?: ContentListVariant;
};

// Type Project: Describes the project case sections shown on project overview and detail pages.
export type Project = {
  slug: string;
  title: string;
  summary: string;
  role?: string;
  timeline?: string;
  tags?: string[];
  goal?: string[];
  planning?: string[];
  results?: string[];
  overview?: string[];
  // Block projectOptionalDetails: Keeps supporting case-study fields available without mandatory rendering.
  contribution?: string[];
  teamContext?: string;
  evidence?: string[];
  customTextSection?: ProjectTextSection;
  customListSection?: ProjectListSection;
  stack: string[];
  links?: ExternalLink[];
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
    listVariant?: ContentListVariant;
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
      href: '/Bryan-Antonis-CV.pdf',
      downloadName: 'Bryan-Antonis-CV.pdf',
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
        listVariant: 'plain',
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
        listVariant: 'plain',
        items: [
          'Worked with Linux servers, OpenShift/Kubernetes hosts, iDRAC, physical server setup, cabling, virtual machines, and infrastructure automation.',
          'Used Ansible extensively to automate configuration, deployment, monitoring setup, service management, and recurring operational work across multiple systems.',
          'Supported infrastructure and automation around business-critical application environments, including WildFly-based runtime environments.',
          'Used scripting and configuration management to make operational work more repeatable, maintainable, and easier to hand over.',
        ],
      },
    ],
    technologies: [
      'Linux / systemd',
      'OpenShift / Kubernetes / Podman',
      'Ansible',
      'Jenkins / Tekton',
      'GitLab',
      'Python / Bash',
      'Java / Groovy / WildFly',
      'SNMP / Elastic Agent / Grafana',
      'VMs / iDRAC',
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
    technologies: [
      'Programming',
      'Software development',
      'Internship'
    ],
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
    goal: [
      'The homelab runs at home on a dedicated Intel NUC and is used as a controlled environment for self-hosted services, development workloads, infrastructure experiments, and operational practice.',
      'The setup is intentionally kept practical: Rocky Linux runs headless on bare metal, while services are containerized with Podman instead of introducing Kubernetes before it is needed.',
      'The platform is integrated with a broader home network setup, including VLANs, internal DNS, NAS-based storage, and VPN-only remote access.',
    ],
    contribution: [
      'Designed and maintained the base platform on an Intel NUC 11 Extreme Kit with 64 GB RAM, local storage, and an RTX 2060 for AI-related workloads.',
      'Containerized and operated internal services with Podman, including GitLab, a wiki, Nexus, Ollama with a web UI, test applications, databases, and temporary development workloads.',
      'Set up backup flows from the homelab server to a Synology DS423+ NAS using systemd timers and rsync.',
      'Built Bash scripts and later on switched to Python scripts to support operational tasks such as backups, maintenance, service handling, and internal automation.',
    ],
    planning: [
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
    ],
    media: [
      {
        type: 'image',
        src: '/projects/homelab/homelab_setup.png',
        alt: 'Physical homelab setup with Intel NUC and Synology NAS',
        caption: 'Physical homelab setup used for local services, experiments, and backups.',
      },
      {
        type: 'image',
        src: '/projects/homelab/intel_nuc.png',
        alt: 'Intel NUC homelab server',
        caption: 'Intel NUC bare-metal server running Rocky Linux and Podman workloads.',
      },
      {
        type: 'image',
        src: '/projects/homelab/synology_nas.png',
        alt: 'Synology NAS backup target',
        caption: 'Synology NAS used as a separate backup target for the homelab platform.',
      },
    ],
  },
  {
    slug: 'iot-essentials-pico',
    title: 'IoT Essentials Pico Project',
    summary:
      'A school IoT project using a Raspberry Pi Pico, CircuitPython, analog input, PWM output, sonar distance measurement, and RGB LED feedback.',
    role: 'Software Development Student',
    timeline: 'Academic year 2023 — 2024',
    tags: ['IoT', 'CircuitPython', 'Raspberry Pi Pico', 'Sensors'],
    goal: [
      'Build a working breadboard setup around a Raspberry Pi Pico using sensors, LEDs, analog input, and digital output.',
      'Read a potentiometer through an MCP3008 analog-to-digital converter and use the value to control LED intensity.',
      'Measure distance with an HC-SR04 sonar module and visualize distance ranges through an RGB LED.',
    ],
    contribution: [
      'Designed and wired the breadboard setup with the Raspberry Pi Pico, MCP3008, potentiometer, LEDs, resistors, RGB LED, and HC-SR04 sonar sensor.',
      'Implemented the CircuitPython logic for analog reading, PWM LED control, blinking logic, sonar measurement, and RGB LED state handling.',
      'Handled sensor edge cases, including limiting potentiometer values before applying them to the PWM duty cycle.',
      'Documented the electrical setup, component connections, code, test results, photos, video evidence, and self-evaluation.',
    ],
    planning: [
      'Started from the required hardware setup and translated it into a breadboard circuit with clear component connections.',
      'Implemented the software in small functional blocks: potentiometer reading, PWM output, blinking LED, sonar reading, and RGB feedback.',
      'Used terminal output to verify sensor values, LED states, distance readings, and color selection during testing.',
      'Validated the final behavior through photos, video evidence, and a checklist of required assignment criteria.',
    ],
    results: [
      'Potentiometer input was successfully read and used to control the brightness of a PWM-driven LED.',
      'A second LED blinked when the potentiometer value dropped below the configured threshold.',
      'The sonar sensor measured distance in centimeters and triggered RGB LED colors for defined ranges.',
      'All required assignment criteria were completed and documented with code, photos, video evidence, and self-evaluation.',
    ],
    overview: [
      'Raspberry Pi Pico mounted on a breadboard.',
      'MCP3008 used as analog-to-digital converter for potentiometer input.',
      'PWM-controlled white LED and threshold-based blinking red LED.',
      'HC-SR04 sonar sensor used for distance measurement.',
      'RGB LED used to visualize distance ranges: red, green, blue, and purple for invalid readings.',
    ],
    evidence: [
      'CircuitPython source code',
      'Electrical and component diagrams',
      'Photos of the breadboard setup',
      'Video demonstration',
      'Written project report',
    ],
    stack: [
      'Raspberry Pi Pico',
      'CircuitPython',
      'Python',
      'MCP3008',
      'HC-SR04',
      'PWM',
      'GPIO',
      'Breadboard',
      'RGB LED',
    ],
    links: [
      {
        label: 'Video demo',
        href: 'https://www.youtube.com/watch?v=zI1wQIAfBWI',
      },
      {
        label: 'Source code',
        href: 'https://gitlab.com/school9650615/individueel-project/-/blob/master/code.py',
      },
    ],
    media: [
      {
        type: 'image',
        src: '/projects/iot-essentials/pico-breadboard.png',
        alt: 'Raspberry Pi Pico breadboard setup',
        caption: 'Breadboard setup with Raspberry Pi Pico, MCP3008, LEDs, RGB LED, potentiometer, and sonar sensor.',
      },
      {
        type: 'image',
        src: '/projects/iot-essentials/circuit-diagram.png',
        alt: 'IoT Essentials circuit diagram',
        caption: 'Circuit and component diagram used to document the hardware setup.',
      },
    ],
  },
  {
    slug: "esf-plus-actiemin-realisation-phase",
    title: "ESF+ ActieMIN Realisation Phase",
    summary:
      "A team-based realisation project for an ESF+ context, focused on building and validating Power Apps support for stock management, reservations and operational workflows.",
    role: "Team Member – Realisation Phase",
    timeline: "Academic project",
    tags: ["ESF+", "Power Apps", "Power Platform", "SharePoint", "Team Project"],
    goal: [
      "Translate the ESF+ process needs into usable digital support.",
      "Support volunteers and administrators with stock and reservation workflows.",
      "Create a practical low-code solution that matched the realisation-phase requirements.",
      "Keep the solution understandable for non-technical users."
    ],
    planning: [
      "Worked as a team during the realisation phase of the ESF+ project.",
      "Divided responsibilities across Power Apps screens, data handling, access and documentation.",
      "Built and tested the solution iteratively based on project needs.",
      "Prepared app files, documentation and supporting material for delivery."
    ],
    results: [
      "Delivered Power Apps components for stock management and reservations.",
      "Provided screens for product lookup, stock updates and reservation handling.",
      "Configured shared access for project roles, administrators and users.",
      "Delivered app packages, flow material and supporting documentation through SharePoint."
    ],
    overview: [
      "The project supported an ESF+ initiative linked to food distribution and assistance for people in need.",
      "The solution was aimed at volunteers, administrators and project stakeholders.",
      "Power Apps was used to create practical workflow support without building a full custom application.",
      "The team focused on making the realisation phase concrete and demonstrable."
    ],
    contribution: [
      "Contributed as part of the team responsible for the ESF+ realisation phase.",
      "Helped build and validate Power Apps screens for stock and reservation flows.",
      "Supported access setup and sharing of the applications with the correct groups.",
      "Helped prepare SharePoint deliverables such as app packages, flow exports and documentation."
    ],
    teamContext:
      "This was a team project. The team was mainly responsible during the ESF+ realisation phase, where the process design was translated into working Power Apps components and deliverables.",
    evidence: [
      "Screenshots of Power Apps stock management, product management and reservation screens.",
      "Screenshots showing product creation, product editing, stock actions and reservation handling.",
      "Power Apps editor screenshot showing the reservation screen structure.",
      "Delivered documentation for administrators and users."
    ],
    stack: [
      "Microsoft Power Apps",
      "Microsoft Power Platform",
      "Power Automate",
      "SharePoint",
      "Microsoft 365"
    ],
    media: [
      {
        type: "image",
        src: "/projects/actiemin/stock-management-dashboard.png",
        alt: "Power Apps stock management dashboard for the ActieMin project",
        caption:
          "Main stock management screen with product search, location-based stock values, stock action selection, upload support and notes."
      },
      {
        type: "image",
        src: "/projects/actiemin/reservation-screen-editor.png",
        alt: "Power Apps editor view of the ActieMin reservation screen",
        caption:
          "Reservation screen in the Power Apps editor, showing product lookup, selected product details, reservation controls and the screen component tree."
      },
      {
        type: "image",
        src: "/projects/actiemin/product-create-form.png",
        alt: "Power Apps form for creating a new ActieMin product",
        caption:
          "New product form used to register a product name, promised stock amount and supporting note before adding it to the stock list."
      },
      {
        type: "image",
        src: "/projects/actiemin/product-edit-form.png",
        alt: "Power Apps form for editing an existing ActieMin product",
        caption:
          "Product edit form with editable product name, promised stock and active status for maintaining existing stock records."
      },
      {
        type: "image",
        src: "/projects/actiemin/product-stock-list.png",
        alt: "Power Apps product list showing promised stock values",
        caption:
          "Scrollable product list used to select stock items and inspect promised stock values before editing or processing them."
      },
      {
        type: "image",
        src: "/projects/actiemin/stock-action-selector.png",
        alt: "Power Apps dropdown with ActieMin stock action choices",
        caption:
          "Stock action selector with delivery, transfer and correction options for Foodsavers, ActieMin and Lidwina stock flows."
      },
      {
        type: "image",
        src: "/projects/actiemin/stock-action-controls.png",
        alt: "Power Apps controls for stock updates and attachment upload",
        caption:
          "Supporting action controls for changing stock, uploading an attachment and adding a note to the stock operation."
      }
    ]
  }
];
