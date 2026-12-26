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
  portfolioUrl?: string;
  image: string;
  social: {
    linkedin: string;
  };
}

export const team: TeamMember[] = [
  {
    name: "Abdallah M Farouk",
    role: "Full-Stack Web Developer (MERN)",
    portfolioUrl: "https://abdallah-portfolio-topaz.vercel.app/",
    image: abdallahMFarouk,
    social: {
      linkedin: "https://www.linkedin.com/in/abdallah-m-farouk-8959b1300/",
    },
  },
  {
    name: "Omar Fathy",
    role: "AI & Computer Vision Developer",
    image: omarFathy,
    social: {
      linkedin: "https://www.linkedin.com/in/omar-mohamed-61194b361/",
    },
  },
  {
    name: "Omar Mostafa",
    role: "Cybersecurity & Web Security Specialist",
    image: omarMostafa,
    social: {
      linkedin: "https://www.linkedin.com/in/omar-mostafa-61975b35a/",
    },
  },
  {
    name: "Ahmed Mostafa",
    role: "Front-End Developer & Graphic Designer",
    image: ahmedMostafa,
    social: {
      linkedin: "https://www.linkedin.com/in/ahmed-mostafa-a96486380/",
    },
  },
  {
    name: "Mostafa Khaled",
    role: "Front-End & AI/ML Developer",
    image: mostafaKhaled,
    social: {
      linkedin: "https://www.linkedin.com/in/mostafa-khaled-020341388/",
    },
  },
  {
    name: "Adham Ashraf",
    role: "AI/ML Developer & Video Editor",
    image: adhamAshraf,
    social: {
      linkedin: "https://www.linkedin.com/in/adham0a/",
    },
  },
  {
    name: "Mohamed Ghanem",
    role: "Public Relations Specialist",
    image: mohamedGhanem,
    social: {
      linkedin: "https://www.linkedin.com/in/mohamed-ghanem-051010348/",
    },
  },
  {
    name: "Omar Wannas",
    role: "Core Team Member",
    image: omarWannas,
    social: {
      linkedin: "https://www.linkedin.com/in/omar-khaled-2b6345388/",
    },
  },
];
