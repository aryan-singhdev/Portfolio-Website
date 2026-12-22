export const profile = {
  name: 'Aryan Singh',
  role: 'AI Engineer & Developer',
  location: 'Rajasthan, India',
  email: 'your.email@example.com',
  github: 'https://github.com/aryan-singhdev',
  linkedin: 'https://www.linkedin.com/in/aryan-singh-9951a4319/',
  cvUrl: '/Aryan-Singh-CV.pdf',
}

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const interests = [
  'Artificial Intelligence',
  'Machine Learning',
  'Full-Stack Development',
  'Software Engineering',
  'Problem Solving',
]

export const experience = [
  {
    company: 'TEN Tech Engine',
    position: 'AI Engineer Intern',
    type: 'Remote',
    period: 'September 2026 – December 2026',
    focus: [
      'AI engineering',
      'Practical development',
      'Project building',
      'Technical problem-solving',
    ],
    summary:
      'Working remotely on AI engineering, applying practical development skills to build projects and solve real technical problems.',
  },
]

export type Project = {
  index: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  image: string
  liveUrl?: string
  repoUrl: string
  status?: string
}

export const projects: Project[] = [
  {
    index: '01',
    title: 'EduAI',
    subtitle: 'Personalized Learning Platform',
    description:
      'An educational platform focused on personalized learning, adapting the experience to each learner.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Python'],
    image: '/images/project-eduai.png',
    liveUrl: 'https://github.com/aryan-singhdev',
    repoUrl: 'https://github.com/aryan-singhdev',
  },
  {
    index: '02',
    title: 'AI Code Reviewer',
    subtitle: 'Intelligent Code Analysis',
    description:
      'An AI-powered project designed to assist developers with code analysis and review.',
    tags: ['AI', 'Python', 'Code Analysis'],
    image: '/images/project-code-reviewer.png',
    liveUrl: 'https://github.com/aryan-singhdev',
    repoUrl: 'https://github.com/aryan-singhdev',
  },
  {
    index: '03',
    title: 'AI House Design Platform',
    subtitle: 'Intelligent House Planning',
    description:
      'An ambitious concept for an intelligent house planning platform involving 3D design, interior customization, building systems and simulation.',
    tags: ['3D Design', 'Interiors', 'Simulation'],
    image: '/images/project-house.png',
    repoUrl: 'https://github.com/aryan-singhdev',
    status: 'In Development / Concept',
  },
]

export const skillGroups = [
  { title: 'Programming', items: ['Python', 'JavaScript', 'HTML', 'CSS'] },
  {
    title: 'AI & ML',
    items: ['Machine Learning', 'Artificial Intelligence', 'AI Application Development'],
  },
  { title: 'Tools & Technologies', items: ['Git', 'GitHub', 'MongoDB'] },
]
