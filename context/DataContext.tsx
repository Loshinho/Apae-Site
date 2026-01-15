import React, { createContext, useContext, useState, useEffect } from 'react';
import { NEWS_DATA, CALENDAR_EVENTS } from '../constants';
import { AppContextType, NewsItem, CalendarEvent } from '../types';

const DataContext = createContext<AppContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize state from LocalStorage or fall back to constants
  const [news, setNews] = useState<NewsItem[]>(() => {
    const saved = localStorage.getItem('apae_news');
    return saved ? JSON.parse(saved) : NEWS_DATA;
  });

  const [calendar, setCalendar] = useState<CalendarEvent[]>(() => {
    const saved = localStorage.getItem('apae_calendar');
    return saved ? JSON.parse(saved) : CALENDAR_EVENTS;
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('apae_admin_session') === 'true';
  });

  // Persist changes
  useEffect(() => {
    localStorage.setItem('apae_news', JSON.stringify(news));
  }, [news]);

  useEffect(() => {
    localStorage.setItem('apae_calendar', JSON.stringify(calendar));
  }, [calendar]);

  useEffect(() => {
    localStorage.setItem('apae_admin_session', String(isAdmin));
  }, [isAdmin]);

  const addNews = (item: Omit<NewsItem, 'id'>) => {
    const newItem = { ...item, id: Date.now() };
    setNews(prev => [newItem, ...prev]);
  };

  const deleteNews = (id: number) => {
    setNews(prev => prev.filter(n => n.id !== id));
  };

  const updateCalendar = (data: CalendarEvent[]) => {
    setCalendar(data);
  };

  const login = () => setIsAdmin(true);
  const logout = () => setIsAdmin(false);

  return (
    <DataContext.Provider value={{ news, addNews, deleteNews, calendar, updateCalendar, isAdmin, login, logout }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within a DataProvider');
  return context;
};
