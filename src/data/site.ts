export const siteMetadata = {
  title: 'Bryan Antonis — Portfolio',
  description: 'DevOps Engineer Portfolio',
  socialImagePath: '/avatar.png',
};

export const layoutContent = {
  skipToContentLabel: 'Skip to content',
};

export const navigationContent = {
  brandLabel: '<Portfolio/>',
  links: [
    { href: '/', label: 'Home' },
    { href: '/#about', label: 'About' },
    { href: '/experience', label: 'Experience' },
    { href: '/projects', label: 'Projects' },
    { href: '/internship', label: 'Internship' },
  ],
};

export const themeToggleContent = {
  ariaLabel: 'Toggle theme',
  lightLabel: '☀️ Light',
  darkLabel: '🌙 Dark',
};

export const cookieNoticeContent = {
  title: 'Quick note:',
  body:
    'No tracking cookies are used on this site. This banner is just here to satisfy legal requirements and to let you know that I care about your privacy.',
  dismissLabel: 'Dismiss',
};

export const footerContent = {
  builtWithLabel: 'Built with Next.js + React-Bootstrap',
};

export const projectsBrowserContent = {
  defaultHeading: 'Achievements & Projects',
  defaultSubheading: 'A selection of work, achievements, and technical case studies.',
  viewDetailsLabel: 'View details',
};

export const pageContent = {
  home: {
    featuredProjects: {
      allProjectsLabel: 'All projects',
    },
    experience: {
      allExperienceLabel: 'All experience',
    },
  },
  experience: {
    metadataTitle: 'Experience — Bryan Antonis',
    metadataDescription: 'A concise overview of work experience, roles, and deliveries.',
    heading: 'Experience',
    subheading: 'Roles, responsibilities, and work deliveries presented in a concise format.',
    backHomeLabel: 'Back to home',
  },
  projects: {
    metadataTitle: 'Projects — Bryan Antonis',
    metadataDescription: 'Project case studies, media, and outcomes.',
    heading: 'Achievements & Projects',
    subheading: 'Browse project case studies and selected technical work.',
    backHomeLabel: 'Back to home',
  },
  projectDetail: {
    backToProjectsLabel: 'Back to projects',
    linksEmptyState: 'External links are not published for this project yet.',
    documentsEmptyState: 'No supporting documents are published for this project yet.',
    sectionLabels: {
      context: 'Context',
      contribution: 'My Contribution',
      teamContext: 'Team Context',
      approach: 'Approach',
      results: 'Results',
      evidence: 'Evidence',
      media: 'Media',
      systemOverview: 'System Overview',
      stack: 'Tech Stack',
      documents: 'Documents',
      links: 'Links',
    },
  },
};
