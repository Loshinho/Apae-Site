
export type PageView = 'home' | 'gallery' | 'games' | 'about' | 'calendar' | 'admin';

export interface NewsItem {
  id: number;
  title: string;
  date: string;
  summary: string;
  image: string;
  category: 'Evento' | 'Notícia' | 'Aviso';
}

export interface Game {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  color: string;
  type: 'memory' | 'math' | 'drawing' | 'wordsearch' | 'colors' | 'flappy' | 'snake' | 'bubble';
}

export interface GalleryImage {
  id: number;
  url: string;
  caption: string;
}

// Interfaces for specific games
export interface MemoryCard {
  id: number;
  value: string; // Will store image URL
  isFlipped: boolean;
  isMatched: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface CalendarEvent {
  month: string;
  events: {
    day: string;
    title: string;
    type: 'holiday' | 'activity' | 'meeting';
  }[];
}

export interface InstaPost {
  id: number;
  image: string;
  caption: string;
  likes: number;
}

export interface AppContextType {
  news: NewsItem[];
  addNews: (item: Omit<NewsItem, 'id'>) => void;
  deleteNews: (id: number) => void;
  calendar: CalendarEvent[];
  updateCalendar: (data: CalendarEvent[]) => void;
  isAdmin: boolean;
  login: () => void;
  logout: () => void;
}
