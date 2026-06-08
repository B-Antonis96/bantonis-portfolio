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
  passwordProtected?: boolean;
};

// Type MediaItem: Normalizes images, videos, and embeds for project media.
export type MediaItem = {
  type: 'image' | 'video' | 'embed';
  src: string;
  alt?: string;
  caption?: string;
};

// Type CodeExample: Points one project to a full source file rendered inline with syntax highlighting.
export type CodeExample = {
  title: string;
  description?: string;
  fileName: string;
  language: string;
  sourcePath: string;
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
  codeExamples?: CodeExample[];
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

// Type ProfileTimelineItem: Describes the combined study and work trajectory shown in the profile section.
export type ProfileTimelineItem = {
  period: string;
  title: string;
  organisation: string;
  description: string;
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
      'This portfolio brings together my internship, work experience, education and selected projects. I followed my Bachelor Software Development through a work-study trajectory while working as a DevOps Engineer at Imas NV.',
    image: {
      src: '/bryan.webp',
      width: 1169,
      height: 1200,
    },
    primaryCtaLabel: 'View internship',
    primaryCtaHref: '/internship/',
    secondaryCtaLabel: 'View projects',
    secondaryCtaHref: '/projects/',
    profileCtaLabel: 'cat profile.md',
    photoAltSuffix: 'profile photo',
  },
  experience: {
    heading: 'Experience',
    description:
      'A concise overview of my work experience, internship, education, responsibilities and selected deliverables.',
    allExperienceLabel: 'All experience',
  },
  profile: {
    heading: 'Profile',
    intro:
      'I am a Software Development bachelor student and DevOps Engineer at Imas NV.',
    image: {
      src: '/avatar.webp',
      width: 630,
      height: 750,
    },
    paragraphs: [
      'I work across application development, automation, Linux infrastructure, CI/CD, observability and technical documentation.',
      'I prefer practical systems that are maintainable, repeatable and easy to hand over. My work-study trajectory connects my DevOps role with my software development education.',
    ],
    trajectoryHeading: 'Work & study trajectory',
    trajectory: [
      {
        period: '2021',
        title: 'Graduate Programming internship',
        organisation: 'Imas NV',
        description:
          'Completed my Graduate Programming internship at Imas NV, which led to a professional role in the same organisation.',
      },
      {
        period: '2021 — Present',
        title: 'DevOps Engineer',
        organisation: 'Imas NV / Van Genechten Packaging Group',
        description:
          'Work in internal IT on automation, Linux systems, application platforms, CI/CD support, monitoring, documentation and handover material.',
      },
      {
        period: '2022 — 2026',
        title: 'Bachelor Software Development',
        organisation: 'Thomas More',
        description:
          'Followed the bachelor through a work-study trajectory while continuing to work as a DevOps Engineer.',
      },
      {
        period: '2025 — 2026',
        title: 'Internship case study',
        organisation: 'Imas NV',
        description:
          'Worked on Fenics ERP modernisation by helping bridge existing WildFly/RMI functionality with REST-based Quarkus services.',
      },
    ] satisfies ProfileTimelineItem[],
    fullExperienceLabel: 'View full experience',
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
  email: 'bryan-antonis@hotmail.com',
  github: 'https://github.com/B-Antonis96',
  linkedin: 'https://linkedin.com/in/bryan-antonis',
  tagline:
    'Combining software development, automation, platform work and clear technical documentation.',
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
  'IaC (Ansible)',
  'Observability (Grafana)',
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
          'Grew into a DevOps role by working between software development and infrastructure.',
          'Work in the internal IT organisation that supports Van Genechten Packaging Group across private cloud, application platforms and factory-related environments.',
        ],
      },
      {
        label: 'Responsibilities',
        items: [
          'Support and automate private cloud and application environments, including virtual machines, host servers, SSL certificates, deployment support and environment configuration.',
          'Maintain tooling with Ansible, Bash, Python, Jenkins pipelines and systemd services.',
          'Support OpenShift, Kubernetes, CEPH and Linux environments.',
          'Contribute to GitLab administration, documentation, monitoring automation and handover material.',
        ],
      },
      {
        label: 'Key tasks',
        items: [
          'Automated recurring tasks such as scripts, backup services, recovery support, monitoring agents and infrastructure checks.',
          'Worked with Jenkins and Java/Groovy pipeline logic for CI/CD workflows.',
          'Helped automate SNMP and Elastic Agent setup with Ansible.',
          'Supported Smartbox and IoT-related troubleshooting in factory environments.',
        ],
      },
      {
        label: 'Technical scope',
        listVariant: 'plain',
        items: [
          'Worked with Linux servers, OpenShift/Kubernetes hosts, iDRAC, physical server setup, cabling, virtual machines and infrastructure automation.',
          'Used Ansible for configuration, deployment, monitoring setup, service management and repeatable operations.',
          'Supported WildFly-based application environments.',
          'Used scripting and configuration management to make operational work easier to maintain and hand over.',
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
      'Bachelor programme followed through a work-study trajectory while working as a DevOps Engineer at Imas NV. The programme strengthened my software development background and connected it with professional work in automation, infrastructure, CI/CD and documentation.',
    competencies: [
      'Analyse and implement software solutions in existing application environments.',
      'Work with backend communication, REST integration, Java systems, Maven projects and structured development.',
      'Connect software development with DevOps practices such as CI/CD, Linux, automation, infrastructure support and monitoring.',
      'Combine professional work, long-term study, project documentation and delivery.',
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
      'Foundation for later work across software development and infrastructure.',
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
    slug: "esf-plus-actiemin-realisation-phase",
    title: "ESF+ ActieMIN Power Apps",
    summary:
      "A team realisation project for an ESF+ context, building Power Apps support for stock management, reservations, product handling and related SharePoint-based workflows.",
    role: "Power Platform / Team Member",
    timeline: "Academic project: 2025 — 2026",
    tags: ["ESF+", "Power Apps", "Power Platform", "SharePoint", "Power Automate", "Team Project"],
    goal: [
      "Translate stock, product and reservation processes into simple digital support for volunteers and administrators.",
      "Build a low-code solution that uses Power Apps, SharePoint and Power Platform components instead of a custom application.",
      "Keep the application understandable for non-technical users while still supporting structured data handling, access control and handover."
    ],
    planning: [
      "Split the work across Power Apps screens, SharePoint list structure, data handling, access setup and documentation.",
      "Built and tested the screens iteratively based on the required stock, product and reservation workflows.",
      "Prepared app packages, flow exports, SharePoint deliverables and user documentation for handover."
    ],
    results: [
      "Delivered Power Apps screens for stock management, product lookup, product creation, stock updates and reservations.",
      "Configured shared access for project roles and users through the Microsoft 365 and SharePoint environment.",
      "Delivered supporting SharePoint material, including application packages, flow exports and administrator/user documentation."
    ],
    overview: [
      "The project supported an ESF+ initiative linked to food distribution and assistance for people in need.",
      "Power Apps was used to support the workflows without building a full custom application from scratch.",
      "SharePoint lists and Power Platform components were used as the basis for storing, updating and sharing project data.",
      "The realisation phase translated the process design into usable screens, structured data handling and handover material."
    ],
    contribution: [
      "Built and validated Power Apps screens for stock, product and reservation workflows.",
      "Worked with SharePoint-based data structures used by the app for product, stock and reservation information.",
      "Supported access setup and sharing of the applications with the correct project roles and user groups.",
      "Helped verify input flows, screen behaviour and user-facing validations during testing.",
      "Prepared delivery material such as app packages, flow exports and administrator/user documentation."
    ],
    teamContext:
      "Team project during the ESF+ realisation phase. The team translated the process design into working Power Apps components, SharePoint-backed data flows and handover material.",
    evidence: [
      "Screenshots of stock management, product management and reservation screens.",
      "Power Apps editor screenshot showing the reservation screen structure and component tree.",
      "SharePoint-based delivery material including app packages, flow exports and documentation.",
      "Delivered administrator and user documentation."
    ],
    stack: [
      "Microsoft Power Apps",
      "Microsoft Power Platform",
      "Power Automate",
      "SharePoint",
      "Microsoft 365",
      "SharePoint Lists",
      "Access Management"
    ],
    media: [
      {
        type: "image",
        src: "/projects/actiemin/stock-management-dashboard.webp",
        alt: "Power Apps stock management dashboard for the ActieMin project",
        caption:
          "Main stock management screen with product search, stock values, action selection, upload support and notes."
      },
      {
        type: "image",
        src: "/projects/actiemin/reservation-screen-editor.webp",
        alt: "Power Apps editor view of the ActieMin reservation screen",
        caption:
          "Reservation screen in the Power Apps editor with product lookup, reservation controls and the component tree."
      },
      {
        type: "image",
        src: "/projects/actiemin/product-create-form.webp",
        alt: "Power Apps form for creating a new ActieMin product",
        caption:
          "New product form for product name, promised stock and a supporting note."
      },
      {
        type: "image",
        src: "/projects/actiemin/product-edit-form.webp",
        alt: "Power Apps form for editing an existing ActieMin product",
        caption:
          "Product edit form with product name, promised stock and active status."
      },
      {
        type: "image",
        src: "/projects/actiemin/stock-action-selector.webp",
        alt: "Power Apps dropdown with ActieMin stock action choices",
        caption:
          "Stock action selector with delivery, transfer and correction options."
      }
    ]
  },
  {
    slug: 'email-msg-extractor',
    title: 'Email MSG Attachment Extractor',
    summary:
      'A JavaFX desktop tool that extracts attachments from Outlook .MSG files into structured local folders.',
    role: 'Java Desktop Developer',
    timeline: 'Personal project: 2025',
    tags: ['Java', 'JavaFX', 'File Processing'],
    goal: [
      'Help a friend process customer and supplier emails with many attachments.',
      'Replace a PowerShell script that became unreliable on an ARM64 Windows laptop.',
      'Process .MSG files locally without depending on Outlook automation.',
    ],
    contribution: [
      'Built a JavaFX interface with drag-and-drop, file chooser support and Dutch messages.',
      'Parsed .MSG files with the Simple Java Mail Outlook message parser.',
      'Added folder processing, attachment extraction, safe filenames and duplicate handling.',
    ],
    planning: [
      'Mapped the manual workflow: open .MSG files and save attachments one by one.',
      'Kept the scope narrow: choose a work folder, drop or select files and extract attachments.',
      'Validated Java libraries for local .MSG parsing.',
    ],
    results: [
      'Desktop utility for extracting true attachments from single .MSG files or folders.',
      'Predictable output folders under a user-selected base directory.',
      'Working Windows version now used on my friend\'s laptop, where the earlier PowerShell script was no longer reliable.',
    ],
    overview: [
      'JavaFX app with drag-and-drop and file chooser input.',
      'Batch-processes .MSG files from selected folders.',
      'Filters true attachments and writes safe, non-overwriting filenames.',
    ],
    evidence: [
      'JavaFX extraction workflow code example.',
      '.MSG parsing, attachment extraction and filename handling code example.',
      'Settings persistence code example for the selected output folder.',
    ],
    stack: [
      'Java',
      'JavaFX',
      'Simple Java Mail',
      'Outlook MSG Parser',
      'File I/O',
      'Drag and Drop',
    ],
    links: [],
    media: [
      {
        type: 'image',
        src: '/projects/email-extractor/app-icon.webp',
        alt: 'Icon of the Email MSG Attachment Extractor JavaFX application',
        caption:
          'Application icon for the Email MSG Attachment Extractor.',
      },
      {
        type: 'image',
        src: '/projects/email-extractor/app-window-mac.webp',
        alt: 'Email MSG extractor app window on macOS',
        caption:
          'Screenshot of the Email MSG Attachment Extractor application on macOS, showing the JavaFX interface with drag-and-drop functionality.',
      },
      {
        type: 'image',
        src: '/projects/email-extractor/app-window-windows.webp',
        alt: 'Email MSG extractor app window on Windows',
        caption:
          'Windows version running on my friend\'s laptop, with drag-and-drop input and a selected work folder.',
      },
    ],
    codeExamples: [
      {
        title: 'JavaFX extraction workflow',
        description:
          'Main application file with drag-and-drop, MSG parsing and attachment extraction.',
        fileName: 'EmailExtractorApp.java',
        language: 'java',
        sourcePath: 'email-extractor/EmailExtractorApp.java',
      },
      {
        title: 'Settings persistence',
        description:
          'Small settings manager that stores and reloads the selected base output directory.',
        fileName: 'SettingsManager.java',
        language: 'java',
        sourcePath: 'email-extractor/SettingsManager.java',
      },
    ],
  },
  {
    slug: 'pico-door-alarm',
    title: 'Pico Door Alarm',
    summary:
      'A Pico W/H door alarm prototype that evolved into a soldered, 3D-printed MicroPython build with Telegram alerts through the Home Telegram Bot REST API endpoint.',
    role: 'Embedded / Home Automation Developer',
    timeline: 'Personal project: 2024 — 2025',
    tags: ['MicroPython', 'Pico W/H', 'REST', 'IoT'],
    goal: [
      'Detect door activity with a small embedded setup.',
      'Give local visual and audio feedback for alarm and safety states.',
      'Send selected alarm and safety messages through the Home Telegram Bot REST API endpoint.',
    ],
    contribution: [
      'Built the Pico W/H control logic for sensor input, local indicators, buzzer behavior and mode handling.',
      'Implemented alarm, muted and safety-oriented states without exposing the full operational sequence publicly.',
      'Connected the device to the Home Telegram Bot REST API endpoint over WiFi.',
    ],
    planning: [
      'Built v1 around September 2024 as a rough breadboard proof of concept with distance-based detection and Telegram alerts.',
      'Reworked v2 around November 2024 with a magnetic contact sensor and a soldered prototype board.',
      'Moved from CircuitPython to MicroPython because the first version did not stay reliably connected on my Omada WiFi setup.',
      'Designed a FreeCAD 3D-printed enclosure around December 2024 and refined the case and firmware by May 2025.',
    ],
    results: [
      'Working door alarm prototype with stable WiFi notifications through the Home Telegram Bot REST API endpoint.',
      'Separate alarm and safety demonstrations can show the behaviour without revealing the full setup.',
      'Clear physical status feedback without needing to open an app.',
    ],
    overview: [
      'Pico W/H firmware with WiFi and REST calls.',
      'Magnetic contact input with local LED and buzzer feedback.',
      'Home Telegram Bot integration for selected alert and safety messages.',
    ],
    evidence: [
      'Public code snippets show mode timing, feedback patterns and rate-limited REST notifications.',
      'Photos show the evolution from breadboard prototype to soldered board, power board and 3D-printed enclosure.',
      'Connected the device to the Home Telegram Bot REST API endpoint for selected alert delivery.',
    ],
    customTextSection: {
      title: 'Public demo scope',
      body:
        'The public portfolio omits source code, exact timing, wiring details and the complete operating sequence. It shows the concept through architecture-level notes and isolated media fragments, while deeper technical context is reserved for a private jury moment.',
    },
    stack: [
      'Raspberry Pi Pico W/H',
      'MicroPython',
      'CircuitPython',
      'WiFi',
      'REST',
      'Magnetic Switch',
      'LEDs',
      'Buzzer',
      'Home Telegram Bot',
    ],
    media: [
      {
        type: 'image',
        src: '/projects/home-alarm/board_v1.webp',
        alt: 'First Pico door alarm breadboard prototype',
        caption:
          'First breadboard prototype with Raspberry Pi Pico W/H, buzzer, LEDs and an early distance-sensor setup.',
      },
      {
        type: 'image',
        src: '/projects/home-alarm/board_v2.webp',
        alt: 'Soldered Pico door alarm board with magnetic contact sensor',
        caption:
          'Second prototype on a soldered board, next to the magnetic contact sensor used for door state detection.',
      },
      {
        type: 'image',
        src: '/projects/home-alarm/board_v3_working_prototype_usb.webp',
        alt: 'Working Pico door alarm prototype mounted near a door',
        caption:
          'Working USB-powered prototype mounted near the door, with local buttons, buzzer and LED feedback.',
      },
      {
        type: 'image',
        src: '/projects/home-alarm/board_v3_finalstate_power_tranformator.webp',
        alt: 'Pico door alarm board with separate power supply board',
        caption:
          'Final electronics layout with a separate power board and the Pico control board before enclosure assembly.',
      },
      {
        type: 'image',
        src: '/projects/home-alarm/case_prototype_v3.webp',
        alt: 'FreeCAD model of the Pico door alarm enclosure',
        caption:
          'FreeCAD enclosure design with space for the electronics, ventilation, cable routing and mounting points.',
      },
      {
        type: 'image',
        src: '/projects/home-alarm/v3_case_3dprinting.webp',
        alt: '3D-printed Pico door alarm enclosure on a printer',
        caption:
          '3D-printed enclosure parts during production on a Creality printer.',
      },
      {
        type: 'image',
        src: '/projects/home-alarm/v3_finalstate_working.webp',
        alt: 'Final mounted Pico door alarm with enclosure',
        caption:
          'Final mounted prototype with 3D-printed housing and visible control board beside the magnetic contact sensor.',
      },
      {
        type: 'image',
        src: '/projects/home-alarm/message_telegram_bot.webp',
        alt: 'Telegram messages from the Pico door alarm',
        caption:
          'Telegram alert flow from the Home Telegram Bot, showing the door alarm message and the safety-mode acknowledgement.',
      },
    ],
    codeExamples: [
      {
        title: 'Mode orchestration excerpt',
        description:
          'Public firmware excerpt showing how the alarm, safety and feedback modes are coordinated without exposing the complete operating sequence.',
        fileName: 'main.py',
        language: 'py',
        sourcePath: 'home-alarm/main.py',
      },
      {
        title: 'Timed mode helper',
        description:
          'Reusable MicroPython state helper for active and pending modes with tick-based timers.',
        fileName: 'mode.py',
        language: 'py',
        sourcePath: 'home-alarm/mode.py',
      },
      {
        title: 'WiFi and REST client',
        description:
          'Sanitized client code for WiFi connection, reconnect checks and rate-limited alert posts.',
        fileName: 'connection.py',
        language: 'py',
        sourcePath: 'home-alarm/connection.py',
      },
    ],
  },
  {
    slug: 'home-telegram-bot',
    title: 'Home Telegram Bot',
    summary:
      'A FastAPI and Telegram bot service running in my homelab on a Raspberry Pi 5 for internal home alerts and simple remote commands.',
    role: 'Python / Home Automation Developer',
    timeline: 'Personal project: 2024',
    tags: ['Python', 'FastAPI', 'Telegram', 'Podman'],
    goal: [
      'Forward internal home automation alerts to Telegram.',
      'Keep the REST API internal while allowing validated bot commands from Telegram.',
      'Use the bot as a base for future log-based alerts and small home services.',
    ],
    contribution: [
      'Built FastAPI endpoints for messages, system messages and media uploads.',
      'Integrated Telegram bot commands and message forwarding.',
      'Added user and chat validation based on configured Telegram users.',
      'Deployed the service on a Raspberry Pi 5 (NetBox) with Podman and systemd Quadlet.',
    ],
    planning: [
      'Started with the door alarm notification use case.',
      'Separated internal REST calls from public Telegram bot interaction.',
      'Kept the service small so other homelab scripts and devices can call it easily.',
    ],
    results: [
      'Working notification API used by the door alarm project.',
      'Telegram commands for basic interaction, including retrieving the current home public IP.',
      'Support for text alerts, system messages and photo uploads.',
    ],
    overview: [
      'FastAPI service for internal message and media endpoints.',
      'Telegram bot polling for validated commands.',
      'Runs as a Podman/systemd Quadlet service on a Raspberry Pi 5 inside the homelab.',
    ],
    evidence: [
      'FastAPI message and media endpoint code example.',
      'Telegram user and chat validation code example.',
      'Async startup code for Telegram polling and Uvicorn.',
    ],
    stack: [
      'Python',
      'FastAPI',
      'python-telegram-bot',
      'Uvicorn',
      'Podman',
      'systemd Quadlet',
      'Raspberry Pi 5',
      'REST',
    ],
    media: [
      {
        type: 'image',
        src: '/projects/home-telegram-bot/telegram-alert.webp',
        alt: 'Telegram alert sent by the Home Telegram Bot',
        caption:
          'Telegram alert generated from the /hi command.',
      },
    ],
    codeExamples: [
      {
        title: 'Message API',
        description:
          'FastAPI endpoints that receive internal messages, system messages and media uploads.',
        fileName: 'message_api.py',
        language: 'py',
        sourcePath: 'home-telegram-bot/message_api.py',
      },
      {
        title: 'Telegram access check',
        description:
          'User and chat validation before Telegram commands are allowed.',
        fileName: 'telegram_access.py',
        language: 'py',
        sourcePath: 'home-telegram-bot/telegram_access.py',
      },
      {
        title: 'Bot and API startup',
        description:
          'Async startup that runs Telegram polling and the Uvicorn webserver in one service.',
        fileName: 'service_startup.py',
        language: 'py',
        sourcePath: 'home-telegram-bot/service_startup.py',
      },
    ],
  },
  {
    slug: 'ar-bowling-game',
    title: 'AR Bowling Game',
    summary:
      'A school team project: an AR bowling game in Unity, wrapped in Flutter, with a Spring backend for users, game sessions, scores and notifications.',
    role: 'Backend / Integration Developer',
    timeline: 'Academic project: 2024',
    tags: ['Unity', 'Flutter', 'Spring Boot', 'AR', 'Integration'],
    goal: [
      'Build a playable AR bowling prototype for an arcade-style flow.',
      'Connect Unity gameplay to a Flutter wrapper for login, navigation and game flow.',
      'Store user, session and score data through Spring backend services.',
      'Integrate the mobile frontend, Unity layer and backend APIs into one working prototype.',
    ],
    contribution: [
      'Took responsibility for backend integration and configuration work across gateway routing, user/game endpoints, MongoDB configuration and Docker setup.',
      'Worked on the Flutter-Unity communication layer, including data passed from Unity gameplay back to the Flutter wrapper.',
      'Connected and tested the frontend, Unity gameplay and backend APIs during final integration.',
      'Stabilized the app during final testing by resolving configuration, routing and communication issues between the different layers.',
    ],
    teamContext:
      'Team project with one fellow student. My focus was integration work: backend connectivity, gateway and service configuration, Docker setup and the Flutter-Unity communication flow.',
    planning: [
      'Split the work into a Flutter/Unity frontend and Spring backend services.',
      'Used Unity and C# for gameplay, with Flutter handling the arcade-style app flow.',
      'Placed user, game data and notification services behind a Spring Cloud Gateway.',
      'Validated the integration path between the Flutter wrapper, Unity gameplay and backend services during final testing.',
    ],
    results: [
      'Working AR bowling prototype running Unity gameplay through the Flutter app.',
      'Backend services for users, sessions, scores and notifications.',
      'Configured gateway routing and service connectivity for the backend APIs.',
      'Practical experience integrating mobile, game and backend parts in a small team.',
    ],
    overview: [
      'Unity AR gameplay with C# scripts.',
      'Flutter wrapper for login, navigation and app flow.',
      'Spring backend with API gateway, MySQL and MongoDB.',
      'Docker-based setup for backend service configuration and local testing.',
    ],
    evidence: [
      'Frontend and backend repositories.',
      'Commit history for backend integration, configuration, Docker setup and Flutter-Unity communication.',
      'Screenshot and demo video of the prototype.',
    ],
    stack: [
      'Unity',
      'C#',
      'Flutter',
      'Dart',
      'Vuforia',
      'Spring Boot',
      'Spring Cloud Gateway',
      'MySQL',
      'MongoDB',
      'Docker',
      'GitHub Actions',
    ],
    links: [
      {
        label: 'Backend repository',
        href: 'https://github.com/B-Antonis96/BowlingGameBackEnd',
      },
      {
        label: 'Frontend repository',
        href: 'https://github.com/B-Antonis96/BowlingGameFrontEnd',
      },
    ],
    media: [
      {
        type: 'image',
        src: '/projects/ar-game/app-in-action.webp',
        alt: 'AR bowling game app in action',
        caption:
          'Screenshot of the AR bowling application in use, showing the Flutter wrapper with the Unity-based AR gameplay.',
      },
      {
        type: 'image',
        src: '/projects/ar-game/app-in-development.webp',
        alt: 'AR bowling game app in development',
        caption:
          'Screenshot of the AR bowling application in development, showing Unity game studio with the bowling game scene and C# scripts for game logic.',
      },
      {
        type: 'video',
        src: '/projects/ar-game/OpnameBowlingGame.mp4',
        alt: 'AR bowling game app in action video',
        caption:
          'Short demo video showing the AR bowling app in action, including the Unity gameplay running through the Flutter application.',
      },
    ],
  },
  {
    slug: 'iot-essentials-pico',
    title: 'IoT Essentials Pico Project',
    summary:
      'A school IoT assignment using a Raspberry Pi Pico, CircuitPython, analog input, PWM output, sonar measurement and RGB LED feedback.',
    role: 'Software Development Student',
    timeline: 'Academic year: 2024',
    tags: ['IoT', 'CircuitPython', 'Raspberry Pi Pico', 'Sensors'],
    goal: [
      'Build a breadboard setup with a Raspberry Pi Pico, sensors and LEDs.',
      'Use a potentiometer value to control PWM LED brightness.',
      'Measure distance with a sonar sensor and show ranges through an RGB LED.',
    ],
    contribution: [
      'Wired the Pico, MCP3008, potentiometer, LEDs, RGB LED and HC-SR04 sonar sensor.',
      'Implemented CircuitPython for analog reading, PWM control, blinking, sonar measurement and RGB states.',
      'Documented the circuit, code, tests, photos, video and self-evaluation.',
    ],
    planning: [
      'Translated the hardware requirements into a breadboard circuit and diagram.',
      'Built the software in small parts: potentiometer, PWM, blinking LED, sonar and RGB feedback.',
      'Verified behavior through terminal output, photos and video.',
    ],
    results: [
      'Potentiometer input controlled LED brightness through PWM.',
      'Threshold logic triggered a second blinking LED.',
      'Sonar distance ranges were shown through RGB LED colors.',
      'Required assignment criteria were completed and documented.',
    ],
    overview: [
      'Raspberry Pi Pico with MCP3008 for analog input.',
      'PWM white LED, threshold red LED and RGB LED feedback.',
      'HC-SR04 sonar distance measurement.',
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
        src: '/projects/iot-essentials/pico-breadboard.webp',
        alt: 'Raspberry Pi Pico breadboard setup',
        caption: 'Breadboard setup with Raspberry Pi Pico, MCP3008, LEDs, RGB LED, potentiometer, and sonar sensor.',
      },
      {
        type: 'image',
        src: '/projects/iot-essentials/circuit-diagram.webp',
        alt: 'IoT Essentials circuit diagram',
        caption: 'Circuit and component diagram used to document the hardware setup.',
      },
    ],
  },
    {
    slug: 'homelab-platform',
    title: 'Homelab Platform',
    summary:
      'A personal homelab on an Intel NUC for self-hosted tools, backups, local services and infrastructure experiments.',
    role: 'Owner / DevOps',
    timeline: 'Personal project: 2023 — Ongoing',
    tags: ['Podman', 'Linux', 'Self-hosting', 'Automation'],
    goal: [
      'Run self-hosted development tools and test workloads in a local environment.',
      'Keep the setup maintainable with Rocky Linux on bare metal and Podman containers.',
      'Integrate storage, DNS, VLANs and VPN access without exposing services publicly.',
    ],
    contribution: [
      'Set up and maintained an Intel NUC 11 Extreme with Rocky Linux, 64 GB RAM, local storage and an RTX 2060.',
      'Ran services such as GitLab, a wiki, Nexus, Ollama, databases and temporary test apps with Podman.',
      'Automated backups and maintenance with systemd timers, rsync, Bash and Python.',
    ],
    planning: [
      'Used Podman before adding orchestration, because Kubernetes/OKD is not needed for the current workload.',
      'Used macvlan networking for services that need their own local IP.',
      'Kept services internal-only and accessed remotely through VPN.',
    ],
    results: [
      'Usable local environment for private tools, AI tests, backups and learning.',
      'Scheduled backups to a Synology DS423+ NAS during the day.',
      'Clear next step toward a single-node OKD setup when the added complexity becomes useful.',
    ],
    overview: [
      'Intel NUC 11 Extreme as the main bare-metal Linux host.',
      'Synology DS423+ as a separate storage and backup target.',
      'TP-Link Omada router and switching layer for the internal network setup.',
    ],
    evidence: [
      'Photos of the physical server, NAS and network shelf.',
      'Python backup scheduler with JSON configs, retention cleanup, NFS mount checks and dynamic schedule reloads.',
      'Internal-only service approach with VPN access instead of public exposure.',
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
      'TP-Link Omada',
    ],
    media: [
      {
        type: 'image',
        src: '/projects/homelab/homelab_setup.webp',
        alt: 'Physical homelab setup with Intel NUC and Synology NAS',
        caption: 'Physical homelab setup used for local services, experiments, and backups.',
      },
      {
        type: 'image',
        src: '/projects/homelab/intel_nuc.webp',
        alt: 'Intel NUC homelab server',
        caption: 'Intel NUC bare-metal server running Rocky Linux and Podman workloads.',
      },
      {
        type: 'image',
        src: '/projects/homelab/network_setup.webp',
        alt: 'TP-Link Omada router and switching setup for the homelab network',
        caption:
          'Network shelf with TP-Link Omada routing and switching, labelled cabling and uplinks for the local services.',
      },
      {
        type: 'image',
        src: '/projects/homelab/synology_nas.webp',
        alt: 'Synology NAS backup target',
        caption: 'Synology NAS used as a separate backup target for the homelab platform.',
      },
    ],
    codeExamples: [
      {
        title: 'Backup scheduler service',
        description:
          'Python backup service using JSON configs, NFS mount validation, tar.gz archives, retention cleanup and dynamic schedule reloads.',
        fileName: 'backupsystem.py',
        language: 'py',
        sourcePath: 'homelab/backupsystem.py',
      },
    ],
  },
];
