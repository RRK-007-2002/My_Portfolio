export const personalInfo = {
  name: "Ravi Raushan Kumar",
  shortName: "",
  role: "NLP Researcher & AI/ML Engineer",
  email: "raviraushankr45@gmail.com",
  github: "https://github.com/RRK-007-2002",
  linkedin: "https://www.linkedin.com/in/ravi-raushan-kumar-6202507390rrk/",
  location: "India",
  resume: "/Ravi_Raushan_Kumar_Resume.pdf",
  summary:
    "I build research-grounded AI systems in NLP, computer vision and Generative AI, with a focus on careful evaluation and real-world deployment.",
};

export const stats = [
  // { label: "Fewer database queries", value: "98%" },
  // { label: "Day-1 forecast R²", value: "0.8185" },
  // { label: "Sentiment accuracy", value: "88%" },
];

export const skillGroups = [
  {
    title: "AI & machine learning",
    eyebrow: "Model",
    items: ["PyTorch", "TensorFlow", "Keras", "Scikit-learn", "NLP", "Deep Learning"],
  },
  {
    title: "Agents & retrieval",
    eyebrow: "Reason",
    items: ["LangGraph", "LangChain", "LangSmith", "Qdrant", "Ollama", "MCP"],
  },
  {
    title: "Data & research",
    eyebrow: "Evaluate",
    items: ["Python", "SQL", "Statistical Modeling", "PLS-SEM", "Time Series", "Data Storytelling"],
  },
  {
    title: "Production systems",
    eyebrow: "Ship",
    items: ["AWS", "Docker", "MLflow", "DVC", "GitHub Actions", "REST APIs", "Django"],
  },
];

export const projects = [
  {
    title: "RRK Voice Bot",
    kicker: "AI-powered voice and text assistant with agentic workflows and RAG",
    description:
      "Built an AI-powered conversational assistant using GPT-4o Mini and LangGraph, enabling voice and text interactions through agentic workflows, tool integration, and context-aware responses.",
    category: "Generative AI + Agentic AI",
    techStack: [
      "Python",
      "GPT-4o Mini",
      "LangGraph",
      "LangChain",
      "ChromaDB",
      "OpenAI Embeddings",
      "Whisper",
      "FastAPI",
    ],
    highlights: [
      "Implemented LangGraph-based ReAct agent workflows and tool integration",
      "Built RAG pipelines using embeddings and ChromaDB",
      "Integrated Whisper for speech-to-text and text-to-speech for voice interaction",
      "Deployed FastAPI backend on Render",
    ],
    detail:
      "Developed an end-to-end conversational AI system combining LLMs, agentic orchestration, vector-based document retrieval, and speech processing to support interactive voice and text conversations.",
    github: "https://github.com/RRK-007-2002",
    image: "/Voice_bot.jpg",
  },
  {
    title: "Biomedical Image Classification Using Deep CNN",
    kicker: "Medical image classification using transfer learning and DenseNet169",
    description:
      "Developed a deep learning-based biomedical image classification system using DenseNet169 and transfer learning to classify 48,000+ biomedical images with strong predictive performance.",
    category: "Deep Learning + Computer Vision",
    techStack: [
      "Python",
      "PyTorch",
      "DenseNet169",
      "CNN",
      "Transfer Learning",
      "Data Augmentation",
      "Scikit-learn",
    ],
    highlights: [
      "Achieved 99% F1-score on 48,000+ biomedical images",
      "Outperformed ResNet50 and VGG16 by 5% F1-score",
      "Applied stratified sampling and data augmentation",
      "Improved generalization using dropout and early stopping",
      "Performed confusion-matrix-based error analysis",
    ],
    
    github: "https://github.com/RRK-007-2002",
    image: "/Biomedical_Forgery.png",
  },
  {
    title: "Credit Card Fraud Detection Using Machine Learning",
    kicker: "Imbalanced classification with ensemble learning and an interactive dashboard",
    category: "Machine Learning + FinTech",
    techStack: [
      "Python",
      "Scikit-learn",
      "XGBoost",
      "Random Forest",
      "SMOTE",
      "GridSearchCV",
      "Streamlit",
      "Pandas",
      "NumPy",
    ],
    highlights: [
      "Achieved 96% ROC-AUC",
      "Achieved 91% precision, 88% recall, and 89% F1-score",
      "Handled class imbalance using SMOTE",
      "Optimized models using GridSearchCV and cross-validation",
      "Built an interactive Streamlit dashboard with confusion matrices and ROC curves",
    ],
    detail:
      "Automated preprocessing using Scikit-learn Pipelines and ColumnTransformer, applied SMOTE for class imbalance, and performed model optimization and evaluation. Developed a Streamlit dashboard for visualizing classification performance.",
    github: "https://github.com/RRK-007-2002",
    image: "/Credit_Card.png",
  },
];
export const research = {
  title: "TriFusion-X",
  subtitle:
    "A Multimodal Framework for Robust AI-Generated Text Detection Using Statistical, Semantic, and Stylometric Signals",
  status: "Presented at the ANRF-Sponsored 14th International Conference on Intelligent Systems and Embedded Design (ISED)",
  abstract:
    "Proposed a multimodal machine learning framework for distinguishing AI-generated text from human-written text by integrating BERT-based semantic embeddings, GPT-2 perplexity scores, and stylometric features. Evaluated cross-domain generalization using MAGE and HC3 datasets, with feature selection and MLP-based classification to improve detection robustness.",
  methods: [
    "BERT-based Semantic Embeddings",
    "GPT-2 Perplexity Analysis",
    "Stylometric Feature Extraction",
    "Feature Selection using Random Forest",
    "Multilayer Perceptron (MLP)",
    "Cross-Domain Evaluation",
  ],
};

export const experience = [
  {
    company: "CMS",
    role: "AI & Robotics Instructor",
    location: "India",
    period: "Oct 2026 — Present",
    description:
      "Delivering practical, project-based learning experiences in Artificial Intelligence, Robotics, and Programming, helping students develop computational thinking and problem-solving skills.",
    achievements: [
      "Conduct hands-on AI, robotics, and coding sessions for students",
      "Design practical learning activities using robotics kits and programming concepts",
      "Mentor students in building projects and understanding real-world applications of technology",
    ],
  },
  {
    company: "Bluestock Fintech",
    role: "Data Analyst Intern",
    location: "Remote, India",
    period: "Aug 2026 — Oct 2026",
    description:
      "Working on mutual fund analytics by collecting, cleaning, processing, and analyzing financial datasets to generate actionable insights and interactive dashboards.",
    achievements: [
      "Processed 100+ financial datasets covering mutual fund schemes, NAV history, and transactions",
      "Built Python-based data preprocessing workflows, reducing manual preprocessing efforts by approximately 50%",
      "Developed financial performance metrics including CAGR, Sharpe Ratio, Volatility, Alpha, Beta, VaR, and CVaR",
      "Worked with SQLite, Python, Pandas, and Power BI to support financial analysis and reporting",
    ],
  },
  {
    company: "InAmigos Foundation",
    role: "AI Data Analyst Intern",
    location: "Remote, India",
    period: "Oct 2026 — Nov 2026",
    description:
      "Developed Python-based data processing workflows and performed exploratory analysis to transform raw datasets into structured, reliable, and meaningful insights.",
    achievements: [
      "Developed automated Python pipelines to process and validate 100+ CSV files",
      "Implemented missing-value checks, data cleaning, validation, and exception logging",
      "Generated cleaned datasets and flagged records for improved data quality and reliability",
      "Analyzed school enrollment data across 36 states and union territories to study gender-based enrollment patterns",
    ],
  },
];

export const education = [
 
  {
    institution: "IIT (ISM), Dhanbad",
    degree: "M.Sc. Mathematics & Computing",
    score: "7.49 CGPA",
    startYear: "2024",
    endYear: "2026",
    description: "Built a strong foundation in mathematics, statistics, programming, and data science, with a focus on applied AI and machine learning.",
  },
  {
    institution: "Magadh University, Bodh Gaya",
    degree: "B.Sc. (Honours) in Mathematics",
    score: "70.75%",
    startYear: "2019",
    endYear: "2022",
    description: "Developed a strong foundation in pure and applied mathematics, logical reasoning and analytical problem-solving.",
  },
  {
    institution: "L.A. Garden High School, Ranchi",
    degree: "Senior Secondary (Class XII)",
    score: "75.20%",
    startYear: "2017",
    endYear: "2019",
    description: "Completed senior secondary studies in science and mathematics, building a base for higher education.",
  }
];

export const achievements = [
  {
    label: "Research & Publication",
    title: "Research Paper Presented · 14th ISED 2026",
    description:
      "Presented the research paper “TriFusion-X: A Multimodal Framework for Robust AI-Generated Text Detection Using Statistical, Semantic, and Stylometric Signals” at the 14th ISED 2026, organized by the Department of CSE, NIT Warangal, and sponsored by ANRF, Government of India (18–20 December 2026).",
  },
  {
    label: "Competitive Exams",
    title: (
      <>
        GATE(DA) Qualified
        <br />
        AIR 399 in IIT JAM
      </>
    ),
    description:"Qualified GATE (DA) in 2027 and secured All India Rank 399 in IIT JAM 2024."
  },

 
  {
    label: "Sports & wellness",
    title: "Yoga Competition Winner · IIT (ISM) Dhanbad",
    description:
      "Won a yoga competition at the institute and volunteered for Yoga Day.",
  },
];
export const certifications = [
"Oracle · Agentic AI Certificate",
"Google AI Essentials Specialization · Google",
"Neural Networks and Deep Learning · DeepLearning.AI",
"Newton School: Advanced SQL Workshop",
];
