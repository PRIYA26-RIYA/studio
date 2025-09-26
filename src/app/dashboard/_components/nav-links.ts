import { Newspaper, FolderKanban, GraduationCap, Calculator, BookCopy, CalendarDays, Users, type LucideIcon } from 'lucide-react';

type NavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const navLinks: NavLink[] = [
  { href: '/dashboard', label: 'Daily Updates', icon: Newspaper },
  { href: '/dashboard/repository', label: 'Repository', icon: FolderKanban },
  { href: '/dashboard/results', label: 'Results', icon: GraduationCap },
  { href: '/dashboard/calculator', label: 'GPA Calculator', icon: Calculator },
  { href: '/dashboard/syllabus', label: 'Syllabus', icon: BookCopy },
  { href: '/dashboard/timetable', label: 'Timetable', icon: CalendarDays },
  { href: '/dashboard/community', label: 'Community', icon: Users },
];
