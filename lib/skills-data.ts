export interface SkillCategory {
  name: string;
  skills: string[];
  icon: string;
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Languages",
    icon: "Code2",
    skills: ["Python", "Java", "SQL", "MySQL", "C", "C#", "HTML", "Node.js"],
  },
  {
    name: "Machine Learning",
    icon: "Brain",
    skills: [
      "Computer Vision",
      "ML-Driven Automation",
      "Intent Classification",
      "Decision Trees",
      "K-Means Clustering",
      "Google Colab",
      "OpenCV",
      "MediaPipe",
      "LLM Integration",
      "Prompt Engineering",
    ],
  },
  {
    name: "Core Concepts",
    icon: "BookOpen",
    skills: [
      "Data Structures & Algorithms",
      "Machine Learning",
      "Cybersecurity",
      "Android Programming",
      "IoT",
      "Digital Design",
    ],
  },
  {
    name: "Data",
    icon: "Database",
    skills: ["Data Cleaning", "Data Visualization", "SQL/MySQL"],
  },
  {
    name: "Cloud",
    icon: "Cloud",
    skills: ["AWS", "Google Cloud Platform"],
  },
  {
    name: "IoT & Hardware",
    icon: "Cpu",
    skills: ["Raspberry Pi", "Sensor Interfacing", "Arduino Prototyping"],
  },
  {
    name: "Design Tools",
    icon: "Palette",
    skills: ["Canva", "Photoshop", "Illustrator", "InDesign"],
  },
];
