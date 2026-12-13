export const profile = {
  name: 'Sophia Ysabel M. Juan',
  role: 'IT Student · Web Developer · Artist',
  school: 'Asia Pacific College',
  tagline: 'I build friendly websites and draw the things I cannot code yet.',
  bio: [
    'I am a second-year Information Technology student at Asia Pacific College who loves turning ideas into interfaces people actually enjoy using.',
    'When I am not coding, I am sketching, doodling, or watching cat videos. Both habits shape how I design: clear layouts with a bit of personality.',
  ],
  email: 'sophiaysabeljuan@gmail.com',
  githubUser: 'tloefparty',
  website: 'https://symjuan.buzz',
};

export const asset = (path: string) =>
  path.startsWith('http') ? path : import.meta.env.BASE_URL + path.replace(/^\//, '');

export interface Project {
  id: string;
  title: string;
  category: 'coding' | 'art';
  description: string;
  tags: string[];
  emoji: string;
  image?: string;
  link?: string;
  repo?: string;
}

export const projects: Project[] = [
  {
    id: 'userdes',
    image: 'images/projects/userdes.png',
    title: 'USERDES Redesign',
    category: 'coding',
    description:
      'A usability-focused redesign built for my User Experience Design class, applying consistent color, spacing, and readable typography.',
    tags: ['HTML', 'CSS', 'Figma'],
    emoji: '🧩',
    link: 'https://tloefparty.github.io/xp.infosec/',
    repo: 'https://github.com/tloefparty/xp.infosec',
  },
  {
    id: 'inprola',
    image: 'images/projects/inprola.png',
    title: 'TaskPom (INPROLA Project)',
    category: 'coding',
    description:
      'TaskPom is a Python-based application that combines an integrated task manager and Pomodoro focus timer in one productivity tool.',
    tags: ['Python', 'Desktop App', 'Productivity'],
    emoji: '🍅',
    repo: 'https://github.com/tloefparty/TaskPom',
  },
  {
    id: 'struck',
    image: 'images/projects/struck.png',
    title: 'Struck',
    category: 'coding',
    description:
      'A Python-based smart inventory and rucksack management application designed for actionable planning. Aligned with UN Sustainable Development Goal 12 (SDG 12): Responsible Consumption and Production, the system tracks item lifecycles to reduce waste and prevent emergency over-buying.',
    tags: ['Python', 'Inventory', 'SDG 12'],
    emoji: '🎒',
    repo: 'https://github.com/tloefparty/Struck',
  },
  {
    id: 'cat-sketches',
    image: 'images/projects/cat-sketches.png',
    title: 'Gray Cat Sketches',
    category: 'art',
    description: 'A digital character sketch study of a gray cat.',
    tags: ['Procreate', 'Digital art', 'Sketching'],
    emoji: '🐱',
  },
  {
    id: 'crying-hamster',
    image: 'images/projects/crying-hamster.jpg',
    title: 'Crying Hamster',
    category: 'art',
    description: 'A cute and expressive hamster character with a unique emotional design.',
    tags: ['Digital art', 'Character design'],
    emoji: '🐹',
  },
  {
    id: 'pubmat',
    image: 'images/projects/pubmat.png',
    title: 'Publications Material',
    category: 'art',
    description:
      'Promotional graphic design and event publication materials crafted for student tech organizations at Asia Pacific College.',
    tags: ['Canva', 'Graphic Design', 'Branding'],
    emoji: '🎨',
    link: 'https://www.facebook.com/share/p/19hgWZWBAx/',
  },
  {
    id: 'kpop-edit',
    image: 'images/projects/kpop-edit.png',
    title: 'K-pop Edit',
    category: 'art',
    description: 'An edit for different K-pop groups for fun.',
    tags: ['Video Editing', 'K-pop', 'Creative'],
    emoji: '🎶',
    link: 'https://www.facebook.com/share/p/1LHKHC9M72/',
  },
];

export interface Skill {
  id: string;
  name: string;
  group: 'Languages' | 'Frontend' | 'Tools' | 'Creative';
  icon?: string;
}

export const skills: Skill[] = [
  {
    id: 's1',
    name: 'Python',
    group: 'Languages',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
  },
  {
    id: 's2',
    name: 'JavaScript',
    group: 'Languages',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
  },
  {
    id: 's3',
    name: 'Java',
    group: 'Languages',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',
  },
  {
    id: 's4',
    name: 'C++',
    group: 'Languages',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg',
  },
  {
    id: 's5',
    name: 'HTML',
    group: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
  },
  {
    id: 's6',
    name: 'CSS',
    group: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
  },
  {
    id: 's7',
    name: 'React',
    group: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  },
  {
    id: 's8',
    name: 'Tailwind CSS',
    group: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
  },
  {
    id: 's9',
    name: 'Git & GitHub',
    group: 'Tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
  },
  {
    id: 's10',
    name: 'Vite',
    group: 'Tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg',
  },
  {
    id: 's11',
    name: 'Figma',
    group: 'Tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg',
  },
  {
    id: 's12',
    name: 'Sketching',
    group: 'Creative',
    icon: '✏️',
  },
  {
    id: 's13',
    name: 'Digital illustration',
    group: 'Creative',
    icon: '🎨',
  },
  {
    id: 's14',
    name: 'Pixel art',
    group: 'Creative',
    icon: '👾',
  },
];

export const funFacts = [
  'My favorite color is gray, that is why the mascot is a gray cat.',
  'I grew up with virtual pets, hence the Tamagotchi.',
  'I sketch first, then code, even for layouts. Sketching helps me visualize the design before implementing it.',
  'Outside of dev, I paint with gouache & watercolor, fold origami, and serve as a Notion Campus Leader, JPCS externals officer and AWS SBG Marketing Officer at APC.',
];

export const socials = [
  { id: 'gh', label: 'GitHub', url: 'https://github.com/tloefparty' },
  { id: 'li', label: 'LinkedIn', url: 'https://www.linkedin.com/in/ezblun/' },
  { id: 'ig', label: 'Instagram', url: 'https://instagram.com/ezbl.un' },
  { id: 'mail', label: 'Gmail', url: 'mailto:sophiaysabeljuan@gmail.com' },
  { id: 'web', label: 'symjuan.buzz', url: 'https://symjuan.buzz' },
];

export const navLinks = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'projects', label: 'Projects', to: '/projects' },
  { id: 'contact', label: 'Contact', to: '/contact' },
];