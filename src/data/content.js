export const profile = {
  name: "Ahmed Ali",
  title: "AI/ML Engineer",
  subtitle: "GenAI & Agentic Systems",
  tagline:
    "I build systems where language models don't just talk — they retrieve, reason, and act.",
  location: "Hyderabad, India",
  phone: "+91 90001 89973",
  email: "theahmedalii82@gmail.com",
  github: "https://github.com/ahmedali-aihub",
  linkedin: "https://www.linkedin.com/in/ahmed-ali-aiml2006/",
  resume: "/Ahmed-Ali-Resume.pdf",
};

export const about = {
  paragraphs: [
    "I build the layer between large language models and real systems — retrieval pipelines that ground answers in truth, agents that plan and act across tools and calendars, and classical ML models that hold up under scrutiny.",
    "My work spans the full stack of applied AI: offline model training, explainability, API-first serving, and the orchestration logic that turns a language model into something that can actually get work done.",
    "Currently an AI Trainer at TechZone Academy, teaching and building RAG pipelines and LLM agents, while completing a Bachelor's degree in Artificial Intelligence & Machine Learning.",
  ],
};

export const marqueeItems = [
  { label: "RAG", icon: "search", color: "#38BDF8" },
  { label: "AGENTIC AI", icon: "bot", color: "#A78BFA" },
  { label: "LANGGRAPH", icon: "langgraph", color: "#8B5CF6" },
  { label: "LANGCHAIN", icon: "langchain", color: "#2DD4BF" },
  { label: "MCP SERVERS", icon: "mcp", color: "#DA7756" },
  { label: "PROMPT ENGINEERING", icon: "terminal", color: "#FBBF24" },
  { label: "TENSORFLOW", icon: "tensorflow", color: "#FF6F00" },
  { label: "PYTORCH", icon: "pytorch", color: "#EE4C2C" },
  { label: "SCIKIT-LEARN", icon: "scikit", color: "#F7931E" },
  { label: "VECTOR DBS", icon: "database", color: "#34D399" },
  { label: "FASTAPI", icon: "fastapi", color: "#009688" },
  { label: "SELENIUM", icon: "selenium", color: "#43B02A" },
];

export const focusAreas = [
  {
    title: "Agentic AI Systems",
    description:
      "Building autonomous, tool-using agents with LangGraph and LangChain — from calendar and email automation to multi-step browser-driven workflows.",
  },
  {
    title: "RAG & Retrieval Pipelines",
    description:
      "Designing retrieval-augmented pipelines with vector search and structured data, including natural-language-to-SQL systems grounded in real databases.",
  },
  {
    title: "Applied Machine Learning",
    description:
      "Training sequential and classical models — from GRU4Rec session recommenders to decision-tree classifiers with SHAP explainability.",
  },
  {
    title: "Computer Vision",
    description:
      "Building and deploying image classification models as interactive, production-facing web applications.",
  },
  {
    title: "Production ML Infrastructure",
    description:
      "Shipping end-to-end — FastAPI serving layers, SQL-backed data systems, and the orchestration logic that gets a model from notebook to production.",
  },
];

export const techStack = [
  {
    group: "Agentic Frameworks & LLMs",
    description: "Architecting autonomous decision loops, tool-calling, and the providers behind them.",
    items: [
      { label: "LangChain", icon: "langchain", color: "#2DD4BF" },
      { label: "LangGraph", icon: "langgraph", color: "#8B5CF6" },
      { label: "CrewAI", icon: "crewai", color: "#FF5A50" },
      { label: "AutoGen", icon: "autogen", color: "#0EA5E9" },
      { label: "MCP Servers", icon: "mcp", color: "#DA7756" },
      { label: "Anthropic", icon: "anthropic", color: "#D97757" },
      { label: "OpenRouter", icon: "openrouter", color: "#6366F1" },
      { label: "Hugging Face", icon: "huggingface", color: "#FFD21E" },
      { label: "Agentic AI", icon: "bot", color: "#A78BFA" },
      { label: "Prompt Engineering", icon: "terminal", color: "#FBBF24" },
    ],
  },
  {
    group: "ML & Modeling",
    description: "Training and explaining models across sequential, classical, and vision tasks.",
    items: [
      { label: "Python", icon: "python", color: "#3776AB" },
      { label: "NumPy", icon: "numpy", color: "#4DABCF" },
      { label: "Pandas", icon: "pandas", color: "#8C6FE8" },
      { label: "TensorFlow", icon: "tensorflow", color: "#FF6F00" },
      { label: "Keras", icon: "keras", color: "#D00000" },
      { label: "PyTorch", icon: "pytorch", color: "#EE4C2C" },
      { label: "Scikit-learn", icon: "scikit", color: "#F7931E" },
      { label: "NLP", icon: "nlp", color: "#22D3EE" },
      { label: "SHAP", icon: "shap", color: "#C084FC" },
      { label: "Jupyter", icon: "jupyter", color: "#F37626" },
    ],
  },
  {
    group: "RAG & Search",
    description: "Grounding LLM outputs in retrieved, structured, and vectorized context.",
    items: [
      { label: "RAG", icon: "rag", color: "#38BDF8" },
      { label: "Vector DBs", icon: "database", color: "#34D399" },
      { label: "FAISS", icon: "faiss", color: "#4267B2" },
    ],
  },
  {
    group: "Backend & Tools",
    description: "Serving models and agents through production-grade APIs and data layers.",
    items: [
      { label: "FastAPI", icon: "fastapi", color: "#009688" },
      { label: "Streamlit", icon: "streamlit", color: "#FF4B4B" },
      { label: "Docker", icon: "docker", color: "#2496ED" },
      { label: "MySQL", icon: "mysql", color: "#4479A1" },
      { label: "Selenium", icon: "selenium", color: "#43B02A" },
      { label: "Playwright", icon: "playwright", color: "#2EAD33" },
      { label: "REST APIs", icon: "plug", color: "#F59E0B" },
    ],
  },
  {
    group: "LLM Inference, Evals & Safety",
    description: "Serving open models locally and at scale, then tracing, evaluating, and guarding what they output.",
    items: [
      { label: "Transformers", icon: "huggingface", color: "#FFD21E" },
      { label: "Ollama", icon: "ollama", color: "#E5E7EB" },
      { label: "vLLM", icon: "vllm", color: "#30A2FF" },
      { label: "LLM Inference", icon: "cpu", color: "#F97316" },
      { label: "LangSmith", icon: "activity", color: "#2DD4BF" },
      { label: "LLM Evals", icon: "flask", color: "#F472B6" },
      { label: "LLM Guardrails", icon: "shield", color: "#34D399" },
    ],
  },
  {
    group: "LLM Fundamentals & Alignment",
    description: "Adapting, steering, and extending foundation models toward more capable, aligned systems.",
    items: [
      { label: "LoRA", icon: "lora", color: "#A78BFA" },
      { label: "RLHF", icon: "rlhf", color: "#F472B6" },
      { label: "Context Windows", icon: "context", color: "#38BDF8" },
      { label: "Multimodal", icon: "multimodal", color: "#FBBF24" },
      { label: "AGI", icon: "agi", color: "#34D399" },
    ],
  },
  {
    group: "Developer Workflow",
    description: "Version control, code review, and AI-assisted engineering behind every repo.",
    items: [
      { label: "Git", icon: "git", color: "#F05032" },
      { label: "GitHub", icon: "github", color: "#FFFFFF" },
      { label: "GitHub Actions", icon: "githubactions", color: "#2088FF" },
      { label: "Linux", icon: "linux", color: "#FCC624" },
      { label: "Claude Code", icon: "claude", color: "#D97757" },
    ],
  },
];

export const projects = [
  {
    id: "agentic-rag",
    index: "01",
    category: "Agentic AI / RAG",
    name: "Agentic RAG Support Assistant",
    description:
      "A LangGraph support agent that checks whether retrieved evidence actually answers a question, then replies with a citation, rewrites the query, or escalates to a human with a triage summary. Cross-encoder reranking cut hallucinated out-of-scope answers from 2/5 to 0/5.",
    stack: ["LangGraph", "FastAPI", "Chroma", "React", "TypeScript"],
    link: "https://github.com/ahmedali-aihub/Agentic-RAG-Support-Assistant-with-Confidence-Based-Escalation",
  },
  {
    id: "session-recommender",
    index: "02",
    category: "Recommender System",
    name: "Session-Based Recommender System",
    description:
      "A GRU4Rec sequential model trained on e-commerce behavior data to predict next-item intent within a session, served through a FastAPI backend with a Streamlit interface for live exploration.",
    stack: ["TensorFlow", "FastAPI", "Streamlit"],
    link: null,
    caseStudy: {
      tagline:
        "A real online store where “Recommended for you” is generated live by AI watching your last few clicks — not a fake suggestion list.",
      overview:
        "Most online stores recommend things based on your account history — “you bought X before, so here's Y.” This project instead watches what you click right now, in this visit, and predicts what you'll want to look at next — the same way Instagram or TikTok reacts to your scrolling in real time, not a years-old profile.",
      stats: [
        { label: "Real click events", value: "20M" },
        { label: "Real products", value: "140K" },
        { label: "Cloud services", value: "3" },
        { label: "Login required", value: "0" },
      ],
      steps: [
        {
          icon: "database",
          title: "Real-world data",
          description:
            "20 million real e-commerce click events taught the model what sequences of clicks typically lead to next.",
        },
        {
          icon: "brain",
          title: "GRU4Rec model",
          description:
            "A neural network reads the last few products you've viewed like a sentence and predicts the most likely next one — the same way autocomplete predicts your next word from what you just typed.",
        },
        {
          icon: "store",
          title: "A real storefront",
          description:
            "A normal-looking store — browse, search, categories, a cart — built with React, backed by a database of roughly 140,000 real products.",
        },
        {
          icon: "link",
          title: "The connection",
          description:
            "Every product click is quietly remembered in your browser, no login needed. Back on the homepage, that short click history is sent to the model, which answers “what next?” live.",
        },
        {
          icon: "cloud",
          title: "Live on three services",
          description:
            "Frontend on Vercel, backend and model on Render, product database on Aiven — three free services wired together so it's actually live on the internet, not just running on a laptop.",
        },
      ],
    },
  },
];

export const experience = [
  {
    role: "Data Scientist Intern",
    org: "TechZone Academy",
    period: "Jan 2025 — Jun 2025",
    description:
      "Worked on real-world data science projects — data preprocessing, exploratory analysis, model building, and predictive analytics — in Python, Pandas, NumPy, and Scikit-learn.",
  },
  {
    role: "AI Trainer",
    org: "TechZone Academy",
    period: "Jul 2025 — Present",
    description:
      "Leading hands-on AI/ML training in Python, scikit-learn, LangChain and FastAPI, built around real projects. Mentoring learners to build and ship RAG assistants and LLM agents, from embeddings and retrieval to live APIs. Training and evaluating ML and NLP models, including face-recognition and speech-recognition systems, and bringing production practice into teaching: model evaluation, SHAP explainability and API-first serving.",
  },
];
