import type { ReactNode } from 'react';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { ReactLenis, useLenis } from 'lenis/react';
import { ScrollTrigger } from '@/lib/gsap';
import { OSProvider } from '@/hooks/useOS';
import { ReleaseProvider } from '@/hooks/useRelease';

// Keep ScrollTrigger in step with Lenis
function LenisSync() {
  useLenis(ScrollTrigger.update);
  return null;
}

// Shared page providers
export function Providers({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <OSProvider>
      <MotionConfig reducedMotion="user">
        <ReactLenis root options={{ lerp: 0.1, anchors: true, smoothWheel: !reduce }}>
          <LenisSync />
          <ReleaseProvider>{children}</ReleaseProvider>
        </ReactLenis>
      </MotionConfig>
    </OSProvider>
  );
}
