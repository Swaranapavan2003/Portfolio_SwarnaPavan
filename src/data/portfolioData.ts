export interface NavItem {
  id: string;
  label: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'cyan' | 'blue' | 'violet' | 'emerald';
  skills: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  statusBadge: string;
  duration: string;
  location: string;
  summary: string;
  responsibilities: string[];
  stack: string[];
}

export interface ArchitectureNode {
  id: string;
  label: string;
  role: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  technologies: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
  features: string[];
  architectureType: 'multi-agent' | 'rag' | 'ml-classifier';
  architectureSteps: ArchitectureNode[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: string;
  description: string;
  certificateUrl?: string | null;
}

export const RESUME_FILENAME = 'Swarna_Pavan_AI_ML_Engineer_Resume.pdf';
export const RESUME_PATH = `./${RESUME_FILENAME}`;

export const PERSONAL_INFO = {
  name: 'Swarna Pavan',
  roleTitle: 'AI/ML Engineer | Generative AI | Agentic AI',
  availability: 'Open to AI/ML Opportunities',
  qualification: '2025 B.Tech Information Technology Graduate | Fresher',
  location: 'Hyderabad, Telangana, India',
  shortLocation: 'Hyderabad, India',
  email: 'swaranapavan2003@gmail.com',
  phone: '+91 6304991035',
  phoneHref: 'tel:+916304991035',
  linkedin: 'https://linkedin.com/in/swarna-pavan-665a4127b',
  github: 'https://github.com/Swaranapavan2003',
  heroHeading: 'AI/ML Engineer',
  heroIntro:
    "I'm an aspiring AI/ML Engineer with completed internship experience at Arah Infotech. I have hands-on experience developing AI applications using Python, Machine Learning, Generative AI, LLMs, RAG and Agentic AI technologies.",
  heroHighlights: [
    'Python',
    'Machine Learning',
    'Generative AI',
    'LLMs',
    'RAG',
    'LangGraph',
    'MCP',
    'FastAPI',
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_SECTION = {
  eyebrow: 'ABOUT ME',
  heading: 'Turning AI concepts into practical applications.',
  subheading: 'A little about me',
  paragraphs: [
    "I'm a 2025 Information Technology graduate with a strong interest in Artificial Intelligence and Machine Learning. I enjoy turning ideas into practical applications using Python, machine learning and modern Generative AI technologies.",
    'During my AI/ML internship at Arah Infotech, I gained hands-on experience working on an AI-powered adaptive interviewing platform. I worked with FastAPI, WebSockets and LLM integrations, gaining practical exposure to building interactive AI applications.',
    'I have also developed projects such as TripMate AI, a multi-agent travel planning system built with LangGraph and MCP, and a retrieval-based question-answering assistant. These projects have helped me explore LLM orchestration, RAG pipelines and AI agent workflows.',
    "I'm continuously learning and looking for opportunities to contribute to real-world AI/ML and Generative AI projects.",
  ],
  focusAreas: [
    {
      title: 'Generative AI Applications',
      description: 'LLM-powered applications and RAG systems.',
    },
    {
      title: 'Agentic AI Systems',
      description: 'Multi-agent workflows using LangGraph and MCP.',
    },
    {
      title: 'AI Backend Development',
      description: 'Python, FastAPI and WebSocket-based applications.',
    },
    {
      title: 'Machine Learning & NLP',
      description: 'Supervised modeling, feature engineering, TF-IDF and evaluation.',
    },
    {
      title: 'Speech & Vision Integrations',
      description: 'Groq Whisper speech processing and WebRTC interview monitoring.',
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ml',
    title: 'Machine Learning',
    subtitle: 'Classical modeling & validation',
    accent: 'blue',
    skills: [
      'Supervised Learning',
      'Unsupervised Learning',
      'Classification',
      'Regression',
      'Feature Engineering',
      'Feature Scaling',
      'Model Evaluation',
      'Cross-Validation',
      'Hyperparameter Tuning',
    ],
  },
  {
    id: 'genai',
    title: 'Generative AI',
    subtitle: 'LLMs, retrieval & tool protocols',
    accent: 'cyan',
    skills: [
      'LLMs',
      'Prompt Engineering',
      'RAG',
      'MCP',
      'LLM API Integration',
      'Embeddings',
      'Semantic Search',
      'Text Chunking',
    ],
  },
  {
    id: 'dl-nlp',
    title: 'Deep Learning & NLP',
    subtitle: 'Representation & language processing',
    accent: 'violet',
    skills: [
      'Neural Networks',
      'Transformers',
      'NLP',
      'Text Preprocessing',
      'Tokenization',
      'Text Classification',
    ],
  },
  {
    id: 'programming-backend',
    title: 'Programming & Backend',
    subtitle: 'Core languages, databases & AI APIs',
    accent: 'cyan',
    skills: ['Python', 'SQL', 'FastAPI', 'WebSockets', 'Streamlit'],
  },
  {
    id: 'libraries',
    title: 'Libraries & Data',
    subtitle: 'Numerical & tabular ML ecosystem',
    accent: 'emerald',
    skills: ['NumPy', 'Pandas', 'Scikit-learn'],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Development & experimentation workflow',
    accent: 'violet',
    skills: ['Git', 'GitHub', 'Jupyter Notebook', 'VS Code'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Arah Infotech Pvt. Ltd.',
    role: 'AI/ML Engineer Intern',
    statusBadge: 'Completed Internship',
    duration: 'June 2026 – September 2026',
    location: 'Hyderabad, India',
    summary:
      'Contributed to the AI engineering workflows of an adaptive AI interviewing platform, focusing on real-time LLM question generation, multi-dimensional response evaluation, speech integration, and resilient fallback scoring.',
    responsibilities: [
      'Developed an adaptive AI interviewing engine using FastAPI, WebSockets, OpenRouter and Hugging Face to generate technical, behavioral and case-study questions using candidate responses, resumes and job descriptions.',
      'Implemented transcript evaluation across content, relevance, technical depth, clarity and confidence.',
      'Built rule-based fallback scoring and question generation using keyword frequency and response length to handle API or network failures.',
      'Integrated Groq and Whisper speech-processing capabilities for conversational AI avatars and optimized WebSocket streaming.',
      'Implemented interview-monitoring features using WebRTC and browser-based computer vision to flag face movement, tab switching and background noise.',
    ],
    stack: [
      'FastAPI',
      'WebSockets',
      'OpenRouter',
      'Hugging Face',
      'Groq',
      'Whisper',
      'WebRTC',
      'Computer Vision',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tripmate-ai',
    title: 'TripMate AI – Multi-Agent AI Travel Planner',
    category: 'Agentic AI · Multi-Agent Orchestration',
    tagline: 'Supervisor-led 5-agent LangGraph travel system with MCP integrations & Human-in-the-Loop',
    description:
      'Developed a supervisor-based multi-agent AI travel planning system using LangGraph to coordinate five specialized agents for flight, hotel, weather, budget and itinerary planning.',
    technologies: [
      'Python',
      'LangGraph',
      'LangChain',
      'MCP',
      'Groq',
      'FastAPI',
      'Docker',
    ],
    githubUrl: 'https://github.com/Swaranapavan2003/TripMate-Multi-Agent-AI-project',
    liveDemoUrl: 'https://tripmate-multi-agent-ai-project.onrender.com',
    features: [
      'Supervisor-based multi-agent architecture',
      'Five specialized AI agents',
      'MCP server integrations',
      'AviationStack flight information integration',
      'Tavily hotel information integration',
      'Custom Weather MCP server',
      'LLM-powered workflows using Groq and LangChain',
      'Input guardrails',
      'Human-in-the-Loop approval and itinerary revisions',
      'FastAPI backend',
      'Interactive web interface',
      'PDF itinerary export',
      'Docker configuration',
    ],
    architectureType: 'multi-agent',
    architectureSteps: [
      {
        id: 'input',
        label: 'User Input',
        role: 'Validated Request',
        detail: 'Destination, dates, preferences & budget pass through input guardrails.',
      },
      {
        id: 'supervisor',
        label: 'Supervisor Agent',
        role: 'LangGraph Orchestrator',
        detail: 'Routes tasks across five specialized agents and manages Human-in-the-Loop revisions.',
      },
      {
        id: 'flight',
        label: 'Flight Agent',
        role: 'AviationStack Tool',
        detail: 'Retrieves flight options and schedules via AviationStack integration.',
      },
      {
        id: 'hotel',
        label: 'Hotel Agent',
        role: 'Tavily Search',
        detail: 'Finds relevant stay options using Tavily hotel information retrieval.',
      },
      {
        id: 'weather',
        label: 'Weather Agent',
        role: 'Custom Weather MCP',
        detail: 'Queries a custom Weather MCP server for destination forecast context.',
      },
      {
        id: 'budget',
        label: 'Budget Agent',
        role: 'Cost Synthesizer',
        detail: 'Aggregates travel costs and aligns recommendations with budget constraints.',
      },
      {
        id: 'itinerary',
        label: 'Itinerary Agent',
        role: 'Plan Composer',
        detail: 'Compiles day-by-day plans ready for interactive review & PDF export.',
      },
      {
        id: 'output',
        label: 'Final Travel Plan',
        role: 'FastAPI + PDF Export',
        detail: 'Approved itinerary delivered via web interface with downloadable PDF.',
      },
    ],
  },
  {
    id: 'rag-health-qa',
    title: "RAG Q&A Assistant – India's Health Transformation",
    category: 'Generative AI · Retrieval-Augmented Generation',
    tagline: 'Topic-segmented semantic retrieval & grounded LLM synthesis with citation scoring',
    description:
      'Built a retrieval-based question-answering prototype over a government health-policy document, using topic-based document segmentation and semantic retrieval techniques.',
    technologies: [
      'Python',
      'Scikit-learn',
      'TF-IDF',
      'Truncated SVD',
      'Cosine Similarity',
      'Groq API',
    ],
    githubUrl: 'https://github.com/Swaranapavan2003/rag-health-qa',
    liveDemoUrl: null,
    features: [
      'Document segmentation into 19 topic-based sections',
      'TF-IDF with unigram and bigram features',
      'Truncated SVD',
      'Cosine similarity-based retrieval',
      'Groq Llama 3.3 70B integration',
      'Sentence-extraction fallback',
      'Source-section citations',
      'Similarity scores',
      'Responses intended to remain grounded in the supplied document',
    ],
    architectureType: 'rag',
    architectureSteps: [
      {
        id: 'doc',
        label: 'Policy Document',
        role: '19 Topic Sections',
        detail: "Segmented India's Health Transformation policy text into 19 topic-based sections.",
      },
      {
        id: 'vector',
        label: 'TF-IDF + SVD',
        role: 'Semantic Vectors',
        detail: 'Extracts unigram & bigram TF-IDF features reduced via Truncated SVD.',
      },
      {
        id: 'retrieve',
        label: 'Cosine Retrieval',
        role: 'Ranked Context',
        detail: 'Matches user queries to top document sections with similarity scores.',
      },
      {
        id: 'llm',
        label: 'Groq Llama 3.3 70B',
        role: 'Grounded Synthesis',
        detail: 'Generates grounded answers with source-section citations and sentence-extraction fallback.',
      },
    ],
  },
  {
    id: 'diabetes-prediction',
    title: 'Diabetes Prediction System',
    category: 'Machine Learning · Classification Pipeline',
    tagline: 'SMOTE-balanced SVM classifier deployed through an interactive Streamlit app',
    description:
      'Developed a machine learning-based diabetes prediction application using a Support Vector Machine classifier and deployed it through a Streamlit interface.',
    technologies: ['Python', 'Scikit-learn', 'SVM', 'Streamlit'],
    githubUrl: 'https://github.com/Swaranapavan2003/public_ml_web_app',
    liveDemoUrl: 'https://publicmlwebapp-jpzp2kjmwaqneumvstsajs.streamlit.app/',
    features: [
      'Pima Indians Diabetes dataset',
      '768 records and 8 input features',
      'Missing-value handling',
      'Feature normalization',
      'SMOTE',
      'Classifier comparison using precision and recall',
      'Reported 87% accuracy on a held-out test set',
      'Interactive Streamlit prediction interface',
    ],
    architectureType: 'ml-classifier',
    architectureSteps: [
      {
        id: 'dataset',
        label: 'Pima Dataset',
        role: '768 × 8 Features',
        detail: '768 patient records with 8 diagnostic input features and missing-value handling.',
      },
      {
        id: 'preprocess',
        label: 'Scale + SMOTE',
        role: 'Balanced Features',
        detail: 'Applies feature normalization and SMOTE class balancing prior to training.',
      },
      {
        id: 'svm',
        label: 'SVM Classifier',
        role: '87% Held-Out Test',
        detail: 'Selected after precision/recall comparison across candidate classifiers.',
      },
      {
        id: 'ui',
        label: 'Streamlit UI',
        role: 'Interactive App',
        detail: 'Provides real-time educational inference from user-entered feature values.',
      },
    ],
  },
];

export const EDUCATION = {
  institution: 'Sri Venkateswara College of Engineering and Technology',
  location: 'Chittoor, Andhra Pradesh',
  degree: 'Bachelor of Technology – Information Technology',
  duration: '2021 – 2025',
  cgpa: '8.54 / 10',
  focusAreas: [
    'Data Structures & Algorithms',
    'Database Management Systems',
    'Machine Learning & Python Programming',
    'Software Engineering',
  ],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'AI/ML Engineer',
    issuer: 'Arah Infotech Pvt. Ltd.',
    category: 'Industry Internship Certification',
    description:
      'Recognized for completing AI/ML engineering internship work on LLM-driven adaptive interviewing, FastAPI WebSocket streaming, and fallback evaluation pipelines.',
    certificateUrl:
      'https://drive.google.com/file/d/19GNhMgwhbwDzIiRkLHrxrBAEU6bpSwZ9/view',
  },
  {
    title: 'Python Programming Internship',
    issuer: 'MotionCut',
    category: 'Programming Internship',
    description:
      'Completed practical Python programming tasks focused on clean modular code, problem solving, and application development.',
    certificateUrl:
      'https://drive.google.com/file/d/1d7h4zzB_2pRk8U8B3hsb8zuE2P_mNwvG/view',
  },
  {
    title: 'AI/ML Virtual Internship',
    issuer: 'CODEX INTERN',
    category: 'AI/ML Foundations',
    description:
      'Completed supervised machine learning workflows covering data preprocessing, model training, and evaluation.',
    certificateUrl:
      'https://drive.google.com/file/d/1lxk-KMN87oJeXkKkIwC5xWiZ48JEe6Zf/view',
  },
];
