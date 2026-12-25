export const skills = {
  'Programming': 'Python, Java, SQL, JavaScript',
  'AI and machine learning': 'Machine Learning, Deep Learning, LLMs, Generative AI, RAG, Prompt Engineering',
  'AI agents': 'LangGraph, AI Agents, Agentic Workflows, Tool Calling, Multi-Agent Systems',
  'Backend': 'FastAPI, REST APIs, Spring Boot',
  'Frontend': 'React, HTML5, CSS3, Tailwind CSS',
  'Databases': 'MySQL, PostgreSQL, MongoDB, Vector Databases',
}
// image: put a file in /public and set e.g. '/ledgermind.png'
export const projects = [
  { name: 'LedgerMind AI', flagship: true, image: '', demo: '', github: 'https://github.com/Rishi737-beep/LedgerMind-AI',
    about: 'A locally running AI-powered financial intelligence app.',
    problem: 'Invoices, expenses and bank statements are slow to track and reconcile by hand.',
    features: ['Invoice OCR with duplicate detection and manual approval', 'Expense categorisation and unusual-expense detection', 'Bank statement import and reconciliation', 'Finance assistant answering from database records', 'CSV, Excel and PDF reports'],
    tech: 'FastAPI, React, PostgreSQL, LangGraph, Scikit-learn, PaddleOCR' },
  { name: 'Travel Memory Vault', image: '', demo: '', github: '',
    about: 'A travel planning and expense tracking app, in progress.',
    problem: 'Keeping trip plans, spending and photos in one place.',
    features: ['User registration with BCrypt hashing', 'Spring Security setup', 'Trip photo storage'],
    tech: 'Java, Spring Boot, MySQL, Spring Data JPA' },
  { name: 'HR Management (NexusHR)', image: '', demo: '', github: '',
    about: 'A Spring Boot backend for HR management.',
    problem: 'Managing employee records with the right access for each role.',
    features: ['JWT authentication', 'Admin, HR and Employee roles', 'Layered architecture', 'H2 or MySQL'],
    tech: 'Java, Spring Boot, Spring Security, Spring Data JPA' },
]
