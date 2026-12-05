export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  duration: string;
  responsibilities: string[];
  tags: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'emesys',
    company: 'EMESYS SOFTWARE SOLUTIONS',
    position: 'AI Intern',
    duration: 'September 2026 – November 2026',
    responsibilities: [
      'Fine-tuned pretrained language models for domain-specific AI applications, including medical-domain use cases.',
      'Evaluated model outputs through iterative experimentation to assess accuracy, relevance, and consistency.',
      'Improved model alignment through systematic evaluation, prompt refinement, and fine-tuning techniques.',
    ],
    tags: ['Language Models', 'Fine-Tuning', 'Model Evaluation', 'Prompt Engineering', 'Medical AI'],
  },
  {
    id: 'amdox',
    company: 'AMDOX TECHNOLOGIES',
    position: 'Data Science Intern',
    duration: 'June 2026 – August 2026',
    responsibilities: [
      'Developed an end-to-end retail intelligence platform called NeuralRetail AI.',
      'Implemented XGBoost-based customer churn prediction.',
      'Applied RFM (Recency, Frequency, Monetary) analysis for customer segmentation.',
      'Integrated Prophet-based time-series forecasting to predict future sales trends.',
      'Developed analytical dashboards to visualize customer behavior, sales performance, and inventory forecasts.',
    ],
    tags: ['NeuralRetail AI', 'XGBoost', 'RFM Segmentation', 'Prophet', 'Predictive Analytics'],
  },
];

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location?: string;
}

export const EDUCATION: EducationItem[] = [
  {
    id: 'xim-university',
    institution: 'XIM University',
    degree: 'B.Tech in Computer Science (Hons)',
    period: '2024 – 2028',
  },
];

export interface AchievementItem {
  id: string;
  title: string;
  event: string;
  year: string;
  description: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ieee-ideathon-2025',
    title: 'Finalist – IEEE Day Ideathon 2025',
    event: 'IEEE Day Ideathon',
    year: '2025',
    description:
      'Recognized as a finalist for designing and presenting an innovative technical solution during the IEEE Day Ideathon 2025.',
  },
];

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year?: string;
  /** Optional editable certificate URL (leave empty until a verified URL is added) */
  certificateUrl?: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'oci-genai-2025',
    title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
    issuer: 'Oracle',
    year: '2025',
    certificateUrl: '',
  },
  {
    id: 'oci-datascience-2025',
    title: 'Oracle Cloud Infrastructure 2025 Certified Data Science Professional',
    issuer: 'Oracle',
    year: '2025',
    certificateUrl: '',
  },
  {
    id: 'codewithharry-ds',
    title: 'Data Science Course by CodeWithHarry',
    issuer: 'CodeWithHarry',
    certificateUrl: '',
  },
];
