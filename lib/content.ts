// Semua isi portofolio ada di file ini. Ubah teks di sini, tampilan akan ikut berubah.
import {
  BrainCircuit,
  Clapperboard,
  Dumbbell,
  HeartPulse,
  LayoutTemplate,
  ScanFace,
  Server,
  Wallet,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import type { Brand } from '@/components/BrandIcon';

export const profile = {
  name: 'Ahmad Rizal Dwi Nugraha',
  // Peran di hero dipecah menjadi dua baris.
  roleLines: ['AHMAD RIZAL', 'DWI NUGRAHA'] as const,
  nickname: 'ijal',
  role: 'Backend & Full-stack Developer',
  intro:
    'Informatics student at Universitas AMIKOM Yogyakarta. I build web apps from the server to the interface, and I am currently diving into data and AI Engineering.',
  about:
    'I moved away from home to study at Universitas AMIKOM Yogyakarta. I love learning new things, and lately I have been diving into data and AI Engineering. I also enjoy building websites that make everyday work easier. Outside of code, I play games and stay active at the gym.',
  location: 'Yogyakarta, Indonesia',
  timeZone: 'Asia/Jakarta',
  // Isi email supaya tombol kontak membuka email. Jika kosong, tombol mengarah ke GitHub.
  email: 'ahmadrizaldwinugrahaa@gmail.com',
  photo: '/foto-about.jpg',
};

export type Social = { label: string; brand: Brand; handle: string; href: string };

// Kosongkan href untuk menyembunyikan tautan.
export const socials: Social[] = [
  { label: 'GitHub', brand: 'github', handle: '@UjangRondaa', href: 'https://github.com/UjangRondaa' },
  { label: 'LinkedIn', brand: 'linkedin', handle: '', href: '' },
  { label: 'Instagram', brand: 'instagram', handle: '@zallngrii', href: 'https://instagram.com/zallngrii' },
];

export type Project = {
  title: string;
  category: string;
  year: string;
  desc: string;
  tags: string[];
  href: string;
  icon: LucideIcon;
  color: string;
};

export const projects: Project[] = [
  {
    title: 'Facial Emotion Classification',
    category: 'Artificial Intelligence Final Project',
    year: '2026',
    desc: 'A Convolutional Neural Network (CNN) model that recognizes a person\'s emotion from an image of their face.',
    tags: ['Deep Learning', 'CNN', 'Computer Vision'],
    href: 'https://github.com/UjangRondaa/Final-Project-AI',
    icon: ScanFace,
    color: '#8B5CF6',
  },
  {
    title: 'Obesity Status Prediction',
    category: 'Data Mining Midterm Project',
    year: '2026',
    desc: 'A system that predicts a person\'s obesity status using the Random Forest algorithm.',
    tags: ['Machine Learning', 'Random Forest', 'Data Mining'],
    href: 'https://huggingface.co/spaces/ijalkeren/obesityscan',
    icon: HeartPulse,
    color: '#F97316',
  },
  {
    title: 'Gym Data',
    category: 'Personal project',
    year: '2026',
    desc: 'A guide to using gym equipment properly and safely.',
    tags: ['Node.js', 'Express', 'MySQL'],
    href: 'https://ujangrondaa.github.io/repdata-gym/',
    icon: Dumbbell,
    color: '#2EE6D6',
  },
  {
    title: 'Home Wallet',
    category: 'Personal project',
    year: '2026',
    desc: 'A household finance app for recording transactions, managing budgets, and tracking savings goals together with family members.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    href: 'https://ujangrondaa.github.io/Money-management/#/overview',
    icon: Wallet,
    color: '#22C55E',
  },
];

export type SkillGroup = {
  title: string;
  desc: string;
  icon: LucideIcon;
  items: string[];
  // Opsional: alat yang masih didalami. Tampil dengan garis putus-putus dan label "belajar".
  learning?: string[];
};

export const skills: SkillGroup[] = [
  {
    title: 'Backend',
    desc: 'Designing APIs, authentication, and data storage.',
    icon: Server,
    items: ['Node.js', 'Express', 'NestJS', 'MySQL', 'REST API', 'JWT'],
  },
  {
    title: 'Frontend',
    desc: 'Building fast, responsive interfaces.',
    icon: LayoutTemplate,
    items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'GSAP'],
  },
  {
    title: 'Data & AI',
    desc: 'Processing data and training machine learning models.',
    icon: BrainCircuit,
    items: ['Python', 'Jupyter', 'Random Forest', 'CNN', 'Data Mining'],
  },
  {
    title: 'Workflow',
    desc: 'What I use every day.',
    icon: Wrench,
    items: ['Git', 'GitHub', 'VS Code', 'npm'],
  },
  {
    title: 'Editing & Design',
    desc: 'Editing videos and designing interfaces.',
    icon: Clapperboard,
    items: ['CapCut', 'Premiere Pro', 'Figma'],
    learning: ['Figma'],
  },
];

export type Education = {
  period: string;
  school: string;
  // Opsional: logo sekolah di public/pendidikan, misalnya '/pendidikan/amikom.png'.
  // Kosongkan jika belum ada; akan tampil ikon toga sebagai pengganti.
  logo?: string;
  // Opsional: kosongkan jika tidak ingin ditampilkan.
  degree?: string;
  place: string;
  desc?: string;
  // Opsional: mata kuliah, IPK, organisasi, atau prestasi. Kosongkan jika tidak ada.
  highlights?: string[];
};

// Riwayat pendidikan, urutkan dari yang terbaru.
export const education: Education[] = [
  {
    period: '2023 – Present',
    school: 'Universitas AMIKOM Yogyakarta',
    logo: '/pendidikan/amikom.png',
    degree: 'Bachelor of Informatics',
    place: 'Sleman, Yogyakarta',
    desc: 'Studying programming, software engineering, data, and artificial intelligence.',
  },
  {
    period: '2020 – 2023',
    school: 'SMA IT Abu Bakar Boarding School',
    logo: '/pendidikan/abubakar.png',
    place: 'Kulon Progo, Yogyakarta',
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  hours?: number;
  credentialId: string;
  image: string;
  href: string;
};

// Gambar sertifikat ada di public/sertifikat. Urutkan dari yang terbaru.
export const certificates: Certificate[] = [
  {
    title: 'Belajar Strategi Pengembangan Diri',
    issuer: 'Dicoding Indonesia',
    date: '28 September 2026',
    credentialId: 'JMZVLD3MOXN9',
    image: '/sertifikat/dicoding-pengembangan-diri.jpg',
    href: 'https://www.dicoding.com/certificates/JMZVLD3MOXN9',
  },
  {
    title: 'Memulai Pemrograman dengan Python',
    issuer: 'Dicoding Indonesia',
    date: '24 September 2026',
    hours: 60,
    credentialId: 'MRZMV8D2LZYQ',
    image: '/sertifikat/dicoding-python.jpg',
    href: 'https://www.dicoding.com/certificates/MRZMV8D2LZYQ',
  },
  {
    title: 'Belajar Dasar AI',
    issuer: 'Dicoding Indonesia',
    date: '13 September 2026',
    hours: 10,
    credentialId: '81P2K3G9QXOY',
    image: '/sertifikat/dicoding-dasar-ai.jpg',
    href: 'https://www.dicoding.com/certificates/81P2K3G9QXOY',
  },
  {
    title: 'Cabor esports Tekken 8',
    issuer: 'Pekan Olahraga Mahasiswa Daerah (POMDA) DIY',
    date: '08 November 2026',
    credentialId: '-',
    image: '/sertifikat/sertifikat-pomda.jpg',
    href: '/sertifikat/sertifikat-pomda.jpg',
  },
];
