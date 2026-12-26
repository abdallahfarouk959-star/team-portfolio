import dawaiCover from '../assets/projects/dawaii/cover.webp';
import etqanCover from '../assets/projects/etqan/cover.webp';
import aswanCover from '../assets/projects/eha/cover.webp';

export interface CaseStudy {
  id: string;
  title: string;
  arabicLabel?: string;
  category: string;
  language: string;
  demo: string;
  cover: string;
  gallery?: string[];
  description: string;
  highlights: string[];
  stack: string[];
  stats?: { value: string; label: string }[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'dawai',
    title: 'Dawai',
    arabicLabel: 'دوائي',
    category: 'Full-Stack HealthTech Platform',
    language: 'AR · RTL',
    demo: 'https://dawai-ivory.vercel.app/',
    cover: dawaiCover,
    description: 'Helps users in Egypt explore medicine prices, compare potential alternatives, and review safety warnings.',
    highlights: [
      'Medicine search and price comparison',
      'Drug alternatives and safety warnings',
      'Location-based pharmacy discovery',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'FastAPI', 'SQLAlchemy', 'SQLite', 'Supabase', 'Leaflet', 'Cloudflare R2'],
    stats: [
      { value: '30,401', label: 'Medicines & products' },
      { value: '26,661', label: 'Product images' },
      { value: '189', label: 'Safety rules' },
    ],
  },
  {
    id: 'etqan',
    title: 'ETQAN',
    arabicLabel: 'إتقان',
    category: 'Full-Stack EdTech Platform',
    language: 'AR · RTL',
    demo: 'https://etqan-staging.etqan-ao.workers.dev/',
    cover: etqanCover,
    description: 'Helps university students study course materials, take interactive exams, and review their results.',
    highlights: [
      'Subject and study material browsing',
      'Interactive exams and results review',
      'Student dashboard and guest access',
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Cloudflare Workers', 'R2', 'KaTeX'],
  },
  {
    id: 'egypt-holiday-aswan',
    title: 'Egypt Holiday Aswan',
    category: 'Travel & Tourism Web App',
    language: 'EN · FR',
    demo: 'https://egyptholidaysaswan.com/',
    cover: aswanCover,
    description: 'Discover Egypt through curated tour packages, destination guides, and Nile cruise experiences.',
    highlights: [
      'Destination and tour browsing',
      'Nile cruise catalog and details',
      'Travel packages and special offers',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Express', 'i18next', 'Motion', 'Vercel'],
  },
];
