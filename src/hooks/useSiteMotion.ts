import type { RefObject } from 'react';
import { gsap, ScrollTrigger, SplitText, useGSAP } from '@/lib/gsap';

// Shared reveal states
const HIDDEN = { autoAlpha: 0, y: 28, filter: 'blur(8px)' };
const SHOWN = { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out', overwrite: true, clearProps: 'filter,transform' };
const INTRO_KEY = 'glider-intro-seen';

// Page intro, plays once per load
function intro(root: HTMLElement) {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  const add = (sel: string, vars: gsap.TweenVars, at: number) => {
    const els = root.querySelectorAll(sel);
    if (els.length) tl.from(els, vars, at);
  };
  add('[data-intro="nav"] > *', { autoAlpha: 0, y: -8, duration: 0.6, stagger: 0.08 }, 0.1);
  add('[data-intro="line"]', { yPercent: 105, duration: 1.1, ease: 'expo.out', stagger: 0.09 }, 0.15);
  add('[data-intro="copy"]', { ...HIDDEN, y: 14, duration: 1, stagger: 0.1, clearProps: 'filter,transform' }, 0.35);
  add('[data-intro="rail"]', { autoAlpha: 0, x: 12, duration: 0.8 }, 0.9);

  // Returning visitors get it faster
  try {
    if (localStorage.getItem(INTRO_KEY)) tl.timeScale(1.8);
    localStorage.setItem(INTRO_KEY, '1');
  } catch {
    // Storage blocked
  }

  // Any input fast-forwards
  const ff = () => {
    tl.timeScale(4);
    off();
  };
  const evs = ['wheel', 'pointerdown', 'keydown', 'touchstart'] as const;
  const off = () => evs.forEach((e) => window.removeEventListener(e, ff));
  evs.forEach((e) => window.addEventListener(e, ff, { passive: true }));
  return off;
}

// Scroll driven reveals
function reveals() {
  // Single blocks
  gsap.utils.toArray<HTMLElement>('[data-reveal]:not([data-reveal-group] [data-reveal])').forEach((el) => {
    gsap.set(el, HIDDEN);
    ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => gsap.to(el, SHOWN) });
  });

  // Groups stagger by horizontal position
  gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((group) => {
    const items = gsap.utils.toArray<HTMLElement>(group.querySelectorAll(':scope [data-reveal]'));
    const box = group.getBoundingClientRect();
    items.forEach((el) => {
      const delay = box.width > 0 ? ((el.getBoundingClientRect().left - box.left) / box.width) * 0.18 : 0;
      gsap.set(el, HIDDEN);
      ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => gsap.to(el, { ...SHOWN, delay }) });
    });
  });

  // Section bars: rule draws, then the label
  gsap.utils.toArray<HTMLElement>('[data-choreo]').forEach((head) => {
    const rule = head.querySelector('[data-draw-rule]');
    const eyebrow = head.querySelector('[data-draw-eyebrow]');
    gsap.set(rule, { scaleX: 0 });
    gsap.set(eyebrow, HIDDEN);
    ScrollTrigger.create({
      trigger: head,
      start: 'top 88%',
      once: true,
      onEnter: () =>
        gsap
          .timeline()
          .to(rule, { scaleX: 1, duration: 1, ease: 'power2.out' }, 0)
          .to(eyebrow, { ...SHOWN }, 0.15),
    });
  });

  // Headings rise word by word
  gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
    SplitText.create(el, {
      type: 'words',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.words, {
          autoAlpha: 0,
          yPercent: 45,
          filter: 'blur(6px)',
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.05,
          clearProps: 'filter',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        }),
    });
  });

  // Coloured top lines draw across
  gsap.utils.toArray<HTMLElement>('[data-draw-line]').forEach((el) => {
    gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
  });
}

// All page motion
export function useSiteMotion(root: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const off = root.current ? intro(root.current) : undefined;
        reveals();
        document.fonts?.ready.then(() => ScrollTrigger.refresh());
        return () => off?.();
      });
      return () => mm.revert();
    },
    { scope: root },
  );
}
