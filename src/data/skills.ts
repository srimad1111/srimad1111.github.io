export interface SkillCategory {
  id: string;
  title: string;
  iconName:
    | 'code'
    | 'layers'
    | 'brain'
    | 'database'
    | 'cloud'
    | 'terminal';
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    iconName: 'code',
    skills: ['Python', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    iconName: 'layers',
    skills: [
      'React.js',
      'FastAPI',
      'Streamlit',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Scikit-learn',
      'TensorFlow',
      'LangChain',
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    iconName: 'brain',
    skills: [
      'Artificial Intelligence',
      'Machine Learning',
      'Natural Language Processing',
      'Generative AI',
      'Retrieval-Augmented Generation',
      'Predictive Analytics',
      'Small Language Models',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    iconName: 'database',
    skills: ['MySQL', 'ChromaDB', 'SQLite'],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    iconName: 'cloud',
    skills: ['Google Cloud Platform', 'Google Cloud Run', 'Docker'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    iconName: 'terminal',
    skills: ['Git', 'GitHub', 'Pytest'],
  },
];
