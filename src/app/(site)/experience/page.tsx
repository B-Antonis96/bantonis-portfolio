import Link from 'next/link';

import Experience from '@/components/pages/Experience';
import SitePageShell from '@/components/SitePageShell';
import { pageContent } from '@/data/site';

export const metadata = {
  title: pageContent.experience.metadataTitle,
  description: pageContent.experience.metadataDescription,
};

export default function ExperiencePage() {
  return (
    <SitePageShell>
      <Experience
        pageIntro
        heading={pageContent.experience.heading}
        subheading={pageContent.experience.subheading}
        headerBelow={(
          <Link href="/" className="btn btn-amber btn-sm">
            {pageContent.experience.backHomeLabel}
          </Link>
        )}
      />
    </SitePageShell>
  );
}
