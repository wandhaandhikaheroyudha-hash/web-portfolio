import profilePhoto from '../assets/images/profile-photo.jpg'
import parmafoodCover from '../assets/images/project-parmafood.jpg'
import sirpsCover from '../assets/images/project-sirps.jpg'
import chatbotaiCover from '../assets/images/project-chatbotai.jpg'
import petergraphCover from '../assets/images/project-petergraph.jpg'
import { InstagramIcon, LinkedinIcon } from '../components/Icons.jsx'

/* ============================================================
   EDIT SEMUA DATA PRIBADI DI FILE INI.
   Ganti nama, bio, kontak, sosmed, project — tanpa sentuh UI.
   ============================================================ */

export const profile = {
  // nama di hero (2 baris besar)
  firstName: 'WANDA',
  lastName: 'ANDHIKA',
  // nama lengkap (footer, copyright)
  fullName: 'Wanda Andhika Hero Yudha',
  role: 'Frontend Developer',
  tagline: 'Welcome To My Portfolio',
  // baris kecil di bawah nama pada hero
  heroLine: 'Frontend Developer',
  // ganti file di src/assets/images/profile-photo.jpg
  photo: profilePhoto,
  photoAlt: 'Photo of Wanda Andhika Hero Yudha',
  // ganti file di public/cv.pdf
  cv: '/cv.pdf',
  cvFileName: 'CV-Wanda-Andhika-Hero-Yudha.pdf',
  email: 'wandhaandhikaheroyudha@gmail.com',
  phone: '+62 851-5534-4568',
  location: 'Karawang, Indonesia',
  availability: 'Open to internship',
}

export const socials = [
  { Icon: InstagramIcon, label: 'Instagram', href: 'https://www.instagram.com/adhkhrydha/' },
  { Icon: LinkedinIcon, label: 'LinkedIn', href: 'https://www.linkedin.com/in/adhkhrydha/' },
  // { Icon: GithubIcon, label: 'GitHub', href: 'https://github.com/' },
]

export const about = {
  eyebrow: 'Want to know\nabout me ?',
  paragraphs: [
    "I'm an Informatics Engineering student at Universitas Paramadina with a focus on frontend development and software engineering. I build web interfaces with React.js and modern web technologies, and I care about the details that make an app feel finished.",
    "Through academic team projects I've built two end-to-end products: ParmaFood, a campus canteen food-ordering app, and Chatbot AI, a learning assistant for Computer Networking. On both I worked with React.js on the frontend, Node.js and Express.js on the server, and PostgreSQL for the data — from UI implementation to database integration.",
    "Right now I'm going deeper into frontend and AI features (Google Gemini API, retrieval-augmented generation), and I'm looking for an internship or junior role where I can ship real interfaces and keep learning fast.",
  ],
  stats: [
    { value: '04', label: 'Projects built' },
    { value: '2024', label: 'Started at Paramadina' },
    { value: '08', label: 'Technologies used' },
    { value: '100%', label: 'Responsive by default' },
  ],
}

export const services = {
  intro:
    'I turn requirements and designs into working web applications — from the interface down to the API and the database.',
  outro:
    'In my academic projects I built the React.js interface, the Node.js and Express.js API, the PostgreSQL schema, and the Google Gemini API integration for AI features.',
  items: [
    { num: '01', label: 'WEB DEVELOPMENT' },
    { num: '02', label: 'UI IMPLEMENTATION' },
    { num: '03', label: 'API INTEGRATION' },
    { num: '04', label: 'AI INTEGRATION' },
    { num: '05', label: 'DATABASE & BACKEND' },
    { num: '06', label: 'RESPONSIVE DESIGN' },
  ],
  note: 'Just give me the IDEA\nI will build the interface',
}

export const techStack = {
  title: 'TOOLS & TECH STACK',
  subtitle: 'What I use to build web applications',
  intro:
    'The stack from my coursework and projects: React.js for the interface, Node.js and Express.js for the server, PostgreSQL for the data, and Google Gemini API for AI features.',
  steps: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Gemini API'],
  groups: [
    {
      title: 'Frontend',
      items: [
        { name: 'React.js', level: 90 },
        { name: 'JavaScript', level: 88 },
        { name: 'HTML5', level: 90 },
        { name: 'CSS3', level: 88 },
        { name: 'Responsive UI', level: 86 },
      ],
    },
    {
      title: 'Backend & Database',
      items: [
        { name: 'Node.js', level: 85 },
        { name: 'Express.js', level: 82 },
        { name: 'PostgreSQL', level: 80 },
        { name: 'REST API', level: 82 },
        { name: 'API integration', level: 80 },
      ],
    },
    {
      title: 'AI & Workflow',
      items: [
        { name: 'Google Gemini API', level: 80 },
        { name: 'RAG (retrieval)', level: 76 },
        { name: 'Git & GitHub', level: 84 },
        { name: 'Postman', level: 80 },
        { name: 'Figma', level: 78 },
      ],
    },
  ],
  extras: [
    'Tailwind CSS',
    'Vite',
    'Axios',
    'React Router',
    'Flutter',
    'DeepSeek API',
    'Chrome DevTools',
    'Problem solving',
    'System analysis',
    'Team collaboration',
  ],
  ctaTitle: 'If you want to hire me?',
  ctaLabel: 'Email me :',
}

export const projects = [
  {
    id: 'petergraph',
    title: 'Petergraph',
    tag: 'Website · Photography',
    year: '2025',
    role: 'Frontend Developer',
    cover: petergraphCover,
    summary:
      'A photography studio website for Petergraph — hero, service and portfolio sections, built as a responsive React site.',
    description:
      'Petergraph is the website for a photography studio (Pesona). The brief was simple: let the photos do the talking. I built the hero section with clear calls to action, the service and portfolio structure, and a clean navigation across Beranda, Tentang Kami, Order, Portfolio and Hubungi Kami — with every section adapting from mobile to desktop.',
    stack: ['React.js', 'JavaScript', 'CSS'],
    highlights: [
      { label: 'Pages', value: '5 sections' },
      { label: 'Hero CTAs', value: '2 actions' },
      { label: 'Layout', value: 'Responsive' },
    ],
    features: [
      'Hero with primary calls to action (Pesan Sekarang / Lihat Portfolio)',
      'Navigation for Beranda, Tentang Kami, Order, Portfolio and Hubungi Kami',
      'Service section and photography portfolio gallery',
      'Photography-first layout with large imagery',
      'Responsive layout that works from phone to desktop',
    ],
    links: [{ label: 'Live site', href: '#' }],
  },
  {
    id: 'parmafood',
    title: 'ParmaFood',
    tag: 'Web App · Food Ordering',
    year: '2025',
    role: 'Frontend & Database Integration',
    cover: parmafoodCover,
    summary:
      'A web-based food-ordering app for campus canteens — students check which canteens are open, browse the menu and order without queueing.',
    description:
      'ParmaFood is an academic team project for Universitas Paramadina students. The app lists the nearest canteen pick-up points with their open or closed status, shows the menu of each tenant, and takes the order in a single flow. I worked on the React.js interface and on the Node.js, Express.js and PostgreSQL side that serves menus and orders.',
    stack: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'PostgreSQL'],
    highlights: [
      { label: 'Pick-up points', value: '3 locations' },
      { label: 'Main flow', value: 'Menu → order' },
      { label: 'Built with', value: 'Team project' },
    ],
    features: [
      'Canteen pick-up points with open / closed status',
      'Tenant list with menus from nearby canteens',
      'Menu browsing and cart flow built in React.js',
      'Node.js + Express.js API backed by PostgreSQL',
      'Responsive layout that works from phone to desktop',
    ],
    links: [{ label: 'Repository', href: '#' }],
  },
  {
    id: 'chatbotai',
    title: 'Chatbot AI',
    tag: 'Web · AI Chatbot',
    year: '2026',
    role: 'Frontend & AI Integration',
    cover: chatbotaiCover,
    summary:
      'An AI learning assistant for Computer Networking — answers grounded in the course materials with Google Gemini and RAG.',
    description:
      'Chatbot AI is an academic project: a study assistant for Computer Networking courses. Instead of generic model answers, it retrieves the relevant course material and sends it to Google Gemini as context (retrieval-augmented generation), so answers stay tied to what the class actually learned. I built the React.js chat interface and helped wire the Node.js and Express.js endpoint plus the PostgreSQL storage for materials and history.',
    stack: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Gemini API', 'RAG'],
    highlights: [
      { label: 'AI model', value: 'Gemini API' },
      { label: 'Approach', value: 'RAG' },
      { label: 'Answers', value: 'Course-grounded' },
    ],
    features: [
      'Answers grounded in the course learning materials (RAG)',
      'Google Gemini API for generation, with retrieved context in the prompt',
      'Chat interface in React.js with conversation history',
      'Node.js + Express.js endpoint that handles retrieval and generation',
      'PostgreSQL storage for learning materials and chat history',
    ],
    links: [{ label: 'Repository', href: '#' }],
  },
  {
    id: 'sirps',
    title: 'SiRPS',
    tag: 'Mobile · AI Chatbot',
    year: '2026',
    role: 'Mobile & AI Integration',
    cover: sirpsCover,
    summary:
      'A mobile AI study assistant that only answers inside the course syllabus (RPS) — questions outside that scope are politely declined.',
    description:
      'SiRPS is a mobile academic assistant. Students ask about topics, grading weights, schedules or learning outcomes, and the chatbot answers only from that course\u2019s RPS document. Building the scope guardrail was the hard part: retrieval from the RPS is injected into every prompt, and the assistant refuses off-topic questions instead of guessing.',
    stack: ['Flutter', 'Dart', 'DeepSeek API', 'REST API'],
    highlights: [
      { label: 'Model', value: 'DeepSeek' },
      { label: 'Scope', value: 'Per course' },
      { label: 'Platform', value: 'Android & iOS' },
    ],
    features: [
      'Streaming chat so answers appear as they are generated',
      'Course RPS injected as context for every prompt',
      'Guardrail: politely declines questions outside the RPS',
      'Conversation history per course',
      'Mobile-first UI with typing indicator and network error handling',
    ],
    links: [{ label: 'Repository', href: '#' }],
  },
]

export const footer = {
  bio: 'Informatics Engineering student at Universitas Paramadina, building web applications with React.js, Node.js, Express.js and PostgreSQL.',
  sections: [
    { label: 'Home', href: '#home' },
    { label: 'About me', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Tech stack', href: '#stack' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
  copyright: `© ${profile.fullName} ${new Date().getFullYear()}`,
}
