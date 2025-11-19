import { LucideIcon } from 'lucide-react';

export type PageRoute = 'home' | 'projects' | 'about' | 'partners' | 'contact';

export interface NavItem {
  id: PageRoute;
  label: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Project {
  title: string;
  description: string;
  category: string;
  image: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
