export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  tech: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Skill {
  name: string;
  level: number; // 1-100
  years: string;
}

export enum SocialPlatform {
  Instagram = 'Instagram',
  Twitter = 'Twitter',
  WhatsApp = 'WhatsApp',
  Email = 'Email'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}