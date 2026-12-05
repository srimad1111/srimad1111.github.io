export type ProjectFilterCategory =
  | 'All'
  | 'Generative AI'
  | 'AI/ML'
  | 'Data Science'
  | 'Full Stack';

export type ProjectLayoutVariant = 'large' | 'featured';

export type ProjectPreviewId =
  | 'nexadesk-rag'
  | 'otto'
  | 'neural-retail'
  | 'portfolio-optimizer'
  | 'personal-finance-slm'
  | 'investify-ai'
  | 'medgemma-medical-ai';

export interface ProjectStackGroup {
  group: string;
  items: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
  note?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  categoryLabel: string;
  filterCategories: Exclude<ProjectFilterCategory, 'All'>[];
  layout: ProjectLayoutVariant;
  isFlagship?: boolean;
  flagshipLabel?: string;
  /** Cover photo path under /public/images/projects/ (e.g. '/images/projects/nexadesk-rag.png') */
  coverImage?: string;
  coverImageAlt?: string;
  /** Optional walkthrough video path under /public/videos/ (e.g. '/videos/medical-ai.mp4') */
  videoUrl?: string;
  description: string;
  features: string[];
  techStack: string[];
  groupedTechStack?: ProjectStackGroup[];
  metrics?: ProjectMetric[];
  metricsDisclaimer?: string;
  /** Real GitHub repository URL, or leave empty string to use the editable placeholder fallback */
  githubUrl: string;
  githubIsPlaceholder?: boolean;
  /** Optional live demo URL; leave empty string if not deployed */
  liveDemoUrl?: string;
  liveDemoEnabled?: boolean;
  previewId: ProjectPreviewId;
}

export const PROJECT_FILTERS: ProjectFilterCategory[] = [
  'All',
  'Generative AI',
  'AI/ML',
  'Data Science',
  'Full Stack',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'nexadesk-rag',
    number: '01',
    title: 'NexaDesk-RAG',
    categoryLabel: 'Generative AI | RAG | NLP',
    filterCategories: ['Generative AI', 'AI/ML', 'Full Stack'],
    layout: 'large',
    // Save image to public/images/projects/nexadesk-rag.png and set '/images/projects/nexadesk-rag.png'
    coverImage: '',
    coverImageAlt: 'NexaDesk-RAG cover preview',
    description:
      'NexaDesk-RAG is an AI-powered customer support system that answers technical enquiries using company documentation across multiple software versions. It combines version-aware retrieval, hybrid search, and local LLM inference to generate accurate, context-grounded responses with verifiable citations.',
    features: [
      'Version-aware document ingestion and retrieval',
      'Hybrid search using BM25 and ChromaDB',
      'Reciprocal Rank Fusion for retrieval ranking',
      'Query rewriting',
      'Local inference using Ollama and Qwen 3.5 4B',
      'Grounded answers with document citations',
      'Confidence-based abstention for unsupported questions',
      'Support for multiple documentation versions',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'React',
      'ChromaDB',
      'BM25',
      'Ollama',
      'Qwen 3.5 4B',
      'NLP',
    ],
    githubUrl: 'https://github.com/srimad1111/RAG-Based-Enquiry-System',
    previewId: 'nexadesk-rag',
  },
  {
    id: 'otto',
    number: '02',
    title: 'Otto',
    categoryLabel: 'Generative AI | Browser Extension | Privacy',
    filterCategories: ['Generative AI', 'Full Stack'],
    layout: 'large',
    // Save image to public/images/projects/otto.png and set '/images/projects/otto.png'
    coverImage: '/images/projects/otto-cover.jpg',
    coverImageAlt: 'Otto Terms and Conditions analyzer landing page cover preview',
    description:
      'Otto is an AI-powered Chrome extension that helps users understand lengthy Terms & Conditions and Privacy Policies. It uses Google Gemini to identify potential risks, detect dark patterns, highlight suspicious clauses, and generate easy-to-understand summaries.',
    features: [
      'AI-powered document analysis',
      'Terms & Conditions analysis',
      'Privacy Policy analysis',
      'Dark pattern detection',
      'Identification of suspicious clauses',
      'Easy-to-understand summaries',
      'Risk assessment reports',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Fastify',
      'Google Gemini API',
      'Zod',
      'Docker',
    ],
    githubUrl: 'https://github.com/srimad1111/otto',
    previewId: 'otto',
  },
  {
    id: 'neural-retail-ai',
    number: '03',
    title: 'NeuralRetail AI',
    categoryLabel: 'Data Science | Machine Learning | Predictive Analytics',
    filterCategories: ['AI/ML', 'Data Science'],
    layout: 'featured',
    // Save image to public/images/projects/neural-retail-ai.png and set '/images/projects/neural-retail-ai.png'
    coverImage: '',
    coverImageAlt: 'NeuralRetail AI analytics cover preview',
    description:
      'An end-to-end retail intelligence platform integrating machine learning and predictive analytics to provide insights into sales, inventory, and customer behavior.',
    features: [
      'Customer churn prediction using XGBoost',
      'RFM-based customer segmentation',
      'Sales forecasting using Prophet',
      'Inventory planning',
      'Customer analytics dashboards',
      'Sales performance visualization',
    ],
    techStack: ['Python', 'Streamlit', 'Scikit-learn', 'XGBoost', 'Prophet'],
    // Editable placeholder: set your repository URL and live demo URL when published
    githubUrl: '',
    githubIsPlaceholder: true,
    liveDemoUrl: '',
    liveDemoEnabled: true,
    previewId: 'neural-retail',
  },
  {
    id: 'hybrid-portfolio-optimizer',
    number: '04',
    title: 'Hybrid Portfolio Optimizer',
    categoryLabel: 'Optimization Algorithms | FinTech | Full-Stack Development',
    filterCategories: ['AI/ML', 'Data Science', 'Full Stack'],
    layout: 'featured',
    // Save image to public/images/projects/hybrid-portfolio-optimizer.png and set '/images/projects/hybrid-portfolio-optimizer.png'
    coverImage: '',
    coverImageAlt: 'Hybrid Portfolio Optimizer cover preview',
    description:
      'A hybrid Genetic Algorithm–Particle Swarm Optimization framework for constrained portfolio allocation using Markowitz mean-variance optimization.',
    features: [
      'Hybrid GA-PSO optimization',
      'Markowitz mean-variance optimization',
      'Sector diversification constraints',
      'Transaction-cost constraints',
      'Cardinality constraints',
      'Modular optimization framework',
      'REST APIs and interactive dashboard',
    ],
    techStack: ['Python', 'NumPy', 'Pandas', 'FastAPI', 'React.js', 'Pytest'],
    metrics: [
      { label: 'Out-of-Sample CAGR', value: '22.42%', note: '2021–2026 Backtest' },
      { label: 'Sharpe Ratio', value: '1.48', note: 'Historical Backtest' },
      { label: 'Test Suite', value: '199 / 199', note: 'Unit & Integration Passing' },
    ],
    metricsDisclaimer:
      'Historical backtesting results (2021–2026); past performance does not guarantee future returns.',
    // Editable placeholder: set your repository URL when published
    githubUrl: '',
    githubIsPlaceholder: true,
    previewId: 'portfolio-optimizer',
  },
  {
    id: 'personal-finance-slm',
    number: '05',
    title: 'Personal Finance SLM',
    categoryLabel: 'Small Language Models | Generative AI | FinTech | Mobile AI',
    filterCategories: ['Generative AI', 'AI/ML', 'Full Stack'],
    layout: 'large',
    isFlagship: true,
    flagshipLabel: 'Flagship Project',
    // Save image to public/images/projects/personal-finance-slm.png and set '/images/projects/personal-finance-slm.png'
    coverImage: '',
    coverImageAlt: 'Personal Finance SLM mobile application cover preview',
    description:
      'An offline-first personal finance assistant powered by a fine-tuned Gemma 3 1B Small Language Model (SLM), designed specifically for the Indian financial ecosystem. It enables intelligent transaction categorization, expense tracking, budgeting, and financial analytics through private, on-device AI inference.',
    features: [
      'Fine-tuned Gemma 3 1B Small Language Model',
      'Intelligent financial transaction categorization',
      'Expense and income tracking',
      'Budget management and financial analytics',
      'UPI, NEFT, and IMPS transaction support',
      'SIP, mutual fund, EMI, and recurring expense tracking',
      'Offline AI inference using llama.cpp',
      'Local SQLite financial data storage',
      'Privacy-focused, offline-first architecture',
    ],
    techStack: [
      'React Native',
      'Expo',
      'TypeScript',
      'Gemma 3 1B',
      'PyTorch',
      'Hugging Face Transformers',
      'PEFT',
      'LoRA',
      'QLoRA',
      'llama.cpp',
      'GGUF',
      'SQLite',
      'Pandas',
      'NumPy',
      'Scikit-learn',
    ],
    groupedTechStack: [
      { group: 'Mobile', items: ['React Native', 'Expo', 'TypeScript'] },
      { group: 'AI / ML', items: ['Gemma 3 1B', 'PyTorch', 'Hugging Face Transformers', 'PEFT'] },
      { group: 'Fine-Tuning', items: ['LoRA', 'QLoRA'] },
      { group: 'Inference', items: ['llama.cpp', 'GGUF'] },
      { group: 'Database', items: ['SQLite'] },
      { group: 'Data Processing', items: ['Pandas', 'NumPy', 'Scikit-learn'] },
    ],
    githubUrl: 'https://github.com/srimad1111/Personal-Finance-SLM',
    previewId: 'personal-finance-slm',
  },
  {
    id: 'investify-ai',
    number: '06',
    title: 'Investify AI',
    categoryLabel: 'Generative AI | FinTech | Full Stack',
    filterCategories: ['Generative AI', 'AI/ML', 'Full Stack'],
    layout: 'featured',
    // Save image to public/images/projects/investify-ai.png and set '/images/projects/investify-ai.png'
    coverImage: '',
    coverImageAlt: 'Investify AI Indian stock trading and analysis platform cover preview',
    description:
      'Investify AI is an AI-powered Indian stock trading and analysis platform offering real-time NSE/BSE market tracking, paper trading with ₹10,00,000 virtual capital, interactive candlestick charts, AI-driven stock analysis using Groq (Llama 3), and automated real-time news sentiment scoring.',
    features: [
      'Real-time NSE/BSE tracking for NIFTY 50, SENSEX, and major stocks',
      'Paper trading simulator with ₹10,00,000 virtual capital',
      'Interactive candlestick charts powered by lightweight-charts',
      'Context-aware AI Assistant powered by Groq (Llama 3)',
      'Real-time Google News RSS sentiment scanner with Bullish/Bearish scoring',
      'WebSocket streaming backend deployed on Google Cloud Run',
    ],
    techStack: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Zustand',
      'FastAPI',
      'WebSocket',
      'yfinance',
      'Groq (Llama 3)',
      'Feedparser',
      'Docker',
      'Google Cloud Run',
    ],
    githubUrl: 'https://github.com/srimad1111/investify',
    liveDemoUrl: 'https://investify-frontend-112040644736.us-central1.run.app',
    liveDemoEnabled: true,
    previewId: 'investify-ai',
  },
  {
    id: 'medgemma-medical-ai',
    number: '07',
    title: 'MedGemma Multi-Modal Medical AI Platform',
    categoryLabel: 'Generative AI | Healthcare AI | Multi-Modal',
    filterCategories: ['Generative AI', 'AI/ML', 'Full Stack'],
    layout: 'large',
    coverImage: '',
    coverImageAlt: 'MedGemma Multi-Modal Medical AI Platform cover preview',
    videoUrl: '/videos/medical-ai.mp4',
    description:
      'Built an end-to-end multi-modal medical analysis web application designed to assist with screening and clinical documentation across imaging and text workflows. The platform integrates fine-tuned MedGemma (google/medgemma-4b-it) vision-language adapters, a YOLO-based panoramic dental detector, and AI4Bharat IndicTrans2 neural translation behind a custom dark-themed Streamlit interface connected to GPU-backed FastAPI inference microservices and MongoDB audit telemetry.',
    metricsDisclaimer:
      'Built as a clinical research and educational decision-support prototype, not a standalone medical diagnostic device.',
    features: [
      '2D Radiology (Chest X-Ray): Thoracic abnormality identification and clinical correlation (medgemma-chest-xray-lora)',
      '3D Radiology (Brain MRI): Axial/coronal intracranial evaluation (medgemma-brain-mri-lora)',
      'Dermatology: Skin-lesion classification with patient age, sex, and lesion-location context (medgemma-dermatology-lora)',
      'Ophthalmology: Retinal fundus evaluation (Unsloth FastVisionModel)',
      'Dental AI: Panoramic X-ray detection with dynamic bounding boxes and bilingual labels (dental-panoramic-detector)',
      'EHR & Clinical Text: Converts clinical narratives or .txt intake notes into structured SOAP notes (medgemma-4b-medical-notes)',
      'Full-App English ↔ Hindi localization via AI4Bharat IndicTrans2 (indictrans2-en-indic-dist-200M) with medical terminology normalization',
      'Embedded Web Speech (speechSynthesis) voice readout (Speak / Pause / Resume / Stop) across all 6 modules in English and Hindi',
      'Automated multi-page A4 hospital PDF reports via ReportLab with annotated scan images and metadata',
      'MongoDB telemetry & audit history with search/filter pagination, archived PDF downloads, and a Clinical AI Triage Assistant',
    ],
    techStack: [
      'Python',
      'Streamlit',
      'PyTorch',
      'Hugging Face Transformers',
      'PEFT (LoRA)',
      'google/medgemma-4b-it',
      'Unsloth FastVisionModel',
      'YOLO Panoramic Dental Detector',
      'AI4Bharat IndicTrans2',
      'FastAPI',
      'MongoDB (pymongo)',
      'ReportLab',
      'OpenCV',
      'Pillow',
      'Web Speech API',
    ],
    groupedTechStack: [
      { group: 'Frontend & UI', items: ['Python', 'Streamlit', 'Custom CSS', 'HTML/JS (speechSynthesis)'] },
      {
        group: 'AI / ML & Vision',
        items: [
          'PyTorch',
          'Hugging Face transformers',
          'PEFT (LoRA)',
          'google/medgemma-4b-it',
          'Unsloth FastVisionModel',
          'YOLO Panoramic Dental Detector',
        ],
      },
      {
        group: 'NLP & Translation',
        items: ['AI4Bharat indictrans2-en-indic-dist-200M', 'Custom medical glossary normalization'],
      },
      { group: 'Backend & APIs', items: ['FastAPI', 'REST (requests)', 'ngrok tunneling'] },
      { group: 'Database & Reporting', items: ['MongoDB (pymongo)', 'ReportLab (PDF)', 'Pillow / OpenCV'] },
    ],
    // Editable placeholder: set your repository URL when published
    githubUrl: '',
    githubIsPlaceholder: true,
    previewId: 'medgemma-medical-ai',
  },
];
