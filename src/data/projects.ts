export type Project = {
  slug: string; name: string; year: string; kind: string;
  bg: string; fg: string; accent: string; onAccent: string; light: string; lightOpacity: number;
  image: { src: string; alt: string; width: number; height: number; fit: 'height' | 'width'; size: string; shadow: number };
  // code is optional: a private repo shows no Code button (Formify).
  line: string; does: string[]; hard: string; stack: string; flow: string[]; code?: string; live?: string;
};

// Order matters: the scroll position 0 → 3 maps onto this array (Haven last).
export const projects: Project[] = [
  {
    slug: 'bootloader', name: 'x86 Bootloader', year: '2025', kind: 'Systems project',
    bg: '#0B1BA0', fg: '#EDEFFF', accent: '#55FFFF', onAccent: '#0B1BA0', light: '#55FFFF', lightOpacity: 0.3,
    image: { src: '/images/floppy.webp', alt: 'A red 3.5-inch floppy disk', width: 903, height: 918, fit: 'height', size: 'min(46vh, 460px)', shadow: 0.5 },
    line: 'A two-stage bootloader in NASM that runs before any operating system exists.',
    does: [
      'Stage 1 loads at 0x7C00, finds the boot drive and reads stage 2 with INT 13h, with error handling.',
      'Writes to the screen through BIOS text output, with nothing underneath it.',
      'A batch script builds the floppy image automatically and boots it in Bochs.',
    ],
    hard: 'I’ve loved computers since I was a kid and always wanted to know what was underneath. Is it magic? Probably not. So I read Intel’s architecture manuals and wrote the code that runs before anything else does. Debugging was a nightmare: every small fix meant reassembling, rebuilding the floppy image and booting again, and at that level one wrong byte just hangs the machine.',
    stack: 'NASM · x86 real mode · BIOS interrupts · Bochs',
    flow: ['BIOS', 'Stage 1 · 0x7C00', 'INT 13h disk read', 'Stage 2', 'BIOS text output'],
    code: 'https://github.com/ojaswit10/Os_dev',
  },
  {
    slug: 'formify', name: 'Formify', year: '2026', kind: 'Live · personal project',
    bg: '#00375A', fg: '#EEF3F7', accent: '#FFD166', onAccent: '#00375A', light: '#9FD3FF', lightOpacity: 0.3,
    image: { src: '/images/plane.webp', alt: 'A crumpled ball of paper next to a neatly folded paper plane', width: 1100, height: 285, fit: 'width', size: 'min(36vw, 560px)', shadow: 0.45 },
    line: 'Turns a text, PDF or Word document into a ready-to-share Google Form.',
    does: [
      'Parses text, PDF and DOCX files in the browser, then LLaMA 3.3 70B (via Groq) pulls the questions out.',
      'An editable preview before publishing: edit, reorder, delete, change question type, mark correct answers.',
      'Three REST routes handle sign-in, AI question parsing and automated form creation.',
    ],
    hard: 'Getting a language model to hand back questions in a shape the Google Forms API would accept, every time, not just most of the time. I pinned the model to a strict output format, checked every response before it reached the preview, and gave people an editor to fix whatever still slipped through.', // TODO: owner to confirm wording is accurate
    stack: 'Next.js 15 · TypeScript · Groq · Google Forms API · NextAuth v5',
    flow: ['Document · txt / pdf / docx', 'Client-side parsing', '/api/parse · LLaMA 3.3 70B', 'Editable preview', '/api/create · Google Forms'],
    // Code is private: no Code button. The live link takes its place as the accent button.
    live: 'https://formif.me',
  },
  {
    slug: 'chatroom', name: 'Realtime Chatroom', year: '2025', kind: 'First project',
    bg: '#200E17', fg: '#F3E4EA', accent: '#FF5C8A', onAccent: '#200E17', light: '#FF5C8A', lightOpacity: 0.32,
    image: { src: '/images/phones.webp', alt: 'Two vintage black telephone handsets joined by one cord', width: 857, height: 933, fit: 'height', size: 'min(54vh, 540px)', shadow: 0.55 },
    line: 'A chatroom where messages land the moment they’re sent. The project I taught myself backend on.',
    does: [
      'Live chat in the browser, served by Node and Express with EJS views.',
      'Accounts and sign-in, with passwords hashed and salted, never stored as plain text.',
      'Middleware that guards every route needing a signed-in user.',
    ],
    hard: 'My first project, and the one that taught me the most. Auth was the wall: writing my own middleware to protect routes, and understanding why passwords are hashed and salted instead of stored. I broke it more times than I can count before it clicked, and everything I’ve built since stands on it.',
    stack: 'Node · Express · EJS', // TODO: add the real-time library (Socket.IO or ws)
    flow: ['Browser · EJS views', 'Express server', 'Auth middleware', 'Hashed + salted passwords', 'Live messages'],
    code: 'https://github.com/ojaswit10/ChatRoom-React',
  },
  {
    slug: 'haven', name: 'Haven', year: '2026', kind: 'Personal project',
    bg: '#0F1D18', fg: '#E6EEE8', accent: '#8EE3B0', onAccent: '#0F1D18', light: '#8EE3B0', lightOpacity: 0.28,
    image: { src: '/images/stones.webp', alt: 'Six dark stones balanced in a stack', width: 786, height: 983, fit: 'height', size: 'min(54vh, 540px)', shadow: 0.55 },
    line: 'An AI emotional wellness platform: guided conversations, assessments and daily recovery plans.',
    does: [
      'Multi-session AI conversations, 15-question assessments and 5-task daily recovery plans.',
      'Ten Prisma models covering auth, assessments, journals, conversations, progress and recovery.',
      'Seven REST route groups, Google sign-in and role-based sessions, running in Docker Compose.',
    ],
    hard: 'Haven was personal, which made it harder to get right. An AI that talks to someone on a bad day has to feel safe and continuous, so the real work was remembering context across sessions and designing ten data models so that journals, assessments and recovery plans add up to one honest picture of progress.', // TODO: owner to confirm wording is accurate
    stack: 'Next.js 16 · TypeScript · PostgreSQL · Prisma · NextAuth · Groq · Docker',
    flow: ['Next.js client', '7 REST route groups', 'Prisma · 10 models', 'PostgreSQL', 'Groq · LLaMA 3.3 70B'],
    code: 'https://github.com/ojaswit10/haven_dev',
  },
];
