export const siteMetadata = {
  title: 'Bryan Antonis',
  description: 'DevOps Engineer Portfolio',
  socialImagePath: '/avatar.png'
};

export const layoutContent = {
  skipToContentLabel: 'Skip to content'
};

export const navigationContent = {
  brandLabel: 'Portfolio: <Bantonis/>',
  links: [
    { href: '/', label: 'Home' },
    { href: '/#about', label: 'About' },
    { href: '/experience', label: 'Experience' },
    { href: '/projects', label: 'Projects' },
    { href: '/internship', label: 'Internship' }
  ],
};

export const themeToggleContent = {
  ariaLabel: 'Toggle theme',
  lightLabel: '☀️ Light',
  darkLabel: '🌙 Dark'
};

export const cookieNoticeContent = {
  title: 'Quick note:',
  body:
    'No tracking cookies are used on this site. This banner is just here to satisfy legal requirements and to let you know that I care about your privacy.',
  dismissLabel: 'Dismiss'
};

export const footerContent = {
  builtWithLabel: 'Built with Next.js + React-Bootstrap'
};

export const projectsBrowserContent = {
  defaultHeading: 'Achievements & Projects',
  defaultSubheading: 'A selection of work, achievements, and technical case studies.',
  viewDetailsLabel: 'View details',
  goalLabel: 'Goal',
  planningLabel: 'Planning',
  resultsLabel: 'Results',
  overviewLabel: 'Overview',
  roleLabel: 'Role',
  timelineLabel: 'Timeline',
  mediaLabel: 'Media',
  noMediaLabel: 'No media',
  eyebrow: 'Selected technical work',
  cardCommandTemplate: 'projects / {slug}',
  focusAreas: [
    {
      label: 'Goal & Planning',
      description: 'What the project needed to achieve and how the work was structured.'
    },
    {
      label: 'Role & Timeline',
      description: 'My responsibility and the period in which the work was carried out.'
    },
    {
      label: 'Results & Media',
      description: 'The visible outcomes, overview notes, and supporting project visuals.'
    }
  ]
};

export const documentListContent = {
  openDocumentLabel: 'Open document'
};

export const pageContent = {
  experience: {
    metadataTitle: 'Experience — Bryan Antonis',
    metadataDescription: 'A concise overview of work experience, roles, and deliveries.',
    heading: 'Experience',
    subheading: 'Roles, responsibilities, and work deliveries presented in a concise format.',
    backHomeLabel: 'Back to home',
    eyebrow: 'Professional profile',
    cardCommandTemplate: 'experience / {slug}',
    educationHeading: 'Education',
    educationSubheading:
      'Bachelor Software Development background connected to a DevOps-oriented technical profile.',
    educationCommandTemplate: 'education / {slug}',
    sectionLabels: {
      focus: 'Focus',
      competencies: 'Relevant competencies',
      stack: 'Technology stack'
    },
    focusAreas: [
      {
        label: 'Software Development',
        description: 'Structured solutions, maintainable implementation, and bachelor-level engineering practice.'
      },
      {
        label: 'DevOps Engineering',
        description: 'Automation, observability, repeatable infrastructure, and operational reliability.'
      },
      {
        label: 'Delivery & Documentation',
        description: 'Clear handover material, validation steps, and evidence-focused technical communication.'
      }
    ]
  },
  projects: {
    metadataTitle: 'Projects — Bryan Antonis',
    metadataDescription: 'Project case studies, media, and outcomes.',
    heading: 'Achievements & Projects',
    subheading: 'Browse project case studies and selected technical work.',
    backHomeLabel: 'Back to home'
  },
  projectDetail: {
    backToProjectsLabel: 'Back to projects',
    eyebrow: 'Project detail',
    focusCardLabels: {
      role: 'Role',
      timeline: 'Timeline',
      media: 'Media'
    },
    sidebarLabel: 'Project supporting details',
    sectionLabels: {
      context: 'Goal',
      approach: 'Planning',
      results: 'Results',
      media: 'Media',
      systemOverview: 'Overview'
    },
  },
};
