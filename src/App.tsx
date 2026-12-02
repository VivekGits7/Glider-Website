import { useLayoutEffect, useRef } from 'react';
import { useTheme } from '@/hooks/useTheme';
import { useSiteMotion } from '@/hooks/useSiteMotion';
import { Providers } from '@/components/layout/Providers';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ScrollRail } from '@/components/layout/ScrollRail';
import { ChapterRelay } from '@/components/layout/ChapterRelay';
import { PageBand, PageFrame } from '@/components/layout/PageFrame';
import { Hero } from '@/components/hero/Hero';
import { Marquee } from '@/components/hero/Marquee';
import { HowItWorks } from '@/components/scenes/HowItWorks';
import { Privacy } from '@/components/privacy/Privacy';
import { AppTour } from '@/components/tour/AppTour';
import { Download } from '@/components/download/Download';

// The page
function Page() {
  const root = useRef<HTMLDivElement>(null);
  const { theme, toggle } = useTheme();
  useSiteMotion(root);
  useLayoutEffect(() => {
    const { hash } = window.location;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;

    // Font loading can shift the sections above the initial anchor.
    let mounted = true;
    void document.fonts.ready.then(() => {
      if (mounted && window.location.hash === hash) target.scrollIntoView();
    });
    return () => { mounted = false; };
  }, []);
  return (
    <div ref={root}>
      <ChapterRelay>
        <Header theme={theme} onToggle={toggle} />
        <main className="relative isolate">
          <PageFrame />
          <Hero />
          <Marquee />
          <HowItWorks />
          <PageBand />
          <Privacy />
          <PageBand />
          <AppTour theme={theme} />
          <PageBand />
          <Download />
        </main>
        <Footer />
        <ScrollRail />
      </ChapterRelay>
    </div>
  );
}

// App shell
export default function App() {
  return (
    <Providers>
      <Page />
    </Providers>
  );
}
