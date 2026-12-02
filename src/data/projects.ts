/**
 * Selected work. Each entry renders as one block in the "Selected Work" index.
 *
 * Rules kept while writing this file:
 *  - Every claim is backed by the repository or by the resume.
 *  - No demo link unless a working, public demo exists (`demo` is optional).
 *  - Sample / synthetic data is labelled as such.
 *
 * To add a project, copy an entry, give it the next number and pick a `visual`
 * ("pipeline" | "grid" | "forecast" | "network") for its illustration.
 */

export type ProjectVisual = "pipeline" | "grid" | "forecast" | "network";

export type Project = {
  slug: string;
  number: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  /** Large figures shown next to the description. Keep them factual. */
  figures?: { value: string; label: string }[];
  highlights: string[];
  stack: string[];
  /** Short honesty / status note shown under the highlights. */
  note?: string;
  repo: string;
  /** Only set this when a public demo actually works end to end. */
  demo?: string;
  visual: ProjectVisual;
  caption: string;
};

export const projects: Project[] = [
  {
    slug: "chemflow-crm",
    number: "01",
    name: "ChemFlow CRM",
    tagline: "AI-powered CRM for chemical industries",
    category: "Enterprise software",
    description:
      "An AI-powered CRM application designed for chemical manufacturers, featuring customer management, product management, sales tracking, quotations, sales forecasting, reorder windows and workflow automation.",
    figures: [
      { value: "20", label: "PostgreSQL tables with Alembic migrations" },
      { value: "5", label: "Role-based access levels" },
      { value: "6", label: "Configurable automation rules" },
      { value: "175 + 32", label: "Backend + frontend tests" },
    ],
    highlights: [
      "FastAPI backend with permissions enforced on the server and tenant isolation",
      "Secure authentication with bcrypt, JWT, login rate limiting and account lockout",
      "Quotation builder with GST, approval workflow and PDF export",
      "Sales forecasting with a backtested baseline, plus per-customer reorder windows",
      "Automation worker that turns overdue invoices, expiring quotes and stalled deals into follow-up tasks",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "React", "Docker", "SQLAlchemy"],
    note: "Status: built through five phases and ready for a supervised pilot. It has not yet been independently proven in a production deployment. Demo data is fictional.",
    repo: "https://github.com/Aditya43Ux/CRM",
    visual: "pipeline",
    caption: "Sales pipeline, quotation to invoice — schematic",
  },
  {
    slug: "rain-risk",
    number: "02",
    name: "Localized Rain Forecasting",
    tagline: "AI-powered hyperlocal rainfall prediction",
    category: "Machine learning · Geospatial",
    description:
      "An intelligent rainfall forecasting system that produces hyperlocal rain probabilities for every ~25 km grid square, up to eight days ahead, and visualises the forecast on an interactive map.",
    figures: [
      { value: "40% → 22%", label: "False rain alarms" },
      { value: "71% → 81%", label: "Daily accuracy on an unseen season" },
      { value: "75,000+", label: "Training samples" },
    ],
    highlights: [
      "LightGBM model that turns ECMWF ensemble forecasts into rain probabilities",
      "Trained against NASA satellite rainfall (GPM IMERG)",
      "FastAPI + PostGIS service that serves the forecast grid as GeoJSON",
      "Interactive map with place search, week playback, nearby squares and an 8-day chart",
    ],
    stack: ["Python", "LightGBM", "FastAPI", "PostGIS", "React"],
    repo: "https://github.com/Aditya43Ux/rain-risk",
    visual: "grid",
    caption: "Chance of rain per grid square — illustration",
  },
  {
    slug: "sales-forecasting",
    number: "03",
    name: "Sales Forecasting",
    tagline: "Demand forecasting & Power BI dashboard",
    category: "Data analytics · Forecasting",
    description:
      "A sales analytics and demand forecasting application combining machine learning with interactive business intelligence dashboards, built from an analysis notebook and a Power BI report.",
    highlights: [
      "Sales data analysis across regions, categories, segments and products",
      "Ridge Regression + Gradient Boosting ensemble with time-ordered cross-validation",
      "Demand forecasts over 3, 6 and 12 months with approximate intervals",
      "Inventory insights: safety stock and reorder points per product and region",
      "Model evaluation with R², MAE, RMSE, MAPE and feature importance",
    ],
    stack: ["Python", "FastAPI", "Pandas", "Scikit-learn", "Power BI", "Next.js", "TypeScript"],
    note: "Data: uses the Superstore schema with synthetic sample data, so the reported scores describe that sample, not a real business.",
    repo: "https://github.com/Aditya43Ux/Sales-Forecasting",
    visual: "forecast",
    caption: "History, forecast and interval — illustration",
  },
  {
    slug: "ai-news-intelligence",
    number: "04",
    name: "AI News Intelligence",
    tagline: "Classification, sentiment & trend forecasting",
    category: "NLP · Deep learning",
    description:
      "A news intelligence platform that classifies articles by topic, scores their sentiment and forecasts news volume, with deep-learning models served by a FastAPI backend to a React dashboard.",
    highlights: [
      "TextCNN topic classifier: World, Sports, Business, Sci/Tech",
      "Bidirectional LSTM sentiment model",
      "LSTM forecaster for a seven-day news-volume outlook",
      "Health, version and readiness endpoints, with a rule-based fallback when model files are absent",
    ],
    stack: ["Python", "PyTorch", "FastAPI", "React", "Tailwind CSS"],
    repo: "https://github.com/Aditya43Ux/AI-News-Intelligence-System",
    visual: "network",
    caption: "Three models, one API — schematic",
  },
];
