import {
  Github,
  Linkedin,
  Mail,
  FileText,
  Sparkles,
  Bot,
  Link2,
  Workflow,
  Search,
  Atom,
  Repeat,
  Hexagon,
  Wind,
  Leaf,
  Database,
  Server,
  Code2,
  Binary,
  Boxes,
  Router,
  BarChart3,
  BrainCircuit,
  Cpu,
  Network,
} from 'lucide-react'

// Brand / wordmark used in the navbar and footer.
export const brand = 'tK_Tanishq'

// Web3Forms access key — safe to expose client-side; routes form submissions
// to the email registered with this key. Get one free at https://web3forms.com
export const web3formsKey = '8500cb3a-9373-4092-bd0b-d5001d79f4d1'

export const links = {
  github: 'https://github.com/tkhandelwal978-dotcom',
  linkedin: 'https://www.linkedin.com/in/tanishq-khandelwal-6a608a281/',
  email: 'tkhandelwal978@gmail.com',
  leetcode: 'https://leetcode.com/u/tK_tanishq/',
  // Google Drive resume — make sure sharing is set to "Anyone with the link".
  resume: 'https://drive.google.com/file/d/1-ZhTR2YhgKG029_JeG2-TvGPvD7JGnfa/view?usp=sharing',
}

export const profile = {
  name: 'Tanishq Khandelwal',
  role: 'Full-Stack & Gen AI Developer',
  tagline: 'Available for new projects',
  bio: "I'm a developer working at the intersection of full-stack engineering and Generative AI. I build complete products — React and Tailwind on the front, Node, Python, and databases on the back — and design intelligent systems powered by LangChain, LangGraph, and RAG. Through internships in AI engineering, data science, and machine learning, I've turned ideas into shipped, real-world solutions, while keeping my fundamentals sharp with daily problem-solving on LeetCode.",
  email: links.email,
  location: 'Jaipur, India',
}

// Quick-access icons shown in the hero.
export const socials = [
  { label: 'GitHub', icon: Github, href: links.github },
  { label: 'LinkedIn', icon: Linkedin, href: links.linkedin },
  { label: 'Email', icon: Mail, href: `mailto:${links.email}` },
]

export const stats = [
  { id: 'projects', label: 'Projects Done', value: 5 },
  { id: 'internships', label: 'Internships', value: 3 },
  { id: 'status', label: 'Open to Work', text: 'Fresher' },
]

export const education = [
  {
    degree: 'B.Tech — Computer Science',
    institution: 'Swami Keshvanand Institute of Technology (SKIT), Jaipur',
    period: '2023 — 2027',
    detail: 'Foundations in DSA, DBMS, OOPs, Computer Networks, and AI / ML.',
  },
]

export const experience = [
  {
    period: 'MAY 2026 - AUG 2026',
    title: 'AI Engineer Intern',
    company: 'Quintype',
    mode: 'On-site',
    // TODO: paste certificate link when available.
    certificate: '#',
    description:
      'Building Gen AI features for the content platform — LLM-powered workflows, RAG pipelines, and LangChain / LangGraph agents to automate editorial and publishing tasks.',
  },
  {
    period: 'SUMMER 2026',
    title: 'Data Science Intern',
    company: 'Celebal Technologies',
    mode: 'Remote',
    certificate: '#',
    description:
      'Learning and building hands-on data science projects — from data analysis and visualization to training machine learning models that turn raw data into insights.',
  },
  {
    period: 'SUMMER 2025',
    title: 'ML Intern',
    company: 'Strainer Technologies',
    mode: 'Remote',
    certificate: 'https://drive.google.com/file/d/1okq3iCDJjOSMNIHhIyveINC7myTPagLd/view?usp=sharing',
    description:
      'Developed and fine-tuned machine learning models, engineered data preprocessing pipelines, and benchmarked model performance to improve prediction accuracy.',
  },
]

// Core stack — icons chosen to best represent each technology.
export const skills = [
  { name: 'Gen AI', icon: Sparkles },
  { name: 'Claude', icon: Bot },
  { name: 'LangChain', icon: Link2 },
  { name: 'LangGraph', icon: Workflow },
  { name: 'RAG', icon: Search },
  { name: 'AI', icon: BrainCircuit },
  { name: 'ML', icon: Cpu },
  { name: 'DL', icon: Network },
  { name: 'Data Science', icon: BarChart3 },
  { name: 'React', icon: Atom },
  { name: 'Redux', icon: Repeat },
  { name: 'Node.js', icon: Hexagon },
  { name: 'Tailwind', icon: Wind },
  { name: 'MongoDB', icon: Leaf },
  { name: 'PostgreSQL', icon: Database },
  { name: 'DBMS', icon: Server },
  { name: 'Python', icon: Code2 },
  { name: 'C++', icon: Binary },
  { name: 'OOPS', icon: Boxes },
  { name: 'CN', icon: Router },
]

export const leetcode = {
  username: 'tK_tanishq',
  profileUrl: links.leetcode,
  // Last-known values — used as a fallback if the live fetch fails.
  // Totals are platform-wide LeetCode question counts (approximate, current).
  totalSolved: 643,
  breakdown: [
    { level: 'Easy', solved: 259, total: 891, color: 'bg-secondary' },
    { level: 'Medium', solved: 342, total: 1889, color: 'bg-primary' },
    { level: 'Hard', solved: 42, total: 854, color: 'bg-tertiary-container' },
  ],
}

// Placeholder projects — send me your real ones (title, description, tags, links)
// and I'll swap these out.
export const projects = [
  {
    title: 'MultiAgent Research System',
    description:
      'A LangGraph pipeline that turns one prompt into a cited report — a team of agents searches the web, scrapes the best source, writes the report, and critiques it.',
    tags: ['LangGraph', 'Agents'],
    image: '/projects/multiagent-research.png',
    live: 'https://second-production-1404.up.railway.app/',
    preview: 'https://second-production-1404.up.railway.app/',
  },
  {
    title: 'YouCode — Online Coding Platform',
    description:
      'A full-stack LeetCode-style coding platform — solve problems in an in-browser editor, run and submit code against test cases in real time, track submissions, and climb the leaderboard.',
    tags: ['React.js', 'Node.js'],
    image: '/projects/youcode.png',
    live: '#',
    preview: '#',
  },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
]

// Footer links — Twitter removed; LinkedIn, GitHub, and Resume added.
export const footerSocials = [
  { label: 'LinkedIn', icon: Linkedin, href: links.linkedin },
  { label: 'GitHub', icon: Github, href: links.github },
  { label: 'Resume', icon: FileText, href: links.resume },
]
