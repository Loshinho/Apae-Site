import React, { useState } from 'react';
import { useData } from './context/DataContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { GamePlay } from './components/GamePlay';
import { AdminPanel } from './components/AdminPanel';
import { GAMES_DATA, GALLERY_DATA, INSTAGRAM_POSTS } from './constants';
import { PageView, Game } from './types';
import { Calendar, ArrowRight, Instagram, Phone, MapPin, Gift, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Subcomponents ---

const NewsCard: React.FC<{ item: any }> = ({ item }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    whileHover={{ y: -5 }}
    className="glass-card overflow-hidden flex flex-col h-full"
  >
    <div className="h-48 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
        <span className="absolute bottom-4 left-4 z-20 bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold border border-white/30">
            {item.category}
        </span>
        <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
    </div>
    
    <div className="p-6 flex-1 flex flex-col">
      <div className="flex items-center text-blue-500 text-xs font-bold mb-3 uppercase tracking-wider">
        <Calendar size={12} className="mr-2" />
        {item.date}
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-3 leading-tight">{item.title}</h3>
      <p className="text-gray-500 mb-6 flex-1 text-sm leading-relaxed">{item.summary}</p>
      <button className="text-blue-600 font-bold text-sm flex items-center group">
        Ler Mais <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
      </button>
    </div>
  </motion.div>
);

const GameCard: React.FC<{ game: Game; onPlay: (type: Game['type']) => void }> = ({ game, onPlay }) => (
  <motion.div 
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className="neu-flat p-6 cursor-pointer group relative overflow-hidden h-64 flex flex-col justify-between"
    onClick={() => onPlay(game.type)}
  >
    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${game.color.includes('cyan') ? 'from-cyan-100 to-blue-100' : 'from-purple-100 to-pink-100'} rounded-bl-[100px] -mr-8 -mt-8 transition-transform group-hover:scale-110`}></div>
    
    <div className="relative z-10">
        <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-4 text-2xl">
            🎮
        </div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{game.title}</h3>
        <p className="text-gray-500 text-sm">{game.description}</p>
    </div>
    
    <div className="relative z-10 self-start">
        <button className="px-6 py-2 rounded-full bg-white text-gray-700 text-sm font-bold shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
            JOGAR
        </button>
    </div>
  </motion.div>
);

const Footer = ({ onOpenAdmin }: { onOpenAdmin: () => void }) => (
  <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
             <div className="w-8 h-8 rounded-lg bg-blue-600"></div>
             <h4 className="text-2xl font-bold text-gray-900">APAE</h4>
          </div>
          <p className="text-gray-500 leading-relaxed max-w-md">
            Defendendo direitos, prevenindo deficiências e apoiando famílias. Um movimento que transforma vidas através do amor e da inclusão.
          </p>
        </div>
        
        <div>
          <h5 className="font-bold text-gray-900 mb-6">Contato</h5>
          <ul className="space-y-4 text-gray-500 text-sm">
             <li>
              <a href="#" className="flex items-center hover:text-blue-600 transition-colors">
                <Phone size={16} className="mr-3 text-blue-500"/> (31) 3838-1567
              </a>
            </li>
            <li className="flex items-start">
                <MapPin size={16} className="mr-3 mt-1 text-blue-500 flex-shrink-0"/> 
                <span>Santa Maria de Itabira - MG</span>
            </li>
          </ul>
        </div>

        <div>
           <h5 className="font-bold text-gray-900 mb-6">Apoie</h5>
           <button className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold shadow-lg shadow-blue-200 hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
             <Gift size={18} /> Doar Agora
           </button>
           <div className="mt-6 flex gap-4">
             <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-pink-500 hover:text-white transition-all"><Instagram size={20}/></a>
           </div>
        </div>
      </div>
      
      <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
        <p>© 2024 APAE Santa Maria de Itabira.</p>
        <div className="flex items-center gap-4 mt-4 md:mt-0">
            <span>Privacidade</span>
            <span>Termos</span>
            <button onClick={onOpenAdmin} className="opacity-10 hover:opacity-100 hover:text-blue-500 transition-opacity">
                <Lock size={12} />
            </button>
        </div>
      </div>
    </div>
  </footer>
);

// --- Main App ---

const App: React.FC = () => {
  const { news, calendar } = useData();
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [activeGame, setActiveGame] = useState<Game['type'] | null>(null);
  const [showAdmin, setShowAdmin] = useState(false);

  const handlePlayGame = (type: Game['type']) => setActiveGame(type);
  const handleExitGame = () => setActiveGame(null);

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen">
      <Header currentPage={currentPage} setPage={(page) => { setCurrentPage(page); setActiveGame(null); }} />
      
      <AnimatePresence>
        {activeGame && <GamePlay gameType={activeGame} onBack={handleExitGame} />}
        {showAdmin && <AdminPanel onClose={() => setShowAdmin(false)} />}
      </AnimatePresence>

      <main>
        {currentPage === 'home' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <HeroSection />
            
            {/* Mission Cards */}
            <section className="py-20 px-6 max-w-7xl mx-auto -mt-20 relative z-20">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { title: "Educação", desc: "Ensino especializado que respeita o tempo de cada aluno.", icon: "📚", color: "from-blue-400 to-blue-600" },
                  { title: "Saúde", desc: "Equipe multidisciplinar para um cuidado integral.", icon: "🩺", color: "from-purple-400 to-purple-600" },
                  { title: "Social", desc: "Projetos que integram e constroem cidadania.", icon: "🤝", color: "from-pink-400 to-pink-600" }
                ].map((feature, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ y: -10 }}
                    className="glass-card p-8 text-center flex flex-col items-center"
                  >
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-3xl text-white shadow-lg mb-6`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* News Section */}
            <section className="py-24">
              <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-end mb-12">
                  <div>
                    <span className="text-blue-500 font-bold uppercase tracking-widest text-xs">Novidades</span>
                    <h2 className="text-4xl font-bold text-gray-800 mt-2">Acontece na APAE</h2>
                  </div>
                  <button className="hidden md:block text-gray-500 hover:text-blue-600 font-medium transition-colors">Ver todas as notícias</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {news.map(item => <NewsCard key={item.id} item={item} />)}
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {currentPage === 'calendar' && (
           <motion.div 
             initial={{ opacity: 0 }} 
             animate={{ opacity: 1 }}
             className="pt-32 pb-20 max-w-7xl mx-auto px-6"
           >
             <div className="text-center mb-16">
               <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Nossa Agenda</h1>
               <p className="text-gray-500 max-w-xl mx-auto">Acompanhe nossos eventos, feriados e datas comemorativas importantes.</p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {calendar.map((monthData, idx) => {
                   const daysInMonth = new Date(currentYear, idx + 1, 0).getDate();
                   const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

                   return (
                     <div key={idx} className="glass-card p-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-4 capitalize border-b border-gray-100 pb-2">{monthData.month}</h3>
                        
                        {/* Mini Calendar Grid */}
                        <div className="grid grid-cols-7 gap-1 mb-6 text-center">
                            {daysArray.map(day => {
                                const event = monthData.events.find(e => parseInt(e.day) === day);
                                let bgClass = "text-gray-400 text-xs"; // Default
                                
                                if (event) {
                                    if (event.type === 'holiday') bgClass = "bg-red-100 text-red-600 font-bold rounded-full";
                                    else if (event.type === 'meeting') bgClass = "bg-purple-100 text-purple-600 font-bold rounded-full";
                                    else bgClass = "bg-blue-100 text-blue-600 font-bold rounded-full";
                                }

                                return (
                                    <div key={day} className={`aspect-square flex items-center justify-center text-xs ${bgClass}`} title={event?.title}>
                                    {day}
                                    </div>
                                );
                            })}
                        </div>

                        {/* Event List */}
                        <div className="space-y-3">
                            {monthData.events.length > 0 ? (
                                monthData.events.map((e, i) => (
                                    <div key={i} className="flex gap-3 items-center">
                                        <span className={`w-2 h-2 rounded-full flex-shrink-0 ${e.type === 'holiday' ? 'bg-red-500' : e.type === 'meeting' ? 'bg-purple-500' : 'bg-blue-500'}`}></span>
                                        <p className="text-xs text-gray-600"><span className="font-bold">{e.day}</span> - {e.title}</p>
                                    </div>
                                ))
                            ) : <p className="text-xs text-gray-300 italic">Sem eventos cadastrados.</p>}
                        </div>
                     </div>
                   );
                })}
             </div>
           </motion.div>
        )}

        {currentPage === 'games' && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="pt-32 pb-20 max-w-7xl mx-auto px-6"
          >
            <div className="text-center mb-16">
              <span className="text-blue-500 font-bold uppercase tracking-widest text-xs">Playground</span>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2 mb-4">Aprender Brincando</h1>
              <p className="text-gray-500">Jogos educativos desenvolvidos para estimular a cognição e a criatividade.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {GAMES_DATA.map(game => (
                <GameCard key={game.id} game={game} onPlay={handlePlayGame} />
              ))}
            </div>
          </motion.div>
        )}

        {currentPage === 'gallery' && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="pt-32 pb-20 max-w-7xl mx-auto px-6"
          >
             <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Galeria de Momentos</h1>
              <p className="text-gray-500">Registros de carinho, aprendizado e superação.</p>
            </div>
            <div className="columns-1 md:columns-3 gap-8 space-y-8">
              {GALLERY_DATA.map((img) => (
                <motion.div 
                  key={img.id}
                  whileHover={{ scale: 1.02 }}
                  className="break-inside-avoid rounded-2xl overflow-hidden shadow-lg relative group"
                >
                  <img src={img.url} alt={img.caption} className="w-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                      <p className="text-white font-medium">{img.caption}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {currentPage === 'about' && (
           <motion.div 
           initial={{ opacity: 0 }} 
           animate={{ opacity: 1 }}
           className="pt-32 pb-20 max-w-4xl mx-auto px-6"
         >
           <div className="glass-card p-12 text-center relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500"></div>
             
             <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8">Nossa História</h1>
             
             <p className="text-lg text-gray-600 mb-8 leading-relaxed">
               A APAE não é apenas uma instituição, é um movimento de amor. Nascemos da necessidade de criar um mundo onde a deficiência não define limites, mas sim pontos de partida para novas conquistas.
             </p>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 text-left">
                 <div className="bg-white/50 p-6 rounded-2xl">
                     <h3 className="font-bold text-gray-800 mb-2">Missão</h3>
                     <p className="text-gray-500 text-sm">Promover e articular ações de defesa de direitos e prevenção, orientadas, prestação de serviços, apoio à família.</p>
                 </div>
                 <div className="bg-white/50 p-6 rounded-2xl">
                     <h3 className="font-bold text-gray-800 mb-2">Visão</h3>
                     <p className="text-gray-500 text-sm">Ser referência na inclusão social e na qualidade de vida da pessoa com deficiência.</p>
                 </div>
             </div>
           </div>
         </motion.div>
        )}
      </main>

      <Footer onOpenAdmin={() => setShowAdmin(true)} />
    </div>
  );
};

export default App;