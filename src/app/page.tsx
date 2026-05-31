import Hero from '@/components/pages/Hero';
import About from '@/components/pages/About';
import SitePageShell from '@/components/SitePageShell';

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

export default function HomePage() {
  return (
    <SitePageShell>
      <>
        <script dangerouslySetInnerHTML={{ __html: homeReloadScrollReset }} />
        <Hero />
        <About />
      </>
    </SitePageShell>
  );
}
