'use client';

import { useRef, type CSSProperties, type ReactNode } from 'react';
import { gsap, useGSAP, MOTION } from '@/lib/gsap';

type Props = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** ScrollTrigger start, default 'top 85%' */
  start?: string;
};

/** Generic calm rise-in on scroll, once. Does nothing under reduced motion. */
export default function Reveal({ children, className, style, start = 'top 85%' }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        gsap.from(ref.current, {
          autoAlpha: 0, y: 24, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: ref.current, start, once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
