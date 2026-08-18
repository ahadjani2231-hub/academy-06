import {
  Atom,
  Code2,
  Palette,
  Brain,
  LineChart,
  Microscope,
  BookOpen,
  Users,
  Trophy,
  GraduationCap,
  Quote,
  ArrowRight,
  ArrowUpRight,
  Star,
  CheckCircle2,
  CalendarDays,
  Phone,
  Mail,
  MapPin,
} from 'lucide-react';

export type IconType = typeof Atom;

export interface Program {
  icon: typeof Atom;
  title: string;
  description: string;
  duration: string;
  level: string;
  accent: string;
}

export const programs: Program[] = [
  {
    icon: Code2,
    title: 'Computer Science & AI',
    description:
      'From algorithms to neural networks — build the systems that power tomorrow.',
    duration: '4 Years',
    level: 'B.Sc.',
    accent: 'navy',
  },
  {
    icon: Atom,
    title: 'Quantum Engineering',
    description:
      'Explore the frontier of matter, energy and computation at the smallest scales.',
    duration: '3 Years',
    level: 'M.Sc.',
    accent: 'accent',
  },
  {
    icon: Palette,
    title: 'Digital Design',
    description:
      'Merge artistry with technology to craft interfaces people love to use.',
    duration: '2 Years',
    level: 'Diploma',
    accent: 'navy',
  },
  {
    icon: Brain,
    title: 'Cognitive Psychology',
    description:
      'Understand the mind — perception, memory and the science of learning itself.',
    duration: '4 Years',
    level: 'B.Sc.',
    accent: 'accent',
  },
  {
    icon: LineChart,
    title: 'Financial Analytics',
    description:
      'Turn data into decisions with rigorous quantitative and economic training.',
    duration: '3 Years',
    level: 'M.Sc.',
    accent: 'navy',
  },
  {
    icon: Microscope,
    title: 'Biomedical Research',
    description:
      'Investigate life at the molecular level and shape the future of medicine.',
    duration: '5 Years',
    level: 'Ph.D.',
    accent: 'accent',
  },
];

export interface Teacher {
  name: string;
  title: string;
  specialty: string;
  image: string;
  experience: string;
}

export const teachers: Teacher[] = [
  {
    name: 'Dr. Amara Okafor',
    title: 'Dean of Computer Science',
    specialty: 'Machine Learning',
    image:
      'https://images.pexels.com/photos/13801472/pexels-photo-13801472.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    experience: '18 yrs',
  },
  {
    name: 'Prof. Daniel Chen',
    title: 'Director, Quantum Lab',
    specialty: 'Theoretical Physics',
    image:
      'https://images.pexels.com/photos/37148308/pexels-photo-37148308.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    experience: '22 yrs',
  },
  {
    name: 'Dr. Sofia Marchetti',
    title: 'Chair of Cognitive Science',
    specialty: 'Neural Systems',
    image:
      'https://images.pexels.com/photos/7316732/pexels-photo-7316732.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    experience: '15 yrs',
  },
  {
    name: 'Prof. Marcus Reid',
    title: 'Lead Researcher, Biomed',
    specialty: 'Genomics',
    image:
      'https://images.pexels.com/photos/7446948/pexels-photo-7446948.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    experience: '20 yrs',
  },
];

export interface Stat {
  icon: typeof Users;
  value: number;
  suffix: string;
  label: string;
}

export const stats: Stat[] = [
  { icon: Users, value: 12400, suffix: '+', label: 'Active Students' },
  { icon: GraduationCap, value: 98, suffix: '%', label: 'Graduation Rate' },
  { icon: Trophy, value: 347, suffix: '', label: 'Awards Won' },
  { icon: BookOpen, value: 86, suffix: '', label: 'Programs Offered' },
];

export interface Result {
  name: string;
  achievement: string;
  detail: string;
  year: string;
  image: string;
}

export const results: Result[] = [
  {
    name: 'Layla Hassan',
    achievement: 'Rhodes Scholar 2025',
    detail: 'Accepted to Oxford for graduate research in computational biology.',
    year: '2025',
    image:
      'https://images.pexels.com/photos/4943613/pexels-photo-4943613.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Ethan Park',
    achievement: 'NASA Internship',
    detail: 'Selected from 12,000 applicants for the JPL robotics program.',
    year: '2024',
    image:
      'https://images.pexels.com/photos/8199620/pexels-photo-8199620.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Priya Nair',
    achievement: 'Startup Funded — $4.2M',
    detail: 'Her EdTech platform raised seed funding led by Sequoia.',
    year: '2025',
    image:
      'https://images.pexels.com/photos/9572700/pexels-photo-9572700.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const heroImage =
  'https://images.pexels.com/photos/8199651/pexels-photo-8199651.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export const graduationImage =
  'https://images.pexels.com/photos/7972741/pexels-photo-7972741.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export const lectureImage =
  'https://images.pexels.com/photos/8197553/pexels-photo-8197553.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

export const navLinks = [
  { label: 'Programs', href: '#programs' },
  { label: 'Faculty', href: '#faculty' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Results', href: '#results' },
  { label: 'Admissions', href: '#admissions' },
];

export { Quote, ArrowRight, ArrowUpRight, Star, CheckCircle2, CalendarDays, Phone, Mail, MapPin };
