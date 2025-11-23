import { LucideIcon } from 'lucide-react';

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  image: string;
  category: string;
  attendees: number;
}

export interface Community {
  id: string;
  name: string;
  description: string;
  members: number;
  image: string;
  isPrivate?: boolean;
}

export interface Business {
  id: string;
  name: string;
  category: string;
  rating: number;
  location: string;
  image: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon?: LucideIcon;
}
