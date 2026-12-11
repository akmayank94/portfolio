export interface SkillItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  tools: string[];
  usedIn: string[];
  color: string;
  image: string;
}

export const SKILLS: SkillItem[] = [
  {
    id: "python-ds",
    index: "01",
    title: "Python & Core DS",
    tagline: "Large-scale data pipelines, vectorization, and EDA up to 47.5M rows.",
    tools: ["Python", "NumPy", "pandas", "BeautifulSoup"],
    usedIn: ["Flowgraph NIDS", "StaySense AI"],
    color: "#F5C451",
    image: "/images/skills/python-ds.png",
  },
  {
    id: "machine-learning",
    index: "02",
    title: "Machine Learning",
    tagline: "Feature engineering, LightGBM baselines, and strict time-based validation.",
    tools: ["scikit-learn", "LightGBM", "AUC / PR-AUC", "Time-Based Splits"],
    usedIn: ["Flowgraph NIDS"],
    color: "#F59E0B",
    image: "/images/skills/machine-learning.png",
  },
  {
    id: "deep-learning",
    index: "03",
    title: "Deep Learning",
    tagline: "Multi-branch CNNs and Graph Neural Networks built in PyTorch.",
    tools: ["PyTorch", "GNNs", "CNNs", "Computer Vision"],
    usedIn: ["Flowgraph NIDS", "DeepGuard"],
    color: "#FBBF24",
    image: "/images/skills/deep-learning.png",
  },
  {
    id: "genai-rag",
    index: "04",
    title: "GenAI & Prompting",
    tagline: "Prompt engineering, RAG pipelines, and applied LLM systems.",
    tools: ["Prompt Engineering", "RAG", "LLM APIs", "Recommendation Systems"],
    usedIn: ["Portfolio AI Copilot"],
    color: "#D97706",
    image: "/images/skills/genai-rag.png",
  },
  {
    id: "sql-databases",
    index: "05",
    title: "SQL & Databases",
    tagline: "Relational schema design, analytical queries, and data modeling.",
    tools: ["PostgreSQL", "MySQL", "Complex Joins", "Window Functions"],
    usedIn: ["StaySense AI"],
    color: "#F5C451",
    image: "/images/skills/sql-databases.png",
  },
  {
    id: "bi-analytics",
    index: "06",
    title: "Power BI & Analytics",
    tagline: "Executive dashboards, DAX modeling, and statistical hypothesis testing.",
    tools: ["Power BI (DAX)", "Excel", "Matplotlib", "Seaborn", "Hypothesis Testing"],
    usedIn: ["StaySense AI"],
    color: "#F59E0B",
    image: "/images/skills/bi-analytics.png",
  },
  {
    id: "deployment",
    index: "07",
    title: "Deployment & Cloud",
    tagline: "Shipping fast ML demos and full-stack web apps to production.",
    tools: ["Vercel", "Hugging Face Spaces", "Streamlit", "Docker", "Cloudflare"],
    usedIn: ["Flowgraph NIDS", "DeepGuard", "StaySense AI"],
    color: "#FBBF24",
    image: "/images/skills/deployment.png",
  },
  {
    id: "dev-tools",
    index: "08",
    title: "Git & Dev Tools",
    tagline: "Clean version control, reproducible notebooks, and API workflows.",
    tools: ["Git", "GitHub", "VS Code", "Jupyter"],
    usedIn: ["All Projects"],
    color: "#D97706",
    image: "/images/skills/dev-tools.png",
  },
  {
    id: "claude-code",
    index: "09",
    title: "Claude Code & AI Dev",
    tagline: "Agentic coding workflows for rapid prototyping and clean architecture.",
    tools: ["Claude Code", "Antigravity", "AI-Assisted Engineering"],
    usedIn: ["Portfolio & Rapid Prototypes"],
    color: "#F5C451",
    image: "/images/skills/claude-code.png",
  },
];