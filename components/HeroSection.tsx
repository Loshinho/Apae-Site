import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const HeroSection = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <div className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
      
      {/* Soft Gradient Background Blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
            animate={{ 
                scale: [1, 1.2, 1], 
                rotate: [0, 90, 0],
                x: [0, 100, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30" 
        />
        <motion.div 
            animate={{ 
                scale: [1, 1.1, 1], 
                x: [0, -50, 0], 
                y: [0, 50, 0] 
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30" 
        />
        <motion.div 
            animate={{ 
                scale: [1, 1.3, 1],
                y: [0, -100, 0]
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute top-[20%] left-[20%] w-[400px] h-[400px] bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30" 
        />
      </div>

      <div className="relative z-10 container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-left"
        >
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block px-4 py-2 rounded-full bg-white/50 backdrop-blur-sm border border-white/60 text-blue-600 font-semibold text-sm mb-6 shadow-sm"
            >
                ✨ Transformando Vidas Desde 2024
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-800 leading-tight mb-6 tracking-tight">
                Amor & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
                    Inclusão.
                </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-lg">
                Um espaço dedicado a acolher, ensinar e celebrar as diferenças. Juntos construímos um futuro onde cada conquista é gigante.
            </p>
            
            <div className="flex gap-4">
                <motion.button 
                    whileHover={{ scale: 1.05, boxShadow: "0 20px 30px -10px rgba(59, 130, 246, 0.3)" }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 rounded-2xl bg-blue-600 text-white font-bold text-lg shadow-blue-200 shadow-xl transition-all"
                >
                    Nossos Projetos
                </motion.button>
                <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 rounded-2xl bg-white text-gray-700 font-bold text-lg shadow-lg border border-gray-100 transition-all hover:bg-gray-50"
                >
                    Seja Voluntário
                </motion.button>
            </div>
        </motion.div>

        {/* Floating Cards / Parallax Element */}
        <motion.div style={{ y: y1, opacity }} className="relative hidden md:block h-[600px]">
            {/* Main Image */}
            <div className="absolute top-10 right-10 w-[400px] h-[500px] rounded-[40px] overflow-hidden shadow-2xl border-[8px] border-white/40">
                <img 
                    src="https://images.unsplash.com/photo-1555662762-b948756315ee?q=80&w=1000&auto=format&fit=crop" 
                    className="w-full h-full object-cover"
                    alt="Happy Child"
                />
            </div>
            
            {/* Floating Glass Card 1 */}
            <motion.div 
                style={{ y: y2 }}
                className="absolute bottom-20 left-0 w-64 p-6 glass-card flex flex-col gap-2 z-20"
            >
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-2xl">❤️</div>
                <h3 className="font-bold text-gray-800 text-lg">Cuidado Total</h3>
                <p className="text-sm text-gray-500">Equipe multidisciplinar dedicada.</p>
            </motion.div>

            {/* Floating Glass Card 2 */}
            <motion.div 
                 animate={{ y: [0, -20, 0] }}
                 transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                 className="absolute top-0 right-0 w-48 p-4 glass-card z-0 opacity-80"
            >
                <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white" />
                    ))}
                </div>
                <p className="text-xs font-bold text-gray-600 mt-2">+500 Famílias</p>
            </motion.div>
        </motion.div>

      </div>
    </div>
  );
};