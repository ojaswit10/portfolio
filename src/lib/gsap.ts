'use client';

// The one place GSAP plugins are registered. Client components import from here.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export { gsap, ScrollTrigger, useGSAP };

export const REDUCED = '(prefers-reduced-motion: reduce)';
export const MOTION = '(prefers-reduced-motion: no-preference)';
