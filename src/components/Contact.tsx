import Reveal from './Reveal';

type Props = { email: string; github: string; linkedin: string; leetcode: string };

export default function Contact({ email, github, linkedin, leetcode }: Props) {
  return (
    <footer
      id="contact"
      className="gutter relative pb-9"
      style={{ paddingTop: 'clamp(80px, 12vw, 160px)', borderTop: '1px solid var(--rule)' }}
    >
      <p className="o-mono mb-[22px]" style={{ fontSize: 13, color: 'var(--mute)' }}>Contact</p>
      <Reveal>
        <h2 className="o-display mb-[30px]" style={{ fontSize: 'clamp(48px, 8vw, 128px)', lineHeight: 0.88, letterSpacing: '-0.045em' }}>
          Let&apos;s build
          <br />
          something.
        </h2>
      </Reveal>
      <a
        href={`mailto:${email}`}
        className="o-link inline-block"
        style={{ fontSize: 'clamp(20px, 2.4vw, 32px)', fontWeight: 700, color: 'var(--signal)', overflowWrap: 'anywhere' }}
      >
        {email}
      </a>

      <div className="o-mono flex flex-wrap justify-between gap-5" style={{ marginTop: 'clamp(64px, 9vw, 120px)', fontSize: 13, color: 'var(--mute)' }}>
        <div className="flex flex-wrap gap-7">
          <a href={github} className="o-link" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={linkedin} className="o-link" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={leetcode} className="o-link" target="_blank" rel="noreferrer">LeetCode ↗</a>
        </div>
        <span>© 2026 Ojaswit Singh · Bhubaneswar</span>
      </div>
    </footer>
  );
}
