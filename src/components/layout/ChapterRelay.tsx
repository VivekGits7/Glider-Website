import { Fragment, useRef, type CSSProperties, type ReactNode } from 'react';
import { useLenis } from 'lenis/react';
import { gsap, useGSAP } from '@/lib/gsap';
import { SECTIONS } from '@/lib/site';
import { cn } from '@/utils/cn';
import './relay.css';

type Pt = { x: number; y: number };
type Pose = { x: number; y: number; a: number; s: number };
type Geo = { w: number; cx: number[]; cy: number };

// Letters render at the big size; every other size is a scale of it
const BASE = 30;
const SMALL = 12;
const DOCK = 20;
const LH_SMALL = 15;
const LH_BIG = 37;
const STACK_TOP = 66;
// Page map on hover: names line up beside the scroll timeline, at their place on the page
const MAP = 15;
const MAP_GAP = 22;
const LIST_BOTTOM = 28;
const N = SECTIONS.length;
const EASE = gsap.parseEase('sine.inOut');
// Spring stiffness: settles a sudden jump in about a third of a second
const SPRING = 16;
const clamp01 = gsap.utils.clamp(0, 1);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Content edge from the window's right side, same as .wrap at wide sizes
const EDGE = 'max(72px, calc((100vw - 1384px) / 2 + 72px))';
const edgeOf = (vw: number) => Math.max(72, (vw - 1384) / 2 + 72);

// Reading direction for a letter orientation
const dirOf = (turn: number) => ({ x: Math.cos((turn * Math.PI) / 180), y: Math.sin((turn * Math.PI) / 180) });
const dot = (p: Pt, d: Pt) => p.x * d.x + p.y * d.y;

// Line A, a smooth bend, then line B, walked by arc length. Each letter turns the short way from A's angle
// to B's as it rounds the bend, so text never leans past upright whatever shape the bend takes
function railPath(aEnd: Pt, aDir: Pt, aTurn: number, bStart: Pt, bDir: Pt, bTurn: number) {
  const gap = { x: bStart.x - aEnd.x, y: bStart.y - aEnd.y };
  const dist = Math.hypot(gap.x, gap.y);
  // Short handles so the bend doesn't overshoot past the far line
  const reach = (d: Pt) => {
    const along = dot(gap, d);
    return Math.max(30, along > 0 ? Math.min(dist * 0.45, along * 0.7) : dist * 0.25);
  };
  const k1 = reach(aDir);
  const k2 = reach(bDir);
  const c1 = { x: aEnd.x + aDir.x * k1, y: aEnd.y + aDir.y * k1 };
  const c2 = { x: bStart.x - bDir.x * k2, y: bStart.y - bDir.y * k2 };
  const bez = (t: number) => {
    const u = 1 - t;
    return { x: u * u * u * aEnd.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * bStart.x, y: u * u * u * aEnd.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * bStart.y };
  };
  // Sampled bend by distance
  const lut: { d: number; p: Pt }[] = [{ d: 0, p: aEnd }];
  for (let i = 1; i <= 40; i++) {
    const p = bez(i / 40);
    const q = lut[i - 1];
    lut.push({ d: q.d + Math.hypot(p.x - q.p.x, p.y - q.p.y), p });
  }
  const bend = lut[lut.length - 1].d;
  return {
    bend,
    at(g: number) {
      if (g <= 0) return { x: aEnd.x + aDir.x * g, y: aEnd.y + aDir.y * g, a: aTurn };
      if (g >= bend) return { x: bStart.x + bDir.x * (g - bend), y: bStart.y + bDir.y * (g - bend), a: bTurn };
      let i = 1;
      while (lut[i].d < g) i++;
      const s0 = lut[i - 1];
      const s1 = lut[i];
      const t = (g - s0.d) / (s1.d - s0.d || 1);
      return { x: s0.p.x + (s1.p.x - s0.p.x) * t, y: s0.p.y + (s1.p.y - s0.p.y) * t, a: lerp(aTurn, bTurn, EASE(g / bend)) };
    },
  };
}

// The word slides as one string from line A into line B; f runs 0 to 1, and backwards when scrolling up
function slide(A: Pose[], B: Pose[], f: number): Pose[] {
  const aDir = dirOf(A[0].a);
  const bDir = dirOf(B[0].a);
  const last = A[A.length - 1];
  const first = B[0];
  const aEnd = { x: last.x + aDir.x * last.s * 0.45, y: last.y + aDir.y * last.s * 0.45 };
  const bStart = { x: first.x - bDir.x * first.s * 0.45, y: first.y - bDir.y * first.s * 0.45 };
  const path = railPath(aEnd, aDir, A[0].a, bStart, bDir, B[0].a);
  return A.map((p, j) => {
    const g0 = -dot({ x: aEnd.x - p.x, y: aEnd.y - p.y }, aDir);
    const g1 = path.bend + dot({ x: B[j].x - bStart.x, y: B[j].y - bStart.y }, bDir);
    const q = path.at(lerp(g0, g1, f));
    return { x: q.x, y: q.y, a: q.a, s: lerp(p.s, B[j].s, f) };
  });
}

// Every frame, place every letter from scroll alone: no timers, so any scroll speed stays smooth and reverses exactly
function startRelay(layer: HTMLElement, caret: HTMLElement, topBand: HTMLElement, bottomBand: HTMLElement, reduce: boolean) {
  const words = [...layer.querySelectorAll<HTMLElement>('[data-word]')];
  const letters = words.map((w) => [...w.querySelectorAll<HTMLElement>('[data-letter]')]);
  let geo: Geo[] = [];
  const measure = () => {
    geo = words.map((w, i) => ({ w: w.offsetWidth, cx: letters[i].map((el) => el.offsetLeft + el.offsetWidth / 2), cy: letters[i][0].offsetTop + letters[i][0].offsetHeight / 2 }));
    last = '';
  };

  // Each chapter's place as one number: 0 in the list, 1 docked, 2 at the top; a spring follows the scroll
  const shown = SECTIONS.map(() => -1);
  const speed = SECTIONS.map(() => 0);
  // A name left mid-move when the scroll stops finishes the move in the direction you were going
  const hold: (number | null)[] = SECTIONS.map(() => null);
  const holdDir = SECTIONS.map(() => 0);
  let lastY = window.scrollY;
  let lastMove = 0;
  let dir = 1;

  // Hovering the right side (below the header) opens the map; it stays open while the pointer is on a name
  let mapTarget = 0;
  let mapShown = 0;
  let mapSpeed = 0;
  const onMove = (e: PointerEvent) => {
    const vw = document.documentElement.clientWidth;
    const onName = !!(e.target as Element | null)?.closest?.('[data-word]');
    mapTarget = (e.clientY > 56 && e.clientX >= vw - edgeOf(vw) + 6) || (mapShown > 0.5 && onName) ? 1 : 0;
  };
  const onLeave = () => (mapTarget = 0);
  window.addEventListener('pointermove', onMove, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);
  let last = '';
  measure();
  document.fonts?.ready.then(measure);
  window.addEventListener('resize', measure);

  const tick = (_time: number, dt: number) => {
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const right = vw - edgeOf(vw);
    const listTop = vh - LIST_BOTTOM - N * LH_SMALL;
    const slots = SECTIONS.map(({ id }) => document.querySelector(`#${id} [data-dock]`)?.getBoundingClientRect());

    // Targets from where each dock slot sits on screen; a critically damped spring eases in and out of any jump
    const step = Math.min(dt, 34) / 1000;
    let moving = false;
    const y = window.scrollY;
    const now = performance.now();
    if (y !== lastY) {
      dir = Math.sign(y - lastY);
      lastY = y;
      lastMove = now;
    }
    const idle = now - lastMove > 140;
    SECTIONS.forEach((_, i) => {
      const r = slots[i];
      const len = (geo[i].w * DOCK) / BASE;
      let u = 0;
      if (r) {
        // Slide into the dock once the whole label clears the list, then rise while the label is still low,
        // so the climb to the top is steep and turns into the title in one clean curve
        const in0 = listTop - 16;
        const in1 = in0 - 0.17 * vh;
        const up0 = in1 - len - 8;
        const up1 = Math.max(72, up0 - 0.24 * vh);
        u = clamp01((in0 - (r.top + len)) / (in0 - in1)) + clamp01((up0 - r.top) / (up0 - up1));
      }

      // Finish a half-done move once scrolling pauses; let go when the scroll passes it or turns back
      const h = hold[i];
      const passed = holdDir[i] > 0 ? u >= (h ?? 0) : u <= (h ?? 0);
      if (h !== null && (passed || (!idle && dir !== holdDir[i]))) hold[i] = null;
      if (idle && hold[i] === null && !reduce && Math.abs(u - Math.round(u)) > 0.001) {
        holdDir[i] = dir;
        hold[i] = dir > 0 ? Math.ceil(u) : Math.floor(u);
      }
      u = hold[i] ?? u;
      if (reduce || shown[i] < 0) {
        shown[i] = reduce ? Math.round(u) : u;
        return;
      }
      speed[i] += (SPRING * SPRING * (u - shown[i]) - 2 * SPRING * speed[i]) * step;
      shown[i] += speed[i] * step;
      if (Math.abs(u - shown[i]) < 0.0005 && Math.abs(speed[i]) < 0.002) {
        shown[i] = u;
        speed[i] = 0;
      } else moving = true;
    });

    // Map opens and closes on the same spring
    if (reduce) mapShown = mapTarget;
    else {
      mapSpeed += (SPRING * SPRING * (mapTarget - mapShown) - 2 * SPRING * mapSpeed) * step;
      mapShown += mapSpeed * step;
      if (Math.abs(mapTarget - mapShown) < 0.0005 && Math.abs(mapSpeed) < 0.002) {
        mapShown = mapTarget;
        mapSpeed = 0;
      } else moving = true;
    }
    // The scroll ruler's on-screen box shows only while the map is open
    document.documentElement.toggleAttribute('data-relay-map', mapShown > 0.3);

    // Skip writing when nothing changed
    const key = `${vw},${vh},${mapShown},${shown.join(',')},${slots.map((r) => (r ? Math.round(r.top) : 0)).join(',')}`;
    if (key === last && !moving) return;
    last = key;

    // Top stack: arrived names stack down from the top, the newest one big
    const arrived = shown.map((u) => EASE(clamp01(u - 1)));
    const big = arrived.map((a, i) => a * (1 - (arrived[i + 1] ?? 0)));
    const topY: number[] = [];
    let cursor = STACK_TOP;
    arrived.forEach((a, i) => {
      const lh = lerp(LH_SMALL, LH_BIG, big[i]);
      topY[i] = cursor + 4 * big[i] + (lh - 4 * big[i]) / 2;
      cursor += lh * a;
    });

    // Map rows: each section's place on the page, scaled to the timeline, kept apart and on screen
    const m = EASE(clamp01(mapShown));
    const docH = document.documentElement.scrollHeight;
    // Same span as the scroll ruler, so each name sits at its percent mark
    const mapTop = 72;
    const mapBottom = vh - 48;
    const mapRight = vw >= 1440 ? vw - 80 : right;
    const rows = SECTIONS.map(({ id }) => {
      const el = document.getElementById(id);
      return mapTop + ((el ? el.getBoundingClientRect().top + y : 0) / docH) * (mapBottom - mapTop);
    });
    rows.forEach((r, i) => i && (rows[i] = Math.max(r, rows[i - 1] + MAP_GAP)));
    const over = Math.max(0, rows[N - 1] - mapBottom);
    for (let i = N - 1; i >= 0 && over; i--) rows[i] = Math.max(mapTop + i * MAP_GAP, rows[i] - over);

    words.forEach((word, i) => {
      const g = geo[i];
      const r = slots[i];
      const u = shown[i];
      const at = (size: number, y: number): Pose[] => g.cx.map((cx) => ({ x: right - ((g.w - cx) * size) / BASE, y, a: 0, s: size }));
      const list = at(SMALL, listTop + i * LH_SMALL + LH_SMALL / 2);
      const top = at(lerp(SMALL, BASE, big[i]), topY[i]);
      // Docked label follows its section, but never leaves the screen while a name passes through it
      const len = (g.w * DOCK) / BASE;
      const dockTop = r ? gsap.utils.clamp(72, vh - 60 - len, r.top) : 0;
      const dock: Pose[] = r ? g.cx.map((cx) => ({ x: r.right - DOCK / 2, y: dockTop + len - (cx * DOCK) / BASE, a: -90, s: DOCK })) : list;

      const pose = u <= 0 ? list : u < 1 ? slide(list, dock, EASE(u)) : u === 1 ? dock : u < 2 ? slide(dock, top, EASE(u - 1)) : top;
      const map = g.cx.map((cx) => ({ x: mapRight - ((g.w - cx) * MAP) / BASE, y: rows[i], a: 0, s: MAP }));
      letters[i].forEach((el, j) => {
        const q = pose[j];
        const t = map[j];
        const p = m ? { x: lerp(q.x, t.x, m), y: lerp(q.y, t.y, m), a: lerp(q.a, t.a, m), s: lerp(q.s, t.s, m) } : q;
        el.style.transform = `translate(${(p.x - g.cx[j]).toFixed(2)}px, ${(p.y - g.cy).toFixed(2)}px) rotate(${p.a.toFixed(2)}deg) scale(${(p.s / BASE).toFixed(4)})`;
      });
      const bright = Math.max(big[i], m * 0.85);
      word.style.color = bright > 0.002 ? `color-mix(in srgb, var(--ink) ${(bright * 100).toFixed(1)}%, var(--ink3))` : '';
    });

    // Caret after the current big name
    const lead = big.indexOf(Math.max(...big));
    const b = big[lead];
    const h = lerp(SMALL, BASE, b) * 1.02;
    caret.style.opacity = b > 0.02 ? (b * (1 - m)).toFixed(3) : '0';
    caret.style.height = `${h.toFixed(1)}px`;
    caret.style.transform = `translate(${right + 6}px, ${(topY[lead] - h / 2).toFixed(2)}px)`;

    // Fades: under the top stack once a name is up, under the list while names wait there
    topBand.style.opacity = Math.max(...arrived).toFixed(3);
    bottomBand.style.opacity = clamp01(1 - shown[N - 1]).toFixed(3);
    layer.style.opacity = '1';
  };

  gsap.ticker.add(tick);
  return () => {
    gsap.ticker.remove(tick);
    window.removeEventListener('resize', measure);
    window.removeEventListener('pointermove', onMove);
    document.documentElement.removeEventListener('pointerleave', onLeave);
    document.documentElement.removeAttribute('data-relay-map');
    layer.style.opacity = '0';
  };
}

// Chapter name as single letters in normal flow, so their resting offsets can be measured
function Word({ n }: { n: number }) {
  let k = 0;
  return SECTIONS[n].label.split(' ').map((word, w) => (
    <Fragment key={w}>
      {w > 0 && ' '}
      <span className="whitespace-nowrap">
        {[...word].map((c) => (
          <span key={k++} data-letter="" className="inline-block">
            {c}
          </span>
        ))}
      </span>
    </Fragment>
  ));
}

// Slot where a section's name docks as a vertical label; the relay reads its spot every frame
export function Dock({ className }: { className?: string }) {
  return <span data-dock aria-hidden="true" className={cn('absolute hidden xl:block', className)} />;
}

// Section names glide between the "coming up" list, their section's side label and the top stack
export function ChapterRelay({ children }: { children: ReactNode }) {
  const layer = useRef<HTMLDivElement>(null);
  const caret = useRef<HTMLSpanElement>(null);
  const topBand = useRef<HTMLElement>(null);
  const bottomBand = useRef<HTMLElement>(null);
  const lenis = useLenis();

  // Any name scrolls to its section, just under the header
  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -48 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 48, behavior: 'smooth' });
  };

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add({ wide: '(min-width: 1280px)', reduce: '(prefers-reduced-motion: reduce)' }, (ctx) => {
      if (!ctx.conditions?.wide) return;
      return startRelay(layer.current!, caret.current!, topBand.current!, bottomBand.current!, !!ctx.conditions.reduce);
    });
    return () => mm.revert();
  });

  return (
    <>
      {children}
      <div aria-hidden="true" className="pointer-events-none max-xl:hidden">
        {/* Content dissolves under the stacks */}
        <i ref={topBand} className="fixed inset-x-0 top-12 z-[15] h-32 bg-linear-to-b from-bg from-10% to-transparent opacity-0" />
        <i ref={bottomBand} className="fixed right-0 bottom-0 z-[15] h-36 w-[calc(var(--relay-edge)+240px)] bg-linear-to-t from-bg from-30% to-transparent mask-l-from-50% opacity-0" style={{ '--relay-edge': EDGE } as CSSProperties} />

        {/* Every name lives here and is placed by the scroll each frame */}
        <div ref={layer} className="fixed top-0 left-0 z-20 opacity-0">
          {SECTIONS.map((s, i) => (
            <span key={s.id} data-word="" className="relay-word absolute top-0 left-0" onClick={() => go(s.id)}>
              <Word n={i} />
            </span>
          ))}
          <span ref={caret} className="absolute top-0 left-0 flex w-0.5 opacity-0">
            <i className="caret !m-0 !h-full" />
          </span>
        </div>
      </div>
    </>
  );
}
