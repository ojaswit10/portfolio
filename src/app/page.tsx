import Hero from '@/components/Hero';
import Work from '@/components/Work';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import { projects } from '@/data/projects';
import { jobs, links, skills } from '@/data/profile';

export default function Home() {
  return (
    <div className="o-root" style={{ backgroundColor: 'var(--ink)', color: 'var(--bone)' }}>
      <Hero github={links.github} resume={links.resume} />
      <main>
        <Work projects={projects} />
        <Experience jobs={jobs} skills={skills} />
      </main>
      <Contact email={links.email} github={links.github} linkedin={links.linkedin} leetcode={links.leetcode} />
    </div>
  );
}
