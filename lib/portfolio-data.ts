export const profile = {
  name: 'Aryan Singh',
  role: 'AI Engineer & Developer',
  location: 'Rajasthan, India',
  email: 'herosingh8107696744@gmail.com',
  github: 'https://github.com/aryan-singhdev',
  linkedin: 'https://www.linkedin.com/in/aryan-singh-9951a4319/',
  cvUrl: '/Aryan_Singh_Resume.pdf',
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
      'An AI-powered personalized learning platform that adapts the learning experience to each student.',
    tags: ['JavaScript', 'HTML', 'CSS', 'AI'],
    image: '/images/project-eduai.png',
    liveUrl: 'https://eduai-ai-education-project.vercel.app',
    repoUrl: 'https://github.com/aryan-singhdev/AI-EDUCATION-PROJECT',
  },
  {
    index: '02',
    title: 'AI Code Reviewer',
    subtitle: 'Intelligent Code Analysis',
    description:
      'Analyzes source code and gives feedback, suggestions and potential improvements to help developers write better code.',
    tags: ['AI', 'HTML', 'JavaScript', 'Code Analysis'],
    image: '/images/project-code-reviewer.png',
    liveUrl: 'https://ai-code-reviewer-sigma-hazel.vercel.app',
    repoUrl: 'https://github.com/aryan-singhdev/AI-CODE-REVIEWER',
  },
  {
    index: '03',
    title: 'Plant Disease Prediction',
    subtitle: 'AI Leaf Diagnosis',
    description:
      'Upload a photo of a plant leaf and a machine learning image classifier identifies potential diseases in seconds.',
    tags: ['Python', 'Flask', 'Machine Learning', 'JavaScript'],
    image: '/images/project-plant.png',
    liveUrl: 'https://plant-disease-prediction-5.onrender.com/',
    repoUrl: 'https://github.com/aryan-singhdev/Plant-Disease-Prediction',
  },
  {
    index: '04',
    title: 'JobMatch',
    subtitle: 'Resume-Based Job Portal',
    description:
      'Upload a resume and get job openings from LinkedIn, Indeed, Naukri and more, ranked by how well they match your extracted skills.',
    tags: ['Python', 'Flask', 'SQLite', 'NLP'],
    image: '/images/project-jobmatch.png',
    liveUrl: 'https://job-portal-easy-to-use.onrender.com/',
    repoUrl: 'https://github.com/aryan-singhdev/JOB-PORTAL---EASY-TO-USE',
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
