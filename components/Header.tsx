import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageView } from '../types';

interface HeaderProps {
  currentPage: PageView;
  setPage: (page: PageView) => void;
}

// Custom Sunflower Icon Component
const SunflowerIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Petals */}
    <path d="M50 20C53 10 63 10 66 20C70 15 78 20 75 25C82 23 88 30 83 35C90 36 92 45 86 48C92 52 90 61 83 63C87 68 81 76 75 74C77 81 69 87 64 83C63 90 54 92 50 85C46 92 37 90 36 83C31 87 23 81 25 74C19 76 13 68 17 63C10 61 8 52 14 48C8 45 10 36 17 35C12 30 18 23 25 25C22 20 30 15 34 20C37 10 47 10 50 20Z" fill="#FBBF24" stroke="#D97706" strokeWidth="2" strokeLinejoin="round"/>
    {/* Center */}
    <circle cx="50" cy="52" r="16" fill="#78350F" stroke="#451a03" strokeWidth="2"/>
    {/* Dots in center */}
    <circle cx="45" cy="48" r="2" fill="#92400e"/>
    <circle cx="55" cy="48" r="2" fill="#92400e"/>
    <circle cx="45" cy="56" r="2" fill="#92400e"/>
    <circle cx="55" cy="56" r="2" fill="#92400e"/>
    <circle cx="50" cy="52" r="2" fill="#92400e"/>
  </svg>
);

export const Header: React.FC<HeaderProps> = ({ currentPage, setPage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Nav items configuration
  const navItems: { id: PageView; label: string }[] = [
    { id: 'home', label: 'Início' },
    { id: 'calendar', label: 'Calendário' },
    { id: 'gallery', label: 'Galeria' },
    { id: 'games', label: 'Jogos' },
    { id: 'about', label: 'Sobre' },
  ];

  const handleNav = (page: PageView) => {
    setPage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleKeyDown = (e: React.KeyboardEvent, page: PageView) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleNav(page);
    }
  };

  const donationLink = "https://docs.google.com/forms/d/e/1FAIpQLSftSszzz78bljMzFoVDeQerexr0mDlxP5XuZxT-zyLDnssndQ/viewform";
  
  // Header is always white now
  const textColor = 'text-gray-600 hover:text-blue-500';
  const logoColor = 'text-gray-800';
  const menuIconColor = 'text-gray-800';

  return (
    <nav className="fixed w-full z-40 bg-white/95 backdrop-blur-md shadow-md py-2 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo Area */}
        <div 
          className="flex items-center gap-3 cursor-pointer group rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 p-1" 
          onClick={() => handleNav('home')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => handleKeyDown(e, 'home')}
          aria-label="Ir para a página inicial"
        >
          <div className="relative">
            <SunflowerIcon className="w-10 h-10 group-hover:rotate-12 transition-transform duration-500 ease-in-out" />
          </div>
          <div className="flex flex-col">
            <span className={`text-2xl font-fredoka font-bold ${logoColor} leading-none`}>
              APAE
            </span>
            <span className="text-[10px] font-bold text-yellow-600 tracking-wider uppercase">Santa Maria de Itabira</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`font-nunito font-bold text-lg transition-colors relative group px-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-yellow-400 ${
                currentPage === item.id ? 'text-yellow-600' : textColor
              }`}
            >
              {item.label}
              {currentPage === item.id && (
                <motion.div 
                  layoutId="underline"
                  className="absolute bottom-1 left-4 right-4 h-1 bg-yellow-400 rounded-full"
                />
              )}
            </button>
          ))}
          <a 
            href={donationLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-yellow-400 text-yellow-900 font-bold py-2 px-6 rounded-full shadow-lg hover:bg-yellow-300 hover:scale-105 transition-all transform font-fredoka focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 inline-block"
          >
            Doar Agora
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 ${menuIconColor}`}
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white shadow-lg overflow-hidden border-t"
          >
            <div className="flex flex-col p-4 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`text-left font-fredoka font-bold text-xl py-2 px-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 ${
                    currentPage === item.id ? 'text-blue-500' : 'text-gray-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <a 
                href={donationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-yellow-400 text-yellow-900 font-bold py-3 rounded-xl shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 text-center block"
              >
                Doar Agora
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};