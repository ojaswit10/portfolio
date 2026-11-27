import type { Metadata, Viewport } from 'next';
import { Archivo, IBM_Plex_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

// Variable weight + the width axis: display type uses font-stretch: 125%.
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Ojaswit Singh, developer',
  description: 'I build things end to end. From the database down to the bootloader.',
};

export const viewport: Viewport = {
  themeColor: '#101113',
};

// Hides the hero until the GSAP intro takes over, so the letters don't flash in
// place before they rise. Skipped under reduced motion; a CSS failsafe in
// globals.css reveals everything if the script never runs the intro.
const introGate = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-intro')`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGate }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
