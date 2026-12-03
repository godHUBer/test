export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  boardOrDetails: string;
  status: 'Current' | 'Completed';
  timeframePlaceholder: string;
  description: string;
}

export interface SkillItem {
  name: string;
  category: 'Language' | 'Web & Markup' | 'Database';
  focus: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  category: 'Sports' | 'Academic & Writing' | 'Creative Arts';
  highlight: string;
  description: string;
}

export interface InterestItem {
  title: string;
  subtitle: string;
  description: string;
  iconName: 'BrainCircuit' | 'Code2' | 'Sparkles' | 'Trophy' | 'Palette';
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface SocialLink {
  label: string;
  handlePlaceholder: string;
  href: string;
  platform: 'email' | 'github' | 'linkedin' | 'other';
}

export const portfolioData = {
  identity: {
    name: 'Manav Kale',
    role: 'AI Student & Technology Enthusiast',
    tagline:
      'Pursuing a Diploma in Artificial Intelligence at Raisoni — exploring intelligent systems, foundational programming, and disciplined craft.',
    locationPlaceholder: 'India (Editable Location)',
    availabilityNote: 'Open to learning, collaborations, and meaningful tech conversations.',
  },
  about: {
    headline: 'Curiosity for intelligence, grounded in discipline.',
    paragraphs: [
      'I am Manav Kale, currently pursuing a Diploma in Artificial Intelligence at Raisoni. My academic path has been shaped by a steady curiosity about how software works and how intelligent systems can solve real-world problems.',
      'From building a strong foundation at JVM Jindal Vidya Mandir (CBSE) and completing my 10th to 12th education through NIOS, to earning a COPA diploma, I have consistently focused on practical computing and core programming languages.',
      'Beyond the screen, competitive badminton—where I have competed at a level close to state-level competition—has taught me focus, resilience, and composure under pressure. Combined with creative pursuits in arts and writing, I bring both analytical structure and creative perspective to everything I build.',
    ],
    photoPlaceholderLabel: 'Portrait Placeholder — Add your photo in src/assets/',
  },
  education: [
    {
      id: 'raisoni-ai',
      institution: 'Raisoni',
      program: 'Diploma in Artificial Intelligence',
      boardOrDetails: 'Artificial Intelligence & Computing',
      status: 'Current',
      timeframePlaceholder: 'Present (Add dates if desired)',
      description:
        'Currently pursuing specialized studies in Artificial Intelligence, building on core programming and computational thinking.',
    },
    {
      id: 'copa-diploma',
      institution: 'COPA Diploma',
      program: 'Computer Operator and Programming Assistant',
      boardOrDetails: 'Vocational & Technical Diploma',
      status: 'Completed',
      timeframePlaceholder: 'Completed (Add dates if desired)',
      description:
        'Completed practical training in computer operations, software fundamentals, and introductory programming workflows.',
    },
    {
      id: 'nios',
      institution: 'NIOS (National Institute of Open Schooling)',
      program: 'Secondary & Senior Secondary (10th to 12th)',
      boardOrDetails: '10th – 12th Standard',
      status: 'Completed',
      timeframePlaceholder: 'Completed (Add dates if desired)',
      description:
        'Completed 10th through 12th education with flexibility to pursue technical skill development alongside academics.',
    },
    {
      id: 'jvm',
      institution: 'JVM Jindal Vidya Mandir',
      program: 'Schooling',
      boardOrDetails: 'CBSE Board',
      status: 'Completed',
      timeframePlaceholder: 'Completed (Add dates if desired)',
      description:
        'Foundational schooling under the CBSE curriculum, participating in academics, sports, and creative competitions.',
    },
  ] as EducationItem[],
  skills: [
    {
      name: 'Python',
      category: 'Language',
      focus: 'AI foundations, scripting & problem solving',
    },
    {
      name: 'Java',
      category: 'Language',
      focus: 'Object-oriented programming & logic',
    },
    {
      name: 'C',
      category: 'Language',
      focus: 'Procedural programming & memory fundamentals',
    },
    {
      name: 'C++',
      category: 'Language',
      focus: 'Structured & object-oriented systems',
    },
    {
      name: 'HTML',
      category: 'Web & Markup',
      focus: 'Semantic web structure & accessibility',
    },
    {
      name: 'SQL',
      category: 'Database',
      focus: 'Relational queries & structured data',
    },
    {
      name: 'XML',
      category: 'Web & Markup',
      focus: 'Structured data representation & markup',
    },
  ] as SkillItem[],
  achievements: [
    {
      id: 'badminton',
      title: 'Competitive Badminton',
      category: 'Sports',
      highlight: 'Near State-Level Competition',
      description:
        'Competed in badminton at a level close to state-level competition, developing agility, discipline, and strategic focus.',
    },
    {
      id: 'byjus-essay',
      title: "BYJU'S Essay-Writing Competition",
      category: 'Academic & Writing',
      highlight: 'Certificate Recipient',
      description:
        "Awarded a certificate in BYJU'S essay-writing competition for structured expression and clarity of thought.",
    },
    {
      id: 'arts-winner',
      title: 'School Arts Competition',
      category: 'Creative Arts',
      highlight: 'Winner',
      description:
        'Recognized as a winner in the school arts competition, reflecting visual creativity and attention to detail.',
    },
    {
      id: 'hindi-handwriting',
      title: 'Hindi Handwriting Competition',
      category: 'Creative Arts',
      highlight: 'Winner',
      description:
        'Awarded first place in the Hindi handwriting competition for precision, neatness, and aesthetic form.',
    },
  ] as AchievementItem[],
  interests: [
    {
      title: 'Artificial Intelligence',
      subtitle: 'Core Focus',
      description: 'Exploring machine intelligence, reasoning systems, and how AI shapes modern software.',
      iconName: 'BrainCircuit',
    },
    {
      title: 'Programming',
      subtitle: 'Craft & Logic',
      description: 'Writing clean, structured code across Python, Java, C, and C++ to sharpen problem-solving.',
      iconName: 'Code2',
    },
    {
      title: 'Emerging Technology',
      subtitle: 'Future Systems',
      description: 'Following advancements in computing, developer tools, and next-generation digital experiences.',
      iconName: 'Sparkles',
    },
    {
      title: 'Badminton',
      subtitle: 'Competitive Sport',
      description: 'High-speed court discipline, reflexes, and mental composure honed through competitive play.',
      iconName: 'Trophy',
    },
    {
      title: 'Creative Activities',
      subtitle: 'Arts & Writing',
      description: 'Visual arts, handwriting, and essay writing as outlets for expression and visual balance.',
      iconName: 'Palette',
    },
  ] as InterestItem[],
  /**
   * Add your real projects here when ready.
   * Example:
   * {
   *   id: 'project-1',
   *   title: 'My AI Project',
   *   summary: 'Short description of what it does.',
   *   tags: ['Python', 'AI'],
   *   repoUrl: 'https://github.com/username/repo',
   *   liveUrl: 'https://example.com',
   * }
   */
  projects: [] as ProjectItem[],
  contact: {
    heading: "Let's connect.",
    subheading:
      'Replace the placeholders below with your real email and social profiles in src/data/portfolio.ts.',
    links: [
      {
        label: 'Email',
        handlePlaceholder: 'your.email@example.com',
        href: 'mailto:your.email@example.com',
        platform: 'email',
      },
      {
        label: 'GitHub',
        handlePlaceholder: 'github.com/your-username',
        href: 'https://github.com/',
        platform: 'github',
      },
      {
        label: 'LinkedIn',
        handlePlaceholder: 'linkedin.com/in/your-profile',
        href: 'https://linkedin.com/',
        platform: 'linkedin',
      },
      {
        label: 'Portfolio / Other',
        handlePlaceholder: 'Add another link',
        href: '#contact',
        platform: 'other',
      },
    ] as SocialLink[],
  },
};
