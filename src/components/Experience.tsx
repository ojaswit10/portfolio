import Reveal from './Reveal';
import type { Job, Skill } from '@/data/profile';

type Props = { jobs: Job[]; skills: Skill[] };

export default function Experience({ jobs, skills }: Props) {
  return (
    <section id="experience" className="gutter" style={{ paddingTop: 'clamp(72px, 10vw, 128px)', paddingBottom: 'clamp(72px, 10vw, 128px)' }}>
      <Reveal>
        <h2 className="o-display mb-12" style={{ fontSize: 'clamp(40px, 5.4vw, 80px)', lineHeight: 0.9 }}>
          Where I work
        </h2>
      </Reveal>

      {jobs.map((j) => (
        <Reveal key={j.org} className="flex flex-wrap gap-x-10 gap-y-3 py-[26px]" style={{ borderTop: '1px solid var(--rule)' }}>
          <div style={{ flex: '1 1 260px' }}>
            <p className="mb-1" style={{ fontSize: 22, fontWeight: 800, fontStretch: '110%', letterSpacing: '-0.01em' }}>
              {j.org}
            </p>
            <p className="o-mono" style={{ fontSize: 13, color: 'var(--mute)' }}>{j.role}</p>
          </div>
          <p style={{ flex: '999 1 420px', maxWidth: 640, fontSize: 16, lineHeight: 1.6, color: 'var(--body)' }}>{j.text}</p>
          <p className="o-mono" style={{ flex: '0 0 auto', fontSize: 13, color: 'var(--mute)' }}>{j.when}</p>
        </Reveal>
      ))}

      <div className="flex flex-wrap gap-x-10 gap-y-5 pt-[26px]" style={{ borderTop: '1px solid var(--rule)' }}>
        {skills.map((s) => (
          <div key={s.k} style={{ flex: '1 1 220px' }}>
            <p className="o-mono mb-2" style={{ fontSize: 12, color: 'var(--mute)' }}>{s.k}</p>
            <p className="o-mono" style={{ fontSize: 13, lineHeight: 1.7 }}>{s.v}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
