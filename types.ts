
export enum Tab {
  Dashboard = 'dashboard',
  Chat = 'chat',
  Image = 'image',
  Voice = 'voice',
  Video = 'video',
  Admin = 'admin',
  Login = 'login'
}

export type UserRole = 'student' | 'admin';

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  venue: string;
  club: string;
  registerLink: string;
  imageUrl: string;
  category: 'Technical' | 'Cultural' | 'AI' | 'Sports';
  icon: string;
}
