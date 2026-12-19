"""
Ahmed Ali's portfolio knowledge base — the source documents the RAG
pipeline retrieves from. Kept in sync by hand with src/data/content.js
on the frontend; there is no shared source of truth between the two.
"""

PROFILE = {
    "name": "Ahmed Ali",
    "title": "AI/ML Engineer",
    "subtitle": "GenAI & Agentic Systems",
    "age": 19,
    "location": "Hyderabad, India",
    "phone": "+91 90001 89973",
    "email": "theahmedalii82@gmail.com",
    "github": "https://github.com/ahmedali-aihub",
    "linkedin": "https://www.linkedin.com/in/ahmed-ali-aiml2006/",
}

HOBBIES = ["gym", "swimming", "travelling"]

EXPERIENCE = [
    {
        "role": "AI Trainer",
        "org": "TechZone Academy",
        "period": "Jul 2025 — Present",
        "description": "Leading hands-on AI/ML training in Python, scikit-learn, LangChain and FastAPI, built around real projects. Mentoring learners to build and ship RAG assistants and LLM agents, from embeddings and retrieval to live APIs. Training and evaluating ML and NLP models, including face-recognition and speech-recognition systems, and bringing production practice into teaching: model evaluation, SHAP explainability and API-first serving. As an AI trainer and teacher he teaches, trains and mentors students and learners (yes, he does teach and train).",
    },
    {
        "role": "Data Scientist Intern",
        "org": "TechZone Academy",
        "period": "Jan 2025 — Jun 2025",
        "description": "Worked on real-world data science projects — data preprocessing, exploratory analysis, model building, and predictive analytics — in Python, Pandas, NumPy, and Scikit-learn.",
    },
]

EDUCATION = [
    {
        "school": "Shadan College of Engineering and Technology",
        "degree": "Bachelor's degree, Artificial Intelligence & Machine Learning",
        "period": "Jul 2025 — Jun 2028 (in progress)",
    },
    {
        "school": "Jawaharlal Nehru Government Polytechnic College",
        "degree": "Diploma, Mechanical Engineering",
        "period": "Aug 2022 — May 2025",
    },
]

PROJECTS = [
    {
        "name": "Agentic RAG Support Assistant",
        "category": "Agentic AI / RAG",
        "description": "Ahmed built this project, his agentic RAG project, to stop hallucinations: a LangGraph support agent that judges whether the retrieved evidence answers a question, then replies with a citation, rewrites the query once, or escalates to a human with a triage summary. It uses two-stage retrieval (Chroma, then cross-encoder reranking of 20 candidates down to the top 5); on an 11-question evaluation it cut hallucinated out-of-scope answers from 2/5 to 0/5 while still answering all 6 in-scope questions. A human-in-the-loop ticket queue embeds resolved answers back into the knowledge base, and it ships with 81 automated tests, CI and Docker. Code: https://github.com/ahmedali-aihub/Agentic-RAG-Support-Assistant-with-Confidence-Based-Escalation",
        "stack": ["LangGraph", "FastAPI", "Chroma", "React", "TypeScript", "Docker"],
    },
    {
        "name": "Session-Based Recommender System",
        "category": "Recommender System",
        "description": "A GRU4Rec sequential model trained on e-commerce behavior data to predict next-item intent within a session, served through a FastAPI backend with a Streamlit interface for live exploration.",
        "stack": ["TensorFlow", "FastAPI", "Streamlit"],
    },
    {
        "name": "Calendar Agent",
        "category": "Agentic AI",
        "description": "An autonomous scheduling agent built from scratch on LangGraph — reads intent, checks availability, and books, moves, or cancels events directly on Google Calendar.",
        "stack": ["LangGraph", "Google Calendar API"],
    },
    {
        "name": "Email Agent",
        "category": "Agentic AI",
        "description": "An LLM-driven agent that triages, drafts, and handles email automatically, routing between LangChain tool calls and OpenRouter-hosted models based on task complexity.",
        "stack": ["LangChain", "OpenRouter"],
    },
    {
        "name": "Heart Disease Classifier",
        "category": "Classical ML",
        "description": "A decision tree model for early heart disease risk prediction, paired with SHAP explainability so every prediction can be traced back to the clinical features driving it.",
        "stack": ["Scikit-learn", "SHAP"],
    },
    {
        "name": "Smoking Detection Classifier",
        "category": "Computer Vision",
        "description": "An image classification model that detects smoking behavior from photos, trained with TensorFlow/Keras and deployed as an interactive Streamlit web app.",
        "stack": ["TensorFlow / Keras", "Streamlit"],
    },
    {
        "name": "Text-to-SQL / RAG Pipeline",
        "category": "RAG / Data",
        "description": "A natural-language-to-SQL pipeline that translates plain-English questions into structured MySQL queries, combining retrieval-augmented context with the Anthropic API.",
        "stack": ["FastAPI", "SQLAlchemy", "Anthropic API"],
    },
]

TECH_STACK = [
    {
        "group": "Agentic Frameworks & LLMs",
        "items": ["LangChain", "LangGraph", "CrewAI", "AutoGen", "MCP Servers", "Anthropic", "OpenRouter", "Hugging Face", "Agentic AI", "Prompt Engineering"],
    },
    {
        "group": "ML & Modeling",
        "items": ["Python", "NumPy", "Pandas", "TensorFlow", "Keras", "PyTorch", "Scikit-learn", "NLP", "SHAP", "Jupyter"],
    },
    {
        "group": "RAG & Search",
        "items": ["RAG", "Vector DBs", "Pinecone", "FAISS"],
    },
    {
        "group": "Backend & Tools",
        "items": ["FastAPI", "Streamlit", "Docker", "MySQL", "SQLAlchemy", "Selenium", "Playwright", "REST APIs"],
    },
    {
        "group": "LLM Inference, Evals & Safety",
        "items": ["Transformers", "Ollama", "vLLM", "LLM Inference", "LangSmith", "LLM Evals", "LLM Guardrails"],
    },
    {
        "group": "LLM Fundamentals & Alignment",
        "items": ["LoRA", "RLHF", "Context Windows", "Multimodal", "AGI"],
    },
    {
        "group": "Developer Workflow",
        "items": ["Git", "GitHub", "GitHub Actions", "Linux", "Claude Code"],
    },
]

ABOUT = (
    "I build the layer between large language models and real systems — retrieval pipelines "
    "that ground answers in truth, agents that plan and act across tools and calendars, and "
    "classical ML models that hold up under scrutiny. My work spans the full stack of applied "
    "AI: offline model training, explainability, API-first serving, and the orchestration logic "
    "that turns a language model into something that can actually get work done. Currently "
    "an AI Trainer at TechZone Academy, teaching and building RAG pipelines and LLM agents, while completing a "
    "Bachelor's degree in Artificial Intelligence & Machine Learning."
)


def build_documents() -> list[dict]:
    """Flatten the knowledge base into retrievable (id, text) chunks."""
    docs: list[dict] = []

    docs.append({
        "id": "profile",
        "text": (
            f"{PROFILE['name']} is a {PROFILE['age']}-year-old {PROFILE['title']} focused on "
            f"{PROFILE['subtitle']}, based in {PROFILE['location']}."
        ),
    })

    docs.append({
        "id": "hobbies",
        "text": (
            f"Outside of work, {PROFILE['name']}'s hobbies and interests include "
            + ", ".join(HOBBIES)
            + ". He goes to the gym, swims, and enjoys travelling in his free time. "
            "When he's not working or coding, for fun and to relax and unwind, Ahmed likes "
            "fitness and working out at the gym, swimming, and travelling to new places — "
            "that's what he does outside of work and in his personal life."
        ),
    })

    docs.append({"id": "about", "text": ABOUT})

    for job in EXPERIENCE:
        desc = job["description"] or "No further details published yet."
        # Retrieval is TF-IDF, so it only matches the words a question uses. People
        # ask about a "job", where he "works" or his "employer", not about
        # "experience", so the text says those things in plain words.
        current = (
            " This is Ahmed's current job and current role: where he works now and "
            "who his current employer is."
            if "present" in job["period"].lower()
            else ""
        )
        docs.append({
            "id": f"experience-{job['org']}",
            "text": (
                f"Experience and work history (job, role, employer): {job['role']} at "
                f"{job['org']} ({job['period']}). {desc}{current}"
            ),
        })

    docs.append({
        "id": "education",
        "text": (
            "Education and studies: "
            + " ".join(f"{e['degree']} at {e['school']} ({e['period']})." for e in EDUCATION)
        ),
    })

    for p in PROJECTS:
        docs.append({
            "id": f"project-{p['name']}",
            "text": (
                f"Project \"{p['name']}\" ({p['category']}): {p['description']} "
                f"Built with: {', '.join(p['stack'])}."
            ),
        })

    for group in TECH_STACK:
        docs.append({
            "id": f"skills-{group['group']}",
            "text": (
                f"Ahmed's skills and technical expertise in {group['group']} include: "
                + ", ".join(group["items"])
                + "."
            ),
        })

    docs.append({
        "id": "contact",
        "text": (
            f"You can contact, reach, email, message, or get in touch with Ahmed through: "
            f"email {PROFILE['email']}, phone {PROFILE['phone']}, GitHub {PROFILE['github']}, LinkedIn {PROFILE['linkedin']}. "
            f"He is located in {PROFILE['location']}."
        ),
    })

    return docs
