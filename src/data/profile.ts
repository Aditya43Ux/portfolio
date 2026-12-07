/**
 * About, skills, education and certifications.
 * Edit the arrays below; the page updates automatically.
 */

export const intro =
  "Computer Science Engineering student building intelligent software products, AI-powered applications, predictive systems and full-stack web solutions.";

export const aboutStatement =
  "I like taking an idea all the way — from the first sketch, through architecture and implementation, to a tested, deployed product.";

/** Part of the statement above that gets a highlighter stroke. Must appear in it verbatim. */
export const aboutHighlight = "a tested, deployed product";

export const aboutParagraphs = [
  "I am a Computer Science Engineering student interested in developing intelligent software products, AI-powered applications, predictive systems and full-stack web solutions.",
  "My interests span Artificial Intelligence, Machine Learning, Deep Learning, NLP, Data Analytics, Backend Engineering and modern web development — and most of all the point where they meet: models that are useful because they sit inside real, well-built software.",
];

export const approach = [
  {
    title: "Understand the problem",
    body: "Start from the people and the decision the software should support, not from the model.",
  },
  {
    title: "Design the architecture",
    body: "Data, API and interface planned together, so each part stays simple.",
  },
  {
    title: "Build and measure",
    body: "Compare against honest baselines and write the limitations down.",
  },
  {
    title: "Test and ship",
    body: "Automated tests, migrations and deployment are part of the work, not an afterthought.",
  },
];

export const interests = [
  "Artificial Intelligence",
  "Machine Learning",
  "Deep Learning",
  "NLP",
  "Data Analytics",
  "Backend Engineering",
  "Web Development",
];

export const skillGroups: { label: string; items: string[] }[] = [
  { label: "Programming", items: ["Python", "C", "JavaScript", "SQL", "HTML", "CSS"] },
  {
    label: "AI & Machine Learning",
    items: [
      "Supervised Learning",
      "Unsupervised Learning",
      "Deep Learning",
      "NLP",
      "Feature Engineering",
      "Model Evaluation",
    ],
  },
  {
    label: "Data Analytics",
    items: ["Power BI", "Data Visualization", "Statistical Analysis", "Pandas", "NumPy"],
  },
  {
    label: "Frameworks & Libraries",
    items: ["FastAPI", "React", "Scikit-learn", "TensorFlow", "Streamlit", "Matplotlib"],
  },
  { label: "Tools", items: ["Git", "GitHub", "VS Code", "Docker", "PostgreSQL"] },
  {
    label: "Core CS",
    items: [
      "Data Structures & Algorithms",
      "DBMS",
      "Object-Oriented Programming",
      "Artificial Intelligence",
    ],
  },
];

export const spokenLanguages = ["English", "Hindi", "Gujarati"];

export const education = [
  {
    period: "2023 — Present",
    title: "B.Tech, Computer Science Engineering",
    place: "Parul Institute of Technology, Gujarat",
  },
  {
    period: "2023",
    title: "Class XII, CBSE",
    place: "Khyati World School, Gujarat",
  },
];

export const certifications = [
  { title: "Cybersecurity Defense Analyst Pathway Exam", issuer: "Cisco Networking Academy" },
  { title: "Data Analytics Essentials", issuer: "Cisco Networking Academy" },
  { title: "Machine Learning", issuer: "Udemy" },
  { title: "AI Fundamentals", issuer: "IBM SkillsBuild" },
  { title: "Full Stack Web Development", issuer: "Interns Up" },
];
