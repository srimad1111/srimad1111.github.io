export interface ProfileConfig {
  brandName: string;
  fullName: string;
  headline: string;
  professionalTitle: string;
  heroDescription: string;
  email: string;
  phone: string;
  githubUrl: string;
  /** Replace with your LinkedIn profile URL when ready (e.g. 'https://www.linkedin.com/in/your-handle') */
  linkedinUrl: string;
  /** Optional path to your portrait image (e.g. '/images/srimad.jpg'). Keep empty to display the editorial monogram placeholder. */
  profileImageUrl: string;
  about: {
    heading: string;
    paragraphs: string[];
    details: {
      label: string;
      value: string;
    }[];
  };
  contact: {
    heading: string;
    description: string;
  };
}

export const PROFILE: ProfileConfig = {
  brandName: 'SRIMAD.',
  fullName: 'Srimad Snehashis',
  headline: "Hi, I'm Srimad Snehashis.",
  professionalTitle: 'AI/ML Engineer | Generative AI | Data Science',
  heroDescription:
    'I build intelligent systems and AI-powered applications that turn complex ideas into practical solutions. Passionate about Machine Learning, Generative AI, and developing technology that makes a difference.',
  email: 'srimadsnehashis@gmail.com',
  phone: '+91 9855387275',
  githubUrl: 'https://github.com/srimad1111',
  // Editable placeholder: replace with your actual LinkedIn profile URL
  linkedinUrl: '',
  // Editable placeholder: set a local image path in /public or an external URL to replace the placeholder frame
  profileImageUrl: '',
  about: {
    heading: 'A Little About Me.',
    paragraphs: [
      "I'm a Computer Science student at XIM University with a strong interest in Artificial Intelligence, Machine Learning, Generative AI, and Data Science.",
      'I enjoy building intelligent applications, experimenting with machine learning models, and developing solutions to real-world problems.',
      "Through internships and independent projects, I've explored language models, retrieval-augmented generation, predictive analytics, optimization algorithms, and full-stack application development.",
      "I'm continuously learning and looking forward to building meaningful technology.",
    ],
    details: [
      { label: 'University', value: 'XIM University' },
      { label: 'Degree', value: 'B.Tech Computer Science (Hons)' },
      { label: 'Graduation', value: '2028' },
      { label: 'Focus', value: 'AI/ML, Generative AI, Data Science' },
    ],
  },
  contact: {
    heading: "Let's Build Something Intelligent.",
    description:
      "I'm always interested in connecting with people, exploring new opportunities, and building meaningful technology. Feel free to reach out.",
  },
};

export interface NavItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];
