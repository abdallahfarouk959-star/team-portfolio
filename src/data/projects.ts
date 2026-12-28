import dawaiCover from '../assets/projects/dawaii/full.webp';
import etqanCover from '../assets/projects/etqan/full.webp';
import dawaiMobile from '../assets/projects/dawaii/mobile.webp';
import etqanMobile from '../assets/projects/etqan/mobile.webp';

export interface CaseStudy {
  id: string;
  title: string;
  arabicLabel?: string;
  category: string;
  language: string;
  demo: string;
  cover: string;
  mobile: string;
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
    cover: dawaiCover, mobile: dawaiMobile,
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
    demo: 'https://etqan.etqan-ao.workers.dev/',
    cover: etqanCover, mobile: etqanMobile,
    description: 'Helps university students study course materials, take interactive exams, and review their results.',
    highlights: [
      'Subject and study material browsing',
      'Interactive exams and results review',
      'Student dashboard and guest access',
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Cloudflare Workers', 'R2', 'KaTeX'],
  },
];
