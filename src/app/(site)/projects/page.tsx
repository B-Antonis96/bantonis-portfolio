import Link from 'next/link';
import Projects from '@/components/pages/Projects';
import SitePageShell from '@/components/SitePageShell';
import { pageContent } from '@/data/site';

export const metadata = {
  title: pageContent.projects.metadataTitle,
  description: pageContent.projects.metadataDescription,
};

export default function ProjectsPage() {
  return (
    <SitePageShell>
      <>
        <Projects
          pageIntro
          heading={pageContent.projects.heading}
          subheading={pageContent.projects.subheading}
          headerBelow={
            <Link href="/" className="btn btn-amber btn-sm">
              {pageContent.projects.backHomeLabel}
            </Link>
          }
        />
      </>
    </SitePageShell>
  );
}
