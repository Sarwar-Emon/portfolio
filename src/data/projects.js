// Your project cards. To add one: copy a { ... } block, paste it, change the text.
// github / demo: paste a link, or leave "" to hide that button.
// image: a screenshot in /public/projects/ , e.g. "/projects/study-buddy.png" ("" = no picture)
// type: "Research" | "AI" | "Full-stack"
export const projects = [
  {
    title: "SponsorScout",
    subtitle: "Find companies that really sponsor H-1B visas",
    description:
      "A full-stack app built on 1.5M+ official U.S. Department of Labor H-1B filings and 286K green card cases across 104K companies (FY2024–FY2026). Students can search sponsors, check if a job offer is fair and which H-1B lottery wage level it falls in, find no-lottery employers, jump to live job posts, and ask questions in plain English: Gemini writes SQL that a safety guard checks and runs read-only.",
    type: "Full-stack",
    tech: ["React", "TypeScript", "FastAPI", "PostgreSQL", "pandas", "Gemini API", "Docker"],
    highlight: "1.5M+ filings",
    github: "https://github.com/Sarwar-Emon/sponsorscout",
    demo: "https://sponsorscout-xvjj.onrender.com/",
    image: "",
  },
  {
    title: "Deadline Guard",
    subtitle: "Never miss an immigration deadline as an international student",
    description:
      "Enter the dates from your I-20 or EAD card and get your personal deadlines: OPT and STEM OPT windows, 30-day filing rules, grace periods and passport expiry, with a live countdown and a 90/150-day OPT unemployment counter. Also maps the path from F-1 to green card, explains 7 green card routes, has a start-from-zero guide for future students, and pulls new rules from the Federal Register API with daily reminder alerts.",
    type: "Full-stack",
    tech: ["React", "TypeScript", "FastAPI", "PostgreSQL", "SQLAlchemy", "JWT auth", "APScheduler", "Docker"],
    highlight: "Live demo",
    github: "https://github.com/Sarwar-Emon/deadline-guard",
    demo: "https://deadline-guard-e0x8.onrender.com/",
    image: "",
  },
  {
    title: "AI Study Buddy",
    subtitle: "RAG study assistant for your own PDFs",
    description:
      "Upload PDFs, ask questions and get answers with page citations, then practice with quizzes and flashcards made from the same pages. A second model call checks every answer sentence against its source page and drops anything unsupported. Weak spots are tracked page by page.",
    type: "AI",
    tech: ["React", "TypeScript", "FastAPI", "Chroma", "SQLite", "Gemini API", "Docker Compose"],
    highlight: "Live demo",
    github: "https://github.com/Sarwar-Emon/ai-study-buddy",
    demo: "https://ai-study-buddy-h8xu.onrender.com/",
    image: "",
  },
  {
    title: "AI Cybersecurity Guardian",
    subtitle: "Full-stack phishing detection app",
    description:
      "Checks URLs and emails for phishing with a React + TypeScript dashboard, a FastAPI backend and a Random Forest model that scores each URL from 11 features. REST endpoints have input validation, API-key auth and rate limiting. Runs as two Docker Compose services behind Nginx.",
    type: "AI",
    tech: ["React", "TypeScript", "FastAPI", "scikit-learn", "Nginx", "Docker Compose"],
    highlight: "Live demo",
    github: "https://github.com/Sarwar-Emon/ai-cybersecurity-guardian",
    demo: "https://ai-cybersecurity-guardian.onrender.com/",
    image: "",
  },
  {
    title: "ML Index Recommendation",
    subtitle: "Let a model pick database indexes",
    description:
      "An automated pipeline that reads MySQL EXPLAIN output, recommends indexes, and writes and applies the CREATE INDEX statements with no manual DBA work. Tested on a 911-query TPC-H workload: Gradient Boosting hit 99.45% accuracy and the pipeline cut total runtime 1.37×.",
    type: "Research",
    tech: ["Python", "MySQL", "scikit-learn", "Gradient Boosting", "TPC-H"],
    highlight: "558× best query",
    github: "https://github.com/Sarwar-Emon/ML-Index-Recommendation-TPCH",
    demo: "",
    image: "",
  },
  {
    title: "RES-CHD",
    subtitle: "MS thesis: are AI explanations reliable when data is small?",
    description:
      "An end-to-end pipeline that tests how stable SHAP explanations stay for heart-disease prediction as the training data shrinks. Built on 32,118 patients (NHANES) and validated on an independent dataset (UCI Cleveland, n=297).",
    type: "Research",
    tech: ["Python", "XGBoost", "Random Forest", "SHAP", "scikit-learn"],
    highlight: "32K patients",
    github: "https://github.com/Sarwar-Emon/RES-CHD",
    demo: "",
    image: "",
  },
  {
    title: "Per-Instance SHAP Reproducibility",
    subtitle: "Does the same alert get the same explanation after retraining?",
    description:
      "Studies explanation stability for single predictions in network intrusion detection on NSL-KDD and UNSW-NB15 with XGBoost, Random Forest, Logistic Regression and MLP. Separates explainer noise, seed noise and data-resampling effects with controlled experiments.",
    type: "Research",
    tech: ["Python", "SHAP", "PyTorch", "XGBoost", "SMOTE"],
    highlight: "Under review",
    github: "",
    demo: "",
    image: "",
  },
  {
    title: "Cyberbullying Detection",
    subtitle: "NLP web app",
    description:
      "Benchmarked 8 classifiers on TF-IDF features; the tuned LinearSVC reached 91% accuracy and 0.90 F1 and was deployed as a Flask web app.",
    type: "AI",
    tech: ["Python", "Flask", "scikit-learn", "TF-IDF", "LinearSVC"],
    highlight: "91% accuracy",
    github: "https://github.com/Sarwar-Emon/Cyber_bullying_detection",
    demo: "",
    image: "",
  },
  {
    title: "Lease Guard",
    subtitle: "Understand your lease before you sign it",
    description:
      "Reads a rental lease, flags risky clauses with the exact quote and page, explains them in plain language, and suggests questions to ask the landlord. Built with renters and international students in mind.",
    type: "AI",
    tech: ["LLM", "PDF parsing", "Full-stack"],
    highlight: "",
    github: "https://github.com/Sarwar-Emon/lease-guard",
    demo: "",
    image: "",
  },
  {
    title: "GitHub Repo Activity Dashboard",
    subtitle: "Charts for any repository's activity",
    description:
      "An Express API that pulls repository activity from GitHub and shows it as interactive Chart.js graphs.",
    type: "Full-stack",
    tech: ["Node.js", "Express", "Chart.js"],
    highlight: "",
    github: "https://github.com/Sarwar-Emon/githhub-dashboard",
    demo: "",
    image: "",
  },
];
