import type { Metadata } from 'next';
import Link from 'next/link';
import Container from 'react-bootstrap/Container';

import RequestedPath from '@/components/layout/RequestedPath';
import SitePageShell from '@/components/layout/SitePageShell';
import { profileTerminalContent } from '@/data/aboutTerminal';
import { notFoundContent } from '@/data/site';

/////////////////////////////
//// NOT FOUND METADATA ///
/////////////////////////////

// Block metadata: Gives the 404 page its own title and keeps it out of search results.
export const metadata: Metadata = {
  title: notFoundContent.metadataTitle,
  robots: { index: false },
};

//////////////////////////////
//// NOT FOUND COMPONENT ///
//////////////////////////////

// Component NotFound: Renders the 404 page as terminal output inside the normal site shell.
// With the static export this becomes out/404.html, which .htaccess serves for missing pages.
export default function NotFound() {
  const fallbackPath = 'requested-page';

  return (
    <SitePageShell>
      <section className="section">
        <Container>
          <div className="glass hero-card not-found-card p-4 p-md-5">
            <pre className="not-found-terminal" aria-hidden="true">
              <span className="not-found-prompt">{profileTerminalContent.prompt}</span>{' '}
              {notFoundContent.command} <RequestedPath fallback={fallbackPath} />
              {'\n'}
              <span className="not-found-error">
                bash: {notFoundContent.command}: <RequestedPath fallback={fallbackPath} />:{' '}
                {notFoundContent.message}
              </span>
            </pre>

            <p className="portfolio-eyebrow mb-2">404</p>
            <h1 className="fw-bold mb-3">{notFoundContent.heading}</h1>
            <p className="section-copy mb-4">{notFoundContent.body}</p>

            <div className="d-flex flex-wrap gap-2">
              <Link href="/" className="btn btn-primary">
                {notFoundContent.homeLabel}
              </Link>
              <Link href="/projects/" className="btn btn-outline-light">
                {notFoundContent.projectsLabel}
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </SitePageShell>
  );
}
