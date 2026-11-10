export const github = 'https://github.com/surajTiwari1909';
export const email = 'iamsuraj1909@gmail.com';
export const contactEmailHref = `mailto:${email}?subject=${encodeURIComponent('Can we connect for the discussion')}`;
export const projects = [
  { id: 'quiz', name: 'QuizGenie', type: 'AI / EDTECH', filters: ['AI & Agents', 'Backend'], description: 'Turning curiosity into a learning experience. AI-generated quizzes with background processing and independent answer validation.', stack: ['Python', 'Django', 'Groq', 'Celery'], repo: 'quizgenie', status: 'Personal project' },
  { id: 'rag', name: 'RAG', type: 'AI / RAG', filters: ['AI & Agents', 'Backend'], description: 'A retrieval-augmented generation project that combines retrieved context with language model responses.', stack: ['RAG', 'LLMs'], status: 'Personal project' },
  { id: 'food', name: 'FoodExpress', type: 'FRONTEND / WEB APP', filters: ['Frontend'], description: 'A food ordering interface built around browsing dishes and a responsive, approachable experience.', stack: ['JavaScript', 'React', 'CSS'], repo: 'FoodExpress', status: 'Personal project', live: 'https://food-express.vercel.app' },
];

export const exploration = [
  {
    title: 'Applied AI',
    description: 'I’m learning how to work with language models, generate useful responses, and check their output in a backend service.',
    label: 'BUILDING & EXPLORING',
  },
  {
    title: 'Data science',
    description: 'I’m interested in exploring data with Python and learning more about data analysis and machine learning.',
    label: 'LEARNING INTEREST',
  },
];
