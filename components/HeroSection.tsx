import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const FloatingPuzzlePiece = ({ className, style }: { className?: string, style?: any }) => (
  <motion.div style={style} className={`absolute opacity-60 mix-blend-multiply ${className}`}>
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-current">
        <path d="M35 25C35 16.7 41.7 10 50 10C58.3 10 65 16.7 65 25V35H75C83.3 35 90 41.7 90 50C90 58.3 83.3 65 75 65H65V75C65 83.3 58.3 90 50 90C41.7 90 35 83.3 35 75V65H25C16.7 65 10 58.3 10 50C10 41.7 16.7 35 25 35H35V25Z"/>
      </svg>
  </motion.div>
);

export const HeroSection = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <div className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-gradient-to-b from-blue-400 to-blue-200">
      
      {/* Puzzle Shapes (Parallax) */}
      <FloatingPuzzlePiece 
        style={{ y: y1, rotate: 15 }} 
        className="top-20 left-10 w-32 h-32 text-yellow-300 blur-sm" 
      />
      <FloatingPuzzlePiece 
        style={{ y: y2, rotate: -15 }} 
        className="bottom-20 right-10 w-48 h-48 text-red-300 blur-md" 
      />
       <FloatingPuzzlePiece 
        style={{ y: y1, x: 50, rotate: 45 }} 
        className="top-1/4 right-1/4 w-24 h-24 text-green-300 blur-sm" 
      />
      
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/apae-love/1920/1080" 
          alt="Crianças brincando" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-900/40 backdrop-blur-[2px]"></div>
      </div>

      {/* Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-white backdrop-blur-md border border-white/30 text-sm font-bold mb-4 uppercase tracking-widest">
            Juntos somos mais fortes
          </span>
          <h1 className="text-5xl md:text-7xl font-fredoka font-bold text-white mb-6 drop-shadow-lg leading-tight">
            Cultivando <span className="text-yellow-300">Amor</span> <br/> e Inclusão
          </h1>
          <p className="text-lg md:text-2xl text-white/90 font-nunito mb-8 max-w-2xl mx-auto leading-relaxed">
            A APAE transforma vidas através da dedicação, do respeito e da valorização de cada ser humano.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-yellow-400 text-yellow-900 font-fredoka font-bold py-4 px-8 rounded-full shadow-xl hover:bg-yellow-300 transition-colors text-lg"
            >
              Conheça Nossos Projetos
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 font-fredoka font-bold py-4 px-8 rounded-full shadow-xl hover:bg-gray-50 transition-colors text-lg"
            >
              Seja um Voluntário
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};