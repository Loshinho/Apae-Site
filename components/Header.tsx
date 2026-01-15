import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageView } from '../types';

interface HeaderProps {
  currentPage: PageView;
  setPage: (page: PageView) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, setPage }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'py-2' : 'py-4 md:py-6'}`}
      >
        <div className={`max-w-7xl mx-auto px-6 transition-all duration-300`}>
          <div className={`glass rounded-full px-6 py-3 flex items-center justify-between ${scrolled ? 'bg-white/60' : 'bg-white/30'}`}>
            
            {/* Logo */}
            <div 
              className="flex items-center gap-3 cursor-pointer group" 
              onClick={() => handleNav('home')}
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-400 to-purple-500 flex items-center justify-center text-white font-black text-xl shadow-lg group-hover:scale-110 transition-transform">
                A
              </div>
              <div className="flex flex-col">
                <h1 className="text-xl font-bold text-gray-800 tracking-tight group-hover:text-blue-600 transition-colors">APAE</h1>
                <span className="text-[10px] text-gray-500 font-medium tracking-widest uppercase">Sta. Maria de Itabira</span>
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 relative overflow-hidden ${
                    currentPage === item.id 
                      ? 'text-white bg-gray-800 shadow-md' 
                      : 'text-gray-600 hover:bg-white/50 hover:text-blue-600'
                  }`}
                >
                  {item.label}
                  {currentPage === item.id && (
                    <motion.div 
                      layoutId="activePill"
                      className="absolute inset-0 bg-blue-500/10 rounded-full z-[-1]" 
                    />
                  )}
                </button>
              ))}
              <a 
                href="https://docs.google.com/forms/d/e/1FAIpQLSftSszzz78bljMzFoVDeQerexr0mDlxP5XuZxT-zyLDnssndQ/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-4 px-6 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold text-sm shadow-lg hover:shadow-xl hover:scale-105 transition-all"
              >
                DOAR
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 shadow-inner active:scale-95 transition-transform"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white/80 backdrop-blur-xl flex flex-col items-center justify-center"
          >
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-gray-500 hover:text-red-500 transition-colors"
            >
              <X size={24} />
            </button>

            <div className="flex flex-col gap-6 text-center">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => handleNav(item.id)}
                  className={`text-3xl font-bold tracking-tight ${
                    currentPage === item.id ? 'text-blue-600' : 'text-gray-400'
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
              
              <motion.a 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                href="https://docs.google.com/forms/d/e/1FAIpQLSftSszzz78bljMzFoVDeQerexr0mDlxP5XuZxT-zyLDnssndQ/viewform"
                target="_blank"
                className="mt-8 px-10 py-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold text-xl shadow-2xl"
              >
                Faça sua Doação
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};