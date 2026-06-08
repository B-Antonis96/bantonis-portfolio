import SitePageShell from '@/components/layout/SitePageShell';
import Projects from '@/components/sections/Projects';
import { pageContent } from '@/data/site';

////////////////////////////
//// PROJECTS PAGE METADATA ///
////////////////////////////

// Block metadata: Reads title and description from the central page content.
export const metadata = {
  title: pageContent.projects.metadataTitle,
  description: pageContent.projects.metadataDescription,
};

/////////////////////////////
//// PROJECTS PAGE COMPONENT ///
/////////////////////////////

// Component ProjectsPage: Renders the full project browser inside the shared site shell.
export default function ProjectsPage() {
  return (
    <SitePageShell>
      <Projects
        pageIntro
        heading={pageContent.projects.heading}
        backHref="/"
        backLabel={pageContent.projects.backHomeLabel}
      />
    </SitePageShell>
  );
}
