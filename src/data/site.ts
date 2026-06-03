////////////////////////
//// SITE METADATA ///
////////////////////////

// Block siteMetadata: Base details for browser metadata and social previews.
export const siteMetadata = {
  title: 'Bryan Antonis',
  description: 'DevOps Engineer Portfolio',
  socialImagePath: '/avatar.png'
};

////////////////////////
//// LAYOUT CONTENT ///
////////////////////////

// Block layoutContent: Text for global layout elements such as the skip link.
export const layoutContent = {
  skipToContentLabel: 'Skip to content'
};

////////////////////////////
//// NAVIGATION CONTENT ///
////////////////////////////

// Block navigationContent: Defines the brand label and main links for site navigation.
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

///////////////////////////////
//// THEME TOGGLE CONTENT ///
///////////////////////////////

// Block themeToggleContent: Labels and accessible name for the theme button.
export const themeToggleContent = {
  ariaLabel: 'Toggle theme',
  lightLabel: '☀️ Light',
  darkLabel: '🌙 Dark'
};

///////////////////////////////
//// COOKIE NOTICE CONTENT ///
///////////////////////////////

// Block cookieNoticeContent: Copy for the privacy and cookie information at the bottom of the page.
export const cookieNoticeContent = {
  title: 'Quick note:',
  body:
    'No tracking cookies are used on this site. This banner is just here to satisfy legal requirements and to let you know that I care about your privacy.',
  dismissLabel: 'Dismiss'
};

//////////////////////
//// FOOTER CONTENT ///
//////////////////////

// Block footerContent: Short footer copy shown next to the year.
export const footerContent = {
  builtWithLabel: 'Built with Next.js + React-Bootstrap'
};

/////////////////////////////////
//// PROJECT BROWSER CONTENT ///
/////////////////////////////////

// Block projectsBrowserContent: Labels and templates for project list cards.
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
  cardCommandTemplate: 'projects / {slug}'
};

////////////////////////////
//// DOCUMENT LIST CONTENT ///
////////////////////////////

// Block documentListContent: Labels for document actions in document cards.
export const documentListContent = {
  openDocumentLabel: 'Open document'
};

//////////////////////
//// PAGE CONTENT ///
//////////////////////

// Block pageContent: Page-specific metadata, labels, and section titles.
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
    }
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
    sidebarLabel: 'Project supporting details',
    openMediaLabel: 'Open media fullscreen',
    closeMediaLabel: 'Close media preview',
    sectionLabels: {
      context: 'Goal',
      approach: 'Planning',
      results: 'Results',
      media: 'Media',
      systemOverview: 'Overview'
    },
  },
};
