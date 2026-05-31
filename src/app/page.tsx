import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Link from 'next/link';
import SitePageShell from '@/components/SitePageShell';
import { homeContent } from '@/data/portfolio';
import { pageContent } from '@/data/site';

export default function HomePage() {
  return (
    <SitePageShell>
      <>
        <Hero />
        <About />
        <Experience
          limit={1}
          headerBelow={(
            <Link href="/experience" className="btn btn-amber btn-sm">
              {pageContent.home.experience.allExperienceLabel}
            </Link>
          )}
        />
        <Projects
          featuredOnly
          limit={2}
          heading={homeContent.featuredProjects.heading}
          subheading={homeContent.featuredProjects.subheading}
          headerBelow={(
            <Link href="/projects" className="btn btn-amber btn-sm">
              {pageContent.home.featuredProjects.allProjectsLabel}
            </Link>
          )}
        />
      </>
    </SitePageShell>
  );
}
