import React from 'react';
import { motion } from 'framer-motion';

const PuzzlePiece = ({ color, x, y, rotate, delay }: { color: string; x: string; y: string; rotate: number; delay: number }) => (
  <motion.div
    className={`absolute w-16 h-16 md:w-24 md:h-24 opacity-10 ${color}`}
    style={{ 
        left: x, 
        top: y,
        maskImage: "url('data:image/svg+xml;utf8,<svg viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M35 25C35 16.7 41.7 10 50 10C58.3 10 65 16.7 65 25V35H75C83.3 35 90 41.7 90 50C90 58.3 83.3 65 75 65H65V75C65 83.3 58.3 90 50 90C41.7 90 35 83.3 35 75V65H25C16.7 65 10 58.3 10 50C10 41.7 16.7 35 25 35H35V25Z\"/></svg>')",
        WebkitMaskImage: "url('data:image/svg+xml;utf8,<svg viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M35 25C35 16.7 41.7 10 50 10C58.3 10 65 16.7 65 25V35H75C83.3 35 90 41.7 90 50C90 58.3 83.3 65 75 65H65V75C65 83.3 58.3 90 50 90C41.7 90 35 83.3 35 75V65H25C16.7 65 10 58.3 10 50C10 41.7 16.7 35 25 35H35V25Z\"/></svg>')",
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat'
    }}
    animate={{ 
      y: [0, -20, 0], 
      rotate: [rotate, rotate + 10, rotate],
    }}
    transition={{ 
      duration: 5, 
      repeat: Infinity, 
      ease: "easeInOut",
      delay: delay 
    }}
  />
);

export const PuzzleBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <PuzzlePiece color="bg-red-500" x="5%" y="10%" rotate={10} delay={0} />
      <PuzzlePiece color="bg-blue-500" x="80%" y="15%" rotate={-10} delay={1} />
      <PuzzlePiece color="bg-yellow-400" x="15%" y="60%" rotate={45} delay={2} />
      <PuzzlePiece color="bg-green-500" x="70%" y="75%" rotate={-20} delay={0.5} />
      <PuzzlePiece color="bg-purple-500" x="40%" y="40%" rotate={0} delay={3} />
    </div>
  );
};