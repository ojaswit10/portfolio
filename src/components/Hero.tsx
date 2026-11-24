'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { gsap, useGSAP, MOTION } from '@/lib/gsap';

type Props = { github: string; resume: string };

const NAME = 'OJASWIT'.split('');

export default function Hero({ github, resume }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Reduced motion: no intro, no scroll-out — the hero just sits there.
      mm.add(
        MOTION,
        () => {
          // 1. Intro — the one loud motion.
          gsap.set('.intro-hide', { visibility: 'visible' });
          gsap
            .timeline({ defaults: { ease: 'expo.out' } })
            .from('.o-ch', { yPercent: 115, duration: 1.1, stagger: 0.06 })
            .from('.o-pop', { y: -180, scale: 0.86, autoAlpha: 0, duration: 1.4, ease: 'back.out(1.6)' }, 0.2)
            .from('.o-fade', { autoAlpha: 0, y: 16, duration: 0.8, stagger: 0.1 }, 0.6);

          // 2. Scroll-out (wrappers only, so it never fights the intro).
          const st = { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true };
          gsap.to('.o-title', { yPercent: -35, ease: 'none', scrollTrigger: st });
          gsap.to('.o-disk', { y: -160, rotation: 8, ease: 'none', scrollTrigger: { ...st } });
        },
        ref.current ?? undefined,
      );
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <header
      ref={ref}
      className="relative flex flex-col overflow-hidden"
      style={{ minHeight: 'clamp(680px, 100vh, 920px)' }}
    >
      <div className="o-light absolute inset-0" aria-hidden="true" style={{ backgroundColor: 'var(--signal)', opacity: 0.42 }} />

      <nav aria-label="Main" className="gutter relative z-[5] flex items-center justify-between gap-6 py-7">
        <a href="#" style={{ fontSize: 18, fontWeight: 900, fontStretch: '125%', letterSpacing: '-0.01em' }}>
          Ojaswit Singh
        </a>
        <div className="o-nav flex gap-10" style={{ fontSize: 14, fontWeight: 500 }}>
          <a href="#work" className="o-link">Work</a>
          <a href="#experience" className="o-link">Experience</a>
          <a href="#contact" className="o-link">Contact</a>
        </div>
        {/* TODO: résumé PDF URL (links.resume in src/data/profile.ts) */}
        <a href={resume || '#'} className="o-link o-mono" style={{ fontSize: 13 }}>
          Résumé ↗
        </a>
      </nav>

      <div className="gutter relative flex flex-auto flex-col justify-center pb-12">
        <p className="o-mono o-fade intro-hide mb-[18px] flex flex-wrap items-center gap-2.5" style={{ fontSize: 13, color: 'var(--mute)' }}>
          <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--signal)' }} />
          <span>Open to summer internships · B.Tech CSE, KIIT · SDE at Origennt</span>
        </p>

        <h1
          aria-label="Ojaswit"
          className="o-title intro-hide relative z-[1] m-0 overflow-hidden whitespace-nowrap"
          style={{
            fontSize: 'clamp(64px, 13.4vw, 196px)',
            lineHeight: 0.84,
            fontWeight: 900,
            fontStretch: '125%',
            letterSpacing: '-0.045em',
            padding: '0.04em 0.12em 0.12em 0',
            textShadow: '0.07em 0.03em 0.12em rgba(0,0,0,0.6)',
          }}
        >
          {NAME.map((c, i) => (
            <span key={i} className="o-ch" aria-hidden="true">
              {c}
            </span>
          ))}
        </h1>

        <div className="relative z-[3] mt-7 flex flex-wrap items-end justify-between gap-8">
          <div className="o-fade intro-hide" style={{ maxWidth: 460 }}>
            <p className="mb-[26px]" style={{ fontSize: 'clamp(19px, 1.6vw, 23px)', lineHeight: 1.4, fontWeight: 500 }}>
              I build things end to end. From the database down to the bootloader.
            </p>
            <div className="flex flex-wrap items-center gap-[26px]">
              <a
                href="#work"
                className="o-cta inline-flex items-center gap-3"
                style={{ minHeight: 52, padding: '0 26px', backgroundColor: 'var(--signal)', color: 'var(--ink)', fontSize: 15, fontWeight: 800, borderRadius: 2 }}
              >
                See the work
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" aria-hidden="true">
                  <path d="M12 4v15M6 13l6 6 6-6" />
                </svg>
              </a>
              <a href={github} className="o-link" style={{ fontSize: 15, fontWeight: 600 }} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </div>
          </div>
          <p className="o-mono o-fade intro-hide m-0 text-right" style={{ fontSize: 12, color: 'var(--mute)' }}>
            fig. 01 · what&apos;s underneath
          </p>
        </div>
      </div>

      {/* scroll-out wrapper → intro wrapper → CSS float → image */}
      <div className="o-disk absolute z-[2]">
        <div className="o-pop intro-hide">
          <div className="o-float">
            <Image
              src="/images/hero-board.webp"
              alt="A vintage computer circuit board, floating"
              width={942}
              height={831}
              priority
              sizes="(max-width: 900px) 58vw, (max-width: 1455px) 33vw, 480px"
              style={{ display: 'block', width: '100%', height: 'auto', filter: 'drop-shadow(44px 28px 30px rgba(0,0,0,0.6))' }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
