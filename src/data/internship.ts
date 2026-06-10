import type { DocumentLink } from '@/data/portfolio';

// Type InternshipCaseStudy: Bundles all internship content, labels, and documents for the internship page.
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
  focusKicker: string;
  context: string[];
  contribution: string[];
  documents: DocumentLink[];
  navigation: {
    backHomeLabel: string;
  };
  sectionLabels: {
    overview: string;
    context: string;
    contribution: string;
    documents: string;
  };
};

///////////////////////////////
//// INTERNSHIP CASE STUDY ///
///////////////////////////////

// Block internshipCaseStudy: Central source for the internship case study and all related page copy.
export const internshipCaseStudy: InternshipCaseStudy = {
  slug: 'internship',
  title: 'Internship at Imas NV',
  summary:
    'For Imas NV, my employer, I worked on the modernisation of the Fenics ERP application. I helped connect existing Swing/RMI and WildFly functionality to REST-based Quarkus services while supporting local development, debugging and validation.',
  metadataTitle: 'Internship at Imas NV — Bryan Antonis',
  metadataDescription:
    'Internship case study about the Fenics ERP modernisation, RMI-to-REST migration, WildFly-to-Quarkus integration, validation and supporting development tooling.',
  company: 'Imas NV / Van Genechten Packaging Group',
  role: 'Software Development Intern',
  period: '2025 — 2026',
  focus: [
    'RMI to REST',
    'WildFly to Quarkus',
    'Legacy modernisation',
    'Podman',
    'Validation',
  ],
  focusKicker: 'Internship case',
  context: [
    'Fenics is a long-standing Java EE ERP application with a Swing client, WildFly backend and RMI-based communication.',
    'Imas is gradually moving selected functionality towards REST-based Quarkus services and a more cloud-oriented architecture.',
    'The migration had to happen in phases because the existing Swing client still needed to remain operational during the transition.',
  ],
  contribution: [
    'Analysed existing RMI methods, management beans and backend communication flows.',
    'Adapted selected WildFly management beans so Swing client calls could be forwarded to Quarkus REST services.',
    'Applied the migration pattern within Masterdata and RawMaterials based on an existing HR reference module.',
    'Handled technical concerns such as Java compatibility, request structures, JSON serialization and REST error handling.',
    'Created a Podman-based setup to support local Quarkus development, debugging and validation.',
    'Explored temporary UI test automation for the Swing client through a Jemmy proof of concept.',
    'Documented reusable migration steps, technical guidelines and examples for future Fenics migrations.',
  ],
  documents: [
  {
    title: 'Project Plan',
    description:
      'Initial project document defining the internship context, modernization goals, scope, planning, business case and follow-up approach.',
    href: '/protected-documents/Projectplan.pdf',
    format: 'PDF',
    required: true,
    available: true,
    openInNewTab: true,
    passwordProtected: true,
  },
  {
    title: 'Realization Document',
    description:
      'Technical realization document describing the implemented RMI-to-REST migration pattern, transition architecture, validation approach and supporting developer tooling.',
    href: '/protected-documents/Realisatiedocument.pdf',
    format: 'PDF',
    required: true,
    available: true,
    openInNewTab: true,
    passwordProtected: true,
  },
  {
    title: 'Reflection',
    description:
      'Reflection document evaluating the project outcomes, technical challenges, personal growth, collaboration and lessons learned during the internship.',
    href: '/protected-documents/Reflectiedocument.pdf',
    format: 'PDF',
    required: true,
    available: true,
    openInNewTab: true,
    passwordProtected: true,
  },
  {
    title: 'Internship Report',
    description:
      'Chronological internship log with bi-weekly progress updates, documenting daily work, technical findings, decisions and follow-up throughout the internship.',
    href: '/protected-documents/Stageverslag.pdf',
    format: 'PDF',
    required: false,
    available: true,
    openInNewTab: true,
    passwordProtected: true,
  },
  ],
  navigation: {
    backHomeLabel: 'Back to home',
  },
  sectionLabels: {
    overview: 'Summary',
    context: 'Technical Background',
    contribution: 'Built / Changed',
    documents: 'Documents',
  },
};
