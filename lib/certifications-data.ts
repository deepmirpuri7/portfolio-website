export interface Certification {
  id: string;
  title: string;
  provider: string;
  instructor?: string;
}

export const certifications: Certification[] = [
  {
    id: "python-bootcamp",
    title: "Complete Python Bootcamp",
    provider: "Udemy",
    instructor: "Jose Portilla",
  },
  {
    id: "ai-agentic-genai",
    title: "Artificial Intelligence, Agentic AI, Generative AI & RL",
    provider: "Udemy",
    instructor: "SuperDataScience",
  },
  {
    id: "graphic-design",
    title: "Graphic Designing Masterclass (Photoshop, InDesign, Illustrator)",
    provider: "Udemy",
  },
  {
    id: "cpp-course",
    title: "Complete C++ Course",
    provider: "SSI Computer Education, Anna Nagar",
  },
  {
    id: "nvidia-genai",
    title: "Generative AI",
    provider: "NVIDIA Self-Paced Training",
  },
  {
    id: "ml-basics",
    title: "Machine Learning Basics",
    provider: "TensorFlow (freeCodeCamp)",
  },
  {
    id: "arduino-workshop",
    title: "Arduino Prototyping Workshop",
    provider: "IIT Madras",
  },
  {
    id: "python-complete",
    title: "Complete Python Course",
    provider: "SSI Computer Education, Anna Nagar",
  },
];
