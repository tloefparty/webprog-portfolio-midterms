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
    id: 'cat-sketches',
    image:
      'https://scontent-mnl3-1.xx.fbcdn.net/v/t39.30808-6/906474043_1132037266483308_3860143959926476256_n.avif?stp=dst-jpg_tt6&cstp=mx2048x2048&ctp=s2048x2048&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeE6LUE42dpE2e0SiXAklXEES3lJWxTPoRJLeUlbFM-hEvKihTMwq45jkMWkilQv0JhEJUbKj3lXS67vaZV094Ub&_nc_ohc=zfAYVF2aCzkQ7kNvwEtfK3P&_nc_oc=AdpnRM6zFNXWbbu7YwmHyLuOchUcAH6xKDZybojn05HRjhIY2vHpllZAK1GheINN_luCyXj40y7OwExRURnfhvvw&_nc_zt=23&_nc_ht=scontent-mnl3-1.xx&_nc_gid=G6GY3dAQJ3rKmpH5kieoXQ&_nc_ss=7b3a8&oh=00_AQXGrrCtCKTepbTSv_gQ6xDxjvrJL49ozsMZQLX1dQ0n9g&oe=6B21C8E0',
    title: 'Gray Cat Sketches',
    category: 'art',
    description: 'A digital character sketch study of a gray cat.',
    tags: ['Procreate', 'Digital art', 'Sketching'],
    emoji: '🐱',
  },
  {
    id: 'crying-hamster',
    image:
      'https://scontent-mnl3-2.xx.fbcdn.net/v/t39.30808-6/905351281_1130521266634908_7304614348993945575_n.avif?stp=dst-jpg_tt6&cstp=mx1200x1200&ctp=s1200x1200&_nc_cat=111&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=f727a1&_nc_eui2=AeGnsJt5aMscMaJaSFH6dxggbxrNeT7I52NvGs15PsjnYw06WJHshWBGm193GQJVHJEo7ii_MZ0rgpUhkB2Pv0_9&_nc_ohc=kN03uiINF-oQ7kNvwF5W6vj&_nc_oc=AdplRWeP4LsC_jU5nKk4Pgjh4VeRrZwQc0we12Kdb_FXOZ9o80vyI_Ahni3GVXDKnjJ1rb4HXaO-5qDU5ZZPfavY&_nc_zt=23&_nc_ht=scontent-mnl3-2.xx&_nc_gid=u6idtp0ze79IeLGNPoaBVA&_nc_ss=7b3a8&oh=00_AQVOuQ4KxvE-yE2e6zEcpQ6tEcU9jZVC3cPmLJ_Y9U5tUg&oe=6B21C8A3',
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
];

export interface Skill {
  id: string;
  name: string;
  group: 'Frontend' | 'Tools' | 'Creative';
  icon?: string;
}

export const skills: Skill[] = [
  {
    id: 's1',
    name: 'HTML',
    group: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
  },
  {
    id: 's2',
    name: 'CSS',
    group: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
  },
  {
    id: 's3',
    name: 'JavaScript',
    group: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
  },
  {
    id: 's4',
    name: 'React',
    group: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  },
  {
    id: 's5',
    name: 'Tailwind CSS',
    group: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
  },
  {
    id: 's6',
    name: 'Git & GitHub',
    group: 'Tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
  },
  {
    id: 's7',
    name: 'Vite',
    group: 'Tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg',
  },
  {
    id: 's8',
    name: 'Figma',
    group: 'Tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg',
  },
  {
    id: 's9',
    name: 'Digital illustration',
    group: 'Creative',
  },
  {
    id: 's10',
    name: 'Pixel art',
    group: 'Creative',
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