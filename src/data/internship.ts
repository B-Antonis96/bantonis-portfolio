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
    'For Imas NV, my employer, I worked on the modernisation of the Fenics ERP application. I helped connect existing WildFly/RMI functionality to REST-based Quarkus services while keeping the current Swing client operational during the transition.',
  metadataTitle: 'Internship at Imas NV — Bryan Antonis',
  metadataDescription:
    'Internship case study about the Fenics ERP modernisation, RMI-to-REST migration, WildFly-to-Quarkus integration, validation and supporting documentation.',
  company: 'Imas NV / Van Genechten Packaging Group',
  role: 'Software Development Intern',
  period: '2025 — 2026',
  focus: [
    'RMI to REST',
    'WildFly to Quarkus',
    'Legacy modernisation',
    'Validation',
  ],
  focusKicker: 'Internship case',
  context: [
    'Fenics is a long-standing Java EE ERP application with a Swing client, WildFly backend and RMI-based communication.',
    'Imas is moving selected functionality towards REST-based Quarkus services and a more cloud-oriented architecture.',
    'The migration had to happen in phases because the existing Swing client still needed to keep working.',
  ],
  contribution: [
    'Analysed existing RMI methods, management beans and backend flows.',
    'Changed selected WildFly management beans so calls could be forwarded to Quarkus REST services.',
    'Applied the migration pattern within Masterdata and RawMaterials based on an existing HR reference module.',
    'Documented reusable migration steps, technical issues and guidelines for future developers.',
  ],
  documents: [
    {
      title: 'Project Plan',
      description:
        'Planning document describing the internship context, objectives, scope and project follow-up.',
      href: '/protected-documents/Projectplan.pdf',
      format: 'PDF',
      required: true,
      available: true,
      openInNewTab: true,
      passwordProtected: true,
    },
    {
      title: 'Realization / Thesis',
      description:
        'Realization document describing the migration pattern, implementation, validation and results.',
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
        'Reflection document describing the technical outcomes, personal growth and lessons learned.',
      href: '/protected-documents/Reflectiedocument.pdf',
      format: 'PDF',
      required: true,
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
