import abdallahMFarouk from '../assets/abdallah-m-farouk.webp';
import adhamAshraf from '../assets/adham-ashraf.webp';
import ahmedMostafa from '../assets/ahmed-mostafa.webp';
import mohamedGhanem from '../assets/mohamed-ghanem.webp';
import mostafaKhaled from '../assets/mostafa-khaled.webp';
import omarFathy from '../assets/omar-fathy.webp';
import omarMostafa from '../assets/omar-mostafa.webp';
import omarWannas from '../assets/omar-wannas.webp';

export interface TeamMember {
  name: string;
  role: string;
  specialty?: string;
  image: string;
  social: {
    linkedin: string;
    github: string;
  };
}

export const team: TeamMember[] = [
  {
    name: "Abdallah M Farouk",
    role: "Front-End Lead & UI/UX Strategist",
    specialty: "Distributed Systems & Kubernetes",
    image: abdallahMFarouk,
    social: {
      linkedin: "https://www.linkedin.com/in/abdallah-m-farouk-8959b1300/",
      github: "https://github.com/abdallahfarouk959-star",
    },
  },
  {
    name: "Omar Fathy",
    role: "Back-End Lead & API Architect",
    specialty: "React Ecosystem & Node.js Optimization",
    image: omarFathy,
    social: {
      linkedin: "https://www.linkedin.com/in/omar-mohamed-61194b361/",
      github: "https://github.com/omar-fathy",
    },
  },
  {
    name: "Omar Mostafa",
    role: "Security Lead",
    specialty: "Native Performance & Flutter Systems",
    image: omarMostafa,
    social: {
      linkedin: "https://www.linkedin.com/in/omar-mostafa-61975b35a/",
      github: "https://github.com/omar-fathy",
    },
  },
  {
    name: "Ahmed Mostafa",
    role: "Artificial Intelligence Lead & Graphic Designer",
    specialty: "CI/CD Automation & Zero-Trust Security",
    image: ahmedMostafa,
    social: {
      linkedin: "https://www.linkedin.com/in/ahmed-mostafa-a96486380/",
      github: "https://github.com/ahmed-mostafa",
    },
  },
  {
    name: "Mostafa Khaled",
    role: "DevOps & Security Lead",
    image: mostafaKhaled,
    social: {
      linkedin: "https://www.linkedin.com/in/mostafa-khaled-020341388/",
      github: "https://github.com/mostafa-khaled",
    },
  },
  {
    name: "Adham Ashraf",
    role: "Artificial Intelligence Lead & Data Analyst",
    image: adhamAshraf,
    social: {
      linkedin: "https://www.linkedin.com/in/adham0a/",
      github: "https://github.com/adham-ashraf",
    },
  },
  {
    name: "Mohamed Ghanem",
    role: "DevOps & Security Lead",
    specialty: "CI/CD Automation & Zero-Trust Security",
    image: mohamedGhanem,
    social: {
      linkedin: "https://www.linkedin.com/in/mohamed-ghanem-051010348/",
      github: "https://github.com/mohamed-ghanem",
    },
  },
  {
    name: "Omar Wannas",
    role: "Back-End Lead & API Architect",
    specialty: "React Ecosystem & Node.js Optimization",
    image: omarWannas,
    social: {
      linkedin: "https://www.linkedin.com/in/omar-khaled-2b6345388/",
      github: "https://github.com/omar-fathy",
    },
  },
];
