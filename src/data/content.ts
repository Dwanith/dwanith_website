export const personal = {
  name: "Dwanith Venkat Girish",
  shortName: "Dwanith",
  title: "AI/ML Engineer",
  tagline:
    "A specialized ML Engineer with expertise in Computer Vision, building production systems across machine learning, deep learning, agentic AI, and cloud-native MLOps.",
  location: "Bangalore, India",
  email: "dwanithvg31@gmail.com",
  phone: "+91 99806 42290",
};


export const socials = {
  linkedin: "https://linkedin.com/in/dwanith-venkat",
  github: "https://github.com/Dwanith",
  email: "mailto:dwanithvg31@gmail.com",
};

export const about = [
  "My name is Dwanith. I'm a Machine Learning Engineer based in Bangalore with 3+ years of professional experience in India and the US — a path that started in business analytics and led me into ML engineering. I specialize in building end-to-end AI production systems for clients, spanning frontend web development, NLP and Computer Vision, MLOps (containerization and orchestration), and cloud deployment. I'm actively looking for product-focused roles in AI/ML engineering and open to opportunities in Bangalore.",
];

export const education = [
  {
    institution: "American University",
    logo: "/logos/au.png",
    degree: "M.S. - Data Science (Minor in Computer Science)",
    location: "Washington, D.C., USA",
    dates: "Jan 2024 – Sep 2025",
    coursework: [],
    documents: [
      { label: "Degree Certificate", href: "/documents/au-degree.pdf" },
      { label: "Transcript", href: "/documents/au-transcript.pdf" },
    ],
  },

  {
    institution: "Bangalore University",
    logo: "/logos/bu.png",
    degree: "Bachelor of Business Administration",
    location: "Bangalore, India",
    dates: "Jul 2017 – Aug 2020",
    coursework: [
      "Business Statistics",
      "Computer Applications in Business",
    ],
    documents: [
      { label: "Degree Certificate", href: "/documents/bba-degree.pdf" },
    ],
  },
];

export const experience = [
  {
    role: "Machine Learning Engineer",
    company: "Individual Consultant",
    logo: null,
    location: "Bangalore, India",
    dates: "Jan 2026 – Present",
    bullets: [
      "Engineered an end-to-end Gen-AI reservation system — automating restaurant call handling and customer bookings from inbound to confirmation.",
      "Integrated a telephony platform - Exotel's API with Azure and Google's STT/TTS models for processsing real-time calling customers.",
      "Developing a real-time monitoring dashboard for live customer calls — and deploying the full system on AWS.",
    ],
  },
  {
    role: "ML Engineer (Applied Research)",
    company: "American University",
    logo: "/logos/au.png",
    location: "Washington, D.C, USA",
    dates: "Sep 2024 – Dec 2025",
    bullets: [
      "Researcher in the Mathematics and Statistics Department — engineered ensemble pruning and quantization pipelines for computer vision based architectures, blending RL-based, L1, and L2 methods to compress deep models for edge deployment.",
      "Built a full-stack web app for the Math and Stats laboratory administration team to manage tutor employment, scheduling, and payroll for 15+ tutors — reduced administration manual work by 2–3 hours/week.",
      "Mentored 400+ students in Calculus I/II and Statistics.",
    ],
  },
  {
    role: "Business Analyst",
    company: "Pepe's Pizza",
    logo: "/logos/pepes.png",
    location: "Bangalore, India",
    dates: "Sep 2020 – Oct 2023",
    bullets: [
      "Applied predictive modeling and forecasting on historical sales data, and designed SQL-backed Power BI dashboards visualizing live revenue and raw-material inventory across multiple outlets — turning operational data into the decisions that drove cost optimization and revenue stability.",
      "Managed the launch of Pepe's Frozen Pizza, a sub-brand expanding the company into retail — built the operations and distribution pipeline reaching 30+ supermarkets in Bangalore.",
      "Conducted supplier analysis across the supply chain — benchmarking costs, terms, and reliability — and authored standardized operating procedures (SOPs) that brought consistency across outlets and streamlined staff onboarding."
    ],
  },
];

export const projects = [

    {
    name: "Voltcast",
    subtitle: "Full-Stack Energy Demand Platform",
    year: "2025",
    stack: ["Python", "PyTorch", "XGBoost", "Docker", "AWS", "FastAPI"],
    summary:
      "This project predicts the expected electricity demand of Washington, DC. using weather pattern related data. The product is deployed on AWS on EC2.",
    links: {
      github: "https://github.com/Dwanith/voltcast",
    },
  },



  
  
  {
    name: "Advancing Neural Network Pruning",
    subtitle: "An optimization project for edge device deployment",
    year: "2025",
    stack: ["Python", "Computer Vision", "ResNet VGG Net", "optimization", "Pytorch", "RLHF", "L1/L2"],
    summary:
      "A Computer Vision optimization project which aimed to optimize/prune an ensemble of all ResNet and VGGnet models using RLHF, L1 & L2 norm for edge deployment.",
    links: {
      github: "https://github.com/Dwanith/Advancing-Neural-Network-Pruning",
    },
  },

  {
    name: "Prunomaly",
    subtitle: "Deep learning for computer vision",
    year: "2025",
    stack: ["PyTorch", "Computer Vision", "Deep Learning", "Optimization/Pruning"],
    summary:
      "Engineered all VGG and ResNet models to detect and flag anomalous text on any printed label, optimized the models by pruning using L2 norm, and achieved 90% accuracy across models.",
    links: {
      github: "https://github.com/Dwanith/Prunomaly-A-computer-vision-project-using-deep-learning-",
    },
  },

  {
    name: "Tank Talk",
    subtitle: "Shark Tank Investment Prediction",
    year: "2025",
    stack: ["NLP", "Python", "Tensorflow", "Transformer", "GRU", "LSTM", "CNNs", "GloVe embeddings"],
    summary:
      "Predicts Shark Tank investment outcomes from sales-pitch transcripts using architectures such as GRU, LSTM, Transformer and CNN with 80-85% accuracy across all models.",
    links: {
      github: "https://github.com/Dwanith/Tank-Talk-An-NLP-approach-",
    },
  },

  {
    name: "Edge Detection",
    subtitle: "Classical computer vision pipeline",
    year: "2024",
    stack: ["OpenCV", "Python", "Computer Vision"],
    summary:
      "Implemented and compared six classical edge-detection algorithms — Sobel, Canny, CLAHE, Laplacian of Gaussian and SIFT — to compare edge detection results on brain MRI images.",
    links: {
      github: "https://github.com/Dwanith/Edge-detection-A-computer-vision-project-",
    },
  },



  {
    name: "Math & Stats Lab Scheduler",
    subtitle: "Full-stack admin dashboard for tutor scheduling",
    year: "2025",
    stack: ["Python", "Streamlit"],
    summary:
      "Developed a web app for The Math & Stats Laboratory at American University for tutor employment, scheduling, and payroll management.",
    links: {
      github: "https://github.com/Dwanith/Math-Stats-Lab-Scheduler",
    },
  },


  {
    name: "Diabetes Risk Prediction",
    subtitle: "ML classification on diabetic risk factors",
    year: "2024",
    stack: ["R", "Shiny website", "Medical data", "Regression", "Decision Trees", "GGplot"],
    summary:
      "An R-based ML study identifying key clinical predictors of diabetes risk, paired with an interactive Shiny dashboard for exploring the model's outputs.",
    links: {
      github: "https://github.com/Dwanith/Predicting-risk-factors-for-diabetes",
    },
  },




  {
    name: "Heart Data Unplugged",
    subtitle: "Exploratory analysis on heart-health data",
    year: "2024",
    stack: ["Python", "Pandas", "Caret", "ML"],
    summary:
      "Exploratory data analysis on heart-health metrics to surface patterns in cardiac risk indicators.",
    links: {
      github: "https://github.com/Dwanith/Heart-Data-Unplugged",
    },
  },

];



export const skills = [
  {
    category: "Languages",
    items: ["Python", "R", "SQL", "JavaScript", "HTML", "CSS"],
  },
  {
    category: "Machine Learning & Deep Learning",
    items: ["PyTorch", "TensorFlow", "Scikit-learn", "NumPy", "Pandas", "OpenCV"],
  },
  {
    category: "Agentic AI & LLM Tooling",
    items: ["LangChain", "LangGraph", "CrewAI", "VectorDB", "Ollama", "HuggingFace", "RAG", "MCP"],
  },
  {
    category: "MLOps & Containerization",
    items: ["Docker", "Kubernetes", "FastAPI", "MLflow", "CI/CD"],
  },
  
  {
    category: "Data Visualization",
    items: ["MySQL", "Power BI", "Excel"],
  },
  {
    category: "Dev Tools",
    items: ["Git", "GitHub", "Jira"],
  },

  {
    category: "Cloud Deployment",
    items: ["AWS EC2", "AWS EKS", "AWS SageMaker"],
  },

];
