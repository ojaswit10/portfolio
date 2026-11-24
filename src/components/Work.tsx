'use client';

import { useCallback, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger, useGSAP, REDUCED, MOTION } from '@/lib/gsap';
import type { Project } from '@/data/projects';

type Props = { projects: Project[] };

const pad = (n: number) => String(n).padStart(2, '0');

function Arrow() {
  return (
    <svg className="w-fn" width="20" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" style={{ opacity: 0.6 }}>
      <path d="M0 6h19M14 1l5 5-5 5" />
    </svg>
  );
}

export default function Work({ projects }: Props) {
  const ref = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const last = projects.length - 1;

  // Batch ScrollTrigger refreshes when images or fonts change heights.
  const refreshQueued = useRef(false);
  const refresh = useCallback(() => {
    if (refreshQueued.current) return;
    refreshQueued.current = true;
    requestAnimationFrame(() => {
      refreshQueued.current = false;
      ScrollTrigger.refresh();
    });
  }, []);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const objs = gsap.utils.toArray<HTMLElement>('.w-obj', root);
      const bar = root.querySelector<HTMLElement>('.w-bar');
      const list = root.querySelector<HTMLElement>('.w-list');
      gsap.set(objs, { xPercent: -50, yPercent: -50 });

      // Every object's place comes from one number, so scrolling back just works.
      const proxy = { pos: 0 };
      const layout = () => {
        const pos = proxy.pos;
        objs.forEach((el, i) => {
          const d = i - pos;
          const ad = Math.abs(d);
          const opacity = Math.max(0, 1 - ad * 1.6);
          gsap.set(el, {
            y: d * 220,
            rotation: d * -12,
            scale: 1 - 0.14 * Math.min(ad, 1.5),
            opacity,
            visibility: opacity < 0.01 ? 'hidden' : 'visible',
          });
        });
        if (bar) gsap.set(bar, { scaleX: (pos + 1) / projects.length });
        const next = Math.max(0, Math.min(last, Math.round(pos)));
        if (next !== activeRef.current) {
          activeRef.current = next;
          setActive(next);
        }
      };
      layout();

      const mm = gsap.matchMedia();
      mm.add(
        { reduce: REDUCED, motion: MOTION },
        (ctx) => {
          const reduce = Boolean(ctx.conditions?.reduce);

          // 3. One number drives everything (kept under reduced motion, scrub instant).
          gsap.to(proxy, {
            pos: last,
            ease: 'none',
            onUpdate: layout,
            scrollTrigger: { trigger: list, start: 'top 84px', end: 'bottom bottom', scrub: reduce ? true : 0.6 },
          });

          if (reduce) return;

          // 4. Calm reveals.
          gsap.utils.toArray<HTMLElement>('.w-art', root).forEach((art) => {
            gsap.from(art.querySelectorAll('.w-rv'), {
              autoAlpha: 0, y: 28, duration: 0.8, ease: 'power3.out', stagger: 0.08,
              scrollTrigger: { trigger: art, start: 'top 72%', once: true },
            });
            gsap.from(art.querySelectorAll('.w-fn'), {
              autoAlpha: 0, x: -12, duration: 0.5, ease: 'power2.out', stagger: 0.06,
              scrollTrigger: { trigger: art.querySelector('.w-flow'), start: 'top 85%', once: true },
            });
          });
        },
        root,
      );

      // 5. Heights settle after fonts and images load.
      document.fonts?.ready.then(refresh);
      window.addEventListener('load', refresh);
      return () => {
        window.removeEventListener('load', refresh);
        mm.revert();
      };
    },
    { scope: ref },
  );

  const pick = (i: number) => {
    const art = ref.current?.querySelectorAll<HTMLElement>('.w-art')[i];
    if (!art) return;
    const offset = barRef.current?.offsetHeight ?? 84;
    const top = window.scrollY + art.getBoundingClientRect().top - offset;
    window.scrollTo({ top, behavior: window.matchMedia(REDUCED).matches ? 'auto' : 'smooth' });
  };

  const p = projects[active];
  const sectionStyle = {
    '--acc': p.accent,
    '--on': p.onAccent,
    backgroundColor: p.bg,
    color: p.fg,
  } as CSSProperties;

  return (
    <section id="work" ref={ref} className="o-work relative" style={sectionStyle}>
      {/* Light layer that stays in view while the section scrolls */}
      <div
        className="o-light w-light"
        aria-hidden="true"
        style={{ position: 'sticky', top: 0, height: '100vh', marginBottom: '-100vh', zIndex: 1, backgroundColor: p.light, opacity: p.lightOpacity }}
      />

      {/* Sticky bar */}
      <div ref={barRef} className="o-work gutter sticky top-0 z-[6] pt-4" style={{ backgroundColor: p.bg }}>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <h2 className="o-mono m-0" style={{ fontSize: 13, fontWeight: 500, opacity: 0.8 }}>
            Selected work · {pad(active + 1)} / {pad(projects.length)}
          </h2>
          <nav aria-label="Projects" className="flex flex-wrap gap-2">
            {projects.map((q, i) => (
              <button key={q.slug} type="button" className="w-tab" aria-current={i === active ? 'true' : 'false'} onClick={() => pick(i)}>
                <span className="o-mono" style={{ fontSize: 11, opacity: 0.75 }}>{pad(i + 1)}</span> {q.name}
              </button>
            ))}
          </nav>
        </div>
        <div aria-hidden="true" className="relative mt-3.5 h-[3px]">
          <span className="absolute left-0 right-0 top-px h-px" style={{ backgroundColor: 'currentColor', opacity: 0.18 }} />
          <span className="w-bar o-acc absolute inset-0" style={{ backgroundColor: 'var(--acc)' }} />
        </div>
      </div>

      <div className="gutter relative z-[2] flex items-start" style={{ gap: 'clamp(32px, 5vw, 80px)' }}>
        {/* Left: articles scroll normally */}
        <div className="w-list min-w-0" style={{ flex: '999 1 560px' }}>
          {projects.map((q) => (
            <article key={q.slug} id={`work-${q.slug}`} className="w-art" aria-labelledby={`work-${q.slug}-title`}>
              {/* Mobile only: the image inline at the top of the article */}
              <Image
                className="w-inl"
                src={q.image.src}
                alt={q.image.alt}
                width={q.image.width}
                height={q.image.height}
                sizes="(max-width: 900px) 78vw, 1px"
                onLoad={refresh}
                style={{ width: 'auto', height: 'auto', maxWidth: '78%', maxHeight: 260, objectFit: 'contain', objectPosition: 'left center' }}
              />
              <p className="o-mono w-rv mb-3" style={{ fontSize: 13, opacity: 0.8 }}>
                {q.year} · {q.kind}
              </p>
              <h3
                id={`work-${q.slug}-title`}
                className="w-rv o-display mb-4"
                style={{ fontSize: 'clamp(40px, 5.4vw, 84px)', lineHeight: 0.9 }}
              >
                {q.name}
              </h3>
              <p className="w-rv mb-8" style={{ maxWidth: 600, fontSize: 19, lineHeight: 1.45 }}>
                {q.line}
              </p>

              <div className="w-rv mb-[30px] flex flex-wrap gap-x-11 gap-y-6">
                <div style={{ flex: '1 1 260px' }}>
                  <p className="o-mono mb-3" style={{ fontSize: 12, opacity: 0.8 }}>What it does</p>
                  {q.does.map((d, i) => (
                    <p key={i} className="mb-2.5 flex gap-3" style={{ fontSize: 15, lineHeight: 1.5 }}>
                      <span className="o-mono" style={{ fontSize: 12, paddingTop: 2, opacity: 0.7 }}>{pad(i + 1)}</span>
                      <span>{d}</span>
                    </p>
                  ))}
                </div>
                <div style={{ flex: '1 1 300px' }}>
                  <p className="o-mono mb-3 flex items-center gap-2.5" style={{ fontSize: 12 }}>
                    <span className="o-acc h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--acc)' }} aria-hidden="true" />
                    <span style={{ opacity: 0.8 }}>The hard part</span>
                  </p>
                  <p style={{ fontSize: 16, lineHeight: 1.6, fontWeight: 500 }}>{q.hard}</p>
                </div>
              </div>

              {/* How it fits together */}
              <div className="w-flow mb-7 flex flex-wrap items-center gap-2" role="list" aria-label="How it fits together">
                {q.flow.map((f, i) => (
                  <span key={i} className="contents">
                    {i > 0 && <Arrow />}
                    <span
                      role="listitem"
                      className={`o-mono o-acc w-fn${i === 2 ? ' w-hl' : ''}`}
                      style={{ padding: '8px 12px', fontSize: 12, lineHeight: 1.35, border: '1px solid rgba(128,128,128,0.45)' }}
                    >
                      {f}
                    </span>
                  </span>
                ))}
              </div>

              <div className="w-rv flex flex-wrap items-center gap-6">
                <p className="o-mono m-0" style={{ flex: '1 1 260px', fontSize: 12.5, lineHeight: 1.7, opacity: 0.85 }}>
                  {q.stack}
                </p>
                {/* Accent button: the repo, or the live site when the code is private */}
                {(q.code || q.live) && (
                  <a
                    href={q.code || q.live}
                    target="_blank"
                    rel="noreferrer"
                    className="o-cta o-acc inline-flex items-center"
                    style={{ minHeight: 46, padding: '0 20px', backgroundColor: 'var(--acc)', color: 'var(--on)', fontSize: 14, fontWeight: 800, borderRadius: 2 }}
                  >
                    {q.code ? 'Code ↗' : 'Live ↗'}
                  </a>
                )}
                {q.code && q.live ? (
                  <a href={q.live} target="_blank" rel="noreferrer" className="o-link" style={{ fontSize: 14, fontWeight: 700 }}>
                    Live ↗
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        {/* Right: sticky column of objects (decorative; the inline copies carry the alt text) */}
        <div className="w-side" style={{ flex: '1 1 340px' }} aria-hidden="true">
          {projects.map((q, i) => (
            <div key={q.slug} className="w-obj">
              <div className="o-float" style={{ animationDelay: `${(i * 0.9).toFixed(1)}s` }}>
                <Image
                  src={q.image.src}
                  alt=""
                  width={q.image.width}
                  height={q.image.height}
                  loading="eager"
                  sizes="(max-width: 900px) 1px, 560px"
                  style={{
                    display: 'block',
                    maxWidth: 'none',
                    ...(q.image.fit === 'height' ? { height: q.image.size, width: 'auto' } : { width: q.image.size, height: 'auto' }),
                    filter: `drop-shadow(40px 26px 26px rgba(0,0,0,${q.image.shadow}))`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
