export type Job = { org: string; role: string; when: string; text: string };
export type Skill = { k: string; v: string };

export const links = {
  email: 'ojaswitsingh10@gmail.com',
  github: 'https://github.com/ojaswit10',
  linkedin: 'https://www.linkedin.com/in/ojaswit-singh-892b86326',
  leetcode: 'https://leetcode.com/u/qdXftJ2zdV',
  resume: 'https://drive.google.com/file/d/1FkOGZqDHoXimwHN0xI408uyGI4Rous4P/view',
};

export const jobs: Job[] = [
  { org: 'Origennt', role: 'SDE Intern', when: 'Oct 2026 – now',
    text: 'Built the DPR (daily performance report), an HR dashboard in Google Apps Script that pulls attendance from Jibble and task assignments from Notion, then charts each employee’s workload and cost, replacing manual tracking. Now moving the company website from static HTML and CSS to Next.js and TypeScript.' },
  { org: 'GeeksforGeeks KIIT', role: 'Technical Team Member', when: 'Dec 2025 – now',
    text: 'Rebuilt the KIITKatalog interface in React and Tailwind from the design team’s designs. Backend for club projects, and 100+ interviews for web dev recruitment.' },
  { org: 'KIIT, Bhubaneswar', role: 'B.Tech, Computer Science', when: '2024 – 2028',
    text: 'CGPA 8.44.' },
];

export const skills: Skill[] = [
  { k: 'Languages', v: 'C · C++ · Java · JavaScript · TypeScript · Python · SQL' },
  { k: 'Backend', v: 'Node · Express · REST · WebSockets · JWT · OAuth 2.0' },
  { k: 'Frontend', v: 'React · Next.js · Tailwind' },
  { k: 'Data & tools', v: 'PostgreSQL · MySQL · MongoDB · Prisma · Docker · Git' },
];
