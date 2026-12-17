import SitePageShell from '@/components/layout/SitePageShell';
import Hero from '@/components/sections/Hero';
import Profile from '@/components/sections/Profile';
import Projects from '@/components/sections/Projects';
import { homeContent } from '@/data/portfolio';
import { projectsBrowserContent } from '@/data/site';

//////////////////////////////////
//// HOME SCROLL RESET SCRIPT ///
//////////////////////////////////

// Block homeReloadScrollReset: Resets the hash and scroll position when the homepage is hard reloaded.
const homeReloadScrollReset = `
  (function() {
    try {
      var entry = performance.getEntriesByType('navigation')[0];
      var isReload = entry && entry.type === 'reload';

      if (!isReload) {
        return;
      }

      if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
      }

      if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }

      var resetScroll = function() {
        window.scrollTo(0, 0);
      };

      resetScroll();
      requestAnimationFrame(resetScroll);
      setTimeout(resetScroll, 0);
      setTimeout(resetScroll, 80);

      window.addEventListener('load', function() {
        resetScroll();

        if ('scrollRestoration' in history) {
          history.scrollRestoration = 'auto';
        }
      }, { once: true });
    } catch (error) {}
  })();
`;

////////////////////////
//// HOME PAGE COMPONENT ///
////////////////////////

// Component HomePage: Combines the hero, terminal-gated profile, featured projects, and reload scroll fix.
export default function HomePage() {
  return (
    <SitePageShell>
      <>
        <script dangerouslySetInnerHTML={{ __html: homeReloadScrollReset }} />
        <Hero />
        <Profile />
        <Projects
          heading={projectsBrowserContent.featuredHeading}
          slugs={homeContent.featuredProjectSlugs}
        />
      </>
    </SitePageShell>
  );
}
