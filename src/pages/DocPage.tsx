import { useRef, type ReactNode } from 'react';
import { useTheme } from '@/hooks/useTheme';
import { useSiteMotion } from '@/hooks/useSiteMotion';
import { Providers } from '@/components/layout/Providers';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PageFrame } from '@/components/layout/PageFrame';

export type DocSection = { id: string; title: string; body: ReactNode };
type Props = { eyebrow: string; title: string; lead: ReactNode; updated?: string; sections?: DocSection[]; children?: ReactNode };

// Two-digit section number
const num = (i: number) => String(i + 1).padStart(2, '0');

// Long-form page
function Doc({ eyebrow, title, lead, updated, sections = [], children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const { theme, toggle } = useTheme();
  useSiteMotion(root);
  return (
    <div ref={root}>
      <Header theme={theme} onToggle={toggle} />
      <div className="relative isolate">
        <PageFrame />
        <main className="wrap pt-20 max-md:pt-12">
          <p data-intro="copy" className="hud mb-6 flex items-center gap-2.5">
            <i className="rec-dot" />
            {eyebrow}
          </p>
          <h1 className="accent m-0 text-[clamp(44px,5.4vw,80px)] leading-[1.02] text-balance">
            <span data-intro="mask" className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <span data-intro="line" className="block">
                {title}
              </span>
            </span>
          </h1>
          <p data-intro="copy" className="mt-6 mb-0 max-w-[58ch] text-xl leading-normal text-ink-2 max-md:text-lg">
            {lead}
          </p>
          {updated && (
            <p data-intro="copy" className="hud mt-5 mb-0">
              Last updated {updated}
            </p>
          )}
          {children}

          {sections.length > 0 && (
            <div className="mt-16 grid gap-14 border-t border-rule pt-12 lg:grid-cols-[220px_minmax(0,1fr)]">
              {/* Contents */}
              <nav aria-label="On this page" className="max-lg:hidden">
                <div className="sticky top-28">
                  <p className="hud m-0 mb-4">On this page</p>
                  <ol className="m-0 grid list-none gap-2.5 p-0">
                    {sections.map((s, i) => (
                      <li key={s.id}>
                        <a href={`#${s.id}`} className="text-[14.5px] text-ink-3 no-underline transition-colors hover:text-ink">
                          <span className="mr-2.5 font-mono text-[11px]">{num(i)}</span>
                          {s.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              </nav>

              <article className="doc">
                {sections.map((s, i) => (
                  <section key={s.id} id={s.id} data-reveal>
                    <h2>
                      <span className="hud">{num(i)}</span>
                      {s.title}
                    </h2>
                    {s.body}
                  </section>
                ))}
              </article>
            </div>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
}

// Doc page with shared providers
export function DocPage(props: Props) {
  return (
    <Providers>
      <Doc {...props} />
    </Providers>
  );
}
