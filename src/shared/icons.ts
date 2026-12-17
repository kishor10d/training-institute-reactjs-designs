import {
  Award, BadgeCheck, Bot, BookOpen, Briefcase, Building2, CalendarCheck, Cloud, Code, Compass, FileCheck, GraduationCap,
  Handshake, HeartHandshake, Laptop, Lightbulb, LineChart, Map, MessageCircle, Mic, PenTool, Presentation, Rocket, School,
  Search, ShieldCheck, Sparkles, Star, Target, Trophy, Users, Workflow, type LucideIcon,
} from 'lucide-react';

/** Data files reference icons by key so the data stays plain. */
export const icons = {
  award: Award, badge: BadgeCheck, bot: Bot, book: BookOpen, briefcase: Briefcase, building: Building2, calendar: CalendarCheck,
  cloud: Cloud, code: Code, compass: Compass, certificate: FileCheck, graduation: GraduationCap, handshake: Handshake,
  heart: HeartHandshake, laptop: Laptop, lightbulb: Lightbulb, chart: LineChart, map: Map, chat: MessageCircle, mic: Mic,
  pen: PenTool, presentation: Presentation, rocket: Rocket, school: School, search: Search, shield: ShieldCheck,
  sparkles: Sparkles, star: Star, target: Target, trophy: Trophy, users: Users, workflow: Workflow,
} satisfies Record<string, LucideIcon>;

export type IconKey = keyof typeof icons;
