export interface Experience {
  id: string;
  title: string;
  company: string;
  duration: string;
  status: "completed" | "current";
  bullets: string[];
}

export const experiences: Experience[] = [
  {
    id: "pulse-telesystems",
    title: "Machine Learning Intern",
    company: "Pulse Telesystems Pvt. Ltd.",
    duration: "1 month",
    status: "completed",
    bullets: [
      "Built and optimized automated IVR/voice-bot systems with ML-based intent classification in Python",
      "Designed structured call-flow state machines; implemented LLM fallbacks for low-confidence inputs",
      "Improved IVR accuracy by 25% for short utterances, keypad inputs, and real telecom scenarios",
      "Reduced misrouted calls by 18% through improved intent classification thresholds",
    ],
  },
  {
    id: "elevate-labs-python",
    title: "Python Development Intern",
    company: "Elevate Labs",
    duration: "Completed",
    status: "completed",
    bullets: [
      "Backend scripting and automation for internal tools and APIs",
      "Used requests, json, BeautifulSoup for scraping, parsing, and data integration",
      "Automated 5+ manual reporting workflows, saving 10+ hours/week for the operations team",
    ],
  },
  {
    id: "elevate-labs-ml",
    title: "Machine Learning Intern",
    company: "Elevate Labs",
    duration: "Completed",
    status: "completed",
    bullets: [
      "Built and tested ML models on structured/unstructured datasets",
      "Preprocessing, feature engineering, and evaluation of classification models (SVM, KNN, ensemble methods)",
      "Improved model F1-score by 12% through tuning and validation",
      "Reduced overfitting by 8% using cross-validation and regularization",
    ],
  },
  {
    id: "skillcraft",
    title: "Machine Learning Intern",
    company: "Skillcraft Technology",
    duration: "Completed",
    status: "completed",
    bullets: [
      "Four core projects: Linear Regression, K-Means Clustering, SVM Image Classifier, Hand Gesture Recognition",
      "Stack: Python, Scikit-Learn, Pandas, NumPy, Matplotlib, OpenCV",
      "Achieved 84% average accuracy across all classification models",
      "Reduced processing time by 20% through feature engineering",
    ],
  },
];
