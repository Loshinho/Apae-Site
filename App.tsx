import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PuzzleBackground } from './components/PuzzleBackground';
import { GamePlay } from './components/GamePlay';
import { NEWS_DATA, GAMES_DATA, GALLERY_DATA, CALENDAR_EVENTS, INSTAGRAM_POSTS } from './constants';
import { PageView, NewsItem, Game, GalleryImage } from './types';
import { Calendar, ArrowRight, Star, Heart, Instagram, Phone, MapPin, Cake, Gift, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Subcomponents for specific page sections ---

const NewsCard: React.FC<{ item: NewsItem }> = ({ item }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-100 flex flex-col h-full"
  >
    <div className="h-48 overflow-hidden relative">
      <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-blue-600 uppercase">
        {item.category}
      </div>
    </div>
    <div className="p-6 flex-1 flex flex-col">
      <div className="flex items-center text-gray-500 text-sm mb-3">
        <Calendar size={14} className="mr-2" />
        {item.date}
      </div>
      <h3 className="text-xl font-bold font-fredoka text-gray-800 mb-2">{item.title}</h3>
      <p className="text-gray-600 font-nunito mb-4 flex-1">{item.summary}</p>
      <button className="flex items-center text-blue-500 font-bold hover:text-blue-600 transition self-start group focus:outline-none focus:ring-2 focus:ring-blue-500 rounded p-1 -ml-1">
        Ler mais <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  </motion.div>
);

const GameCard: React.FC<{ game: Game; onPlay: (type: Game['type']) => void }> = ({ game, onPlay }) => (
  <motion.div 
    whileHover={{ scale: 1.03 }}
    className="bg-white rounded-3xl overflow-hidden shadow-xl border-4 border-white cursor-pointer group"
    onClick={() => onPlay(game.type)}
  >
    <div className={`${game.color} p-6 flex justify-center items-center h-40`}>
      <Star className="text-white w-16 h-16 opacity-80 group-hover:rotate-180 transition-transform duration-700" />
    </div>
    <div className="p-6">
      <h3 className="text-2xl font-bold font-fredoka text-gray-800 mb-2">{game.title}</h3>
      <p className="text-gray-600">{game.description}</p>
      <button 
        onClick={(e) => { e.stopPropagation(); onPlay(game.type); }}
        className="mt-4 w-full py-2 bg-gray-100 rounded-lg text-center font-bold text-gray-500 group-hover:bg-yellow-400 group-hover:text-yellow-900 transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-500"
      >
        Jogar Agora
      </button>
    </div>
  </motion.div>
);

const DailyInfoSection = () => {
  const birthdays = [
    { name: "João Silva", role: "Aluno", photo: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=100&q=80" },
    { name: "Maria Oliveira", role: "Voluntária", photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80" },
    { name: "Pedro Santos", role: "Aluno", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80" },
  ];

  const events = [
    { day: "25", month: "OUT", title: "Bazar Beneficente", time: "14:00" },
    { day: "02", month: "NOV", title: "Festa da Família", time: "09:00" },
    { day: "10", month: "NOV", title: "Palestra: Autismo", time: "19:00" },
  ];

  return (
    <div className="bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Birthdays */}
          <div className="bg-white rounded-3xl shadow-lg p-8 border-l-8 border-yellow-400">
            <h3 className="text-2xl font-fredoka font-bold text-gray-800 mb-6 flex items-center">
              <Cake className="mr-3 text-pink-500" /> Aniversariantes do Dia
            </h3>
            <div className="flex flex-wrap gap-4">
              {birthdays.map((b, i) => (
                <div key={i} className="flex items-center gap-3 bg-gray-50 pr-4 rounded-full border border-gray-100 p-1">
                  <img src={b.photo} alt={b.name} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" />
                  <div>
                    <p className="font-bold text-gray-700 text-sm">{b.name}</p>
                    <p className="text-xs text-gray-500 uppercase">{b.role}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <p className="text-gray-500 italic text-sm">Parabéns a todos! 🎉</p>
            </div>
          </div>

          {/* Calendar */}
          <div className="bg-white rounded-3xl shadow-lg p-8 border-l-8 border-blue-400">
             <h3 className="text-2xl font-fredoka font-bold text-gray-800 mb-6 flex items-center">
              <Calendar className="mr-3 text-blue-500" /> Próximos Eventos
            </h3>
            <div className="space-y-4">
              {events.map((e, i) => (
                <div key={i} className="flex items-center gap-4 border-b border-gray-100 pb-2 last:border-0 last:pb-0">
                  <div className="bg-blue-50 text-blue-600 rounded-lg p-2 text-center min-w-[60px]">
                    <span className="block font-bold text-xl leading-none">{e.day}</span>
                    <span className="text-[10px] font-bold">{e.month}</span>
                  </div>
                  <div>
                    <p className="font-bold text-gray-700">{e.title}</p>
                    <p className="text-xs text-gray-500">{e.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Footer = () => (
  <footer className="bg-blue-600 text-white relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 pt-12 pb-12 relative z-20">
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <div>
          <h4 className="text-2xl font-fredoka font-bold mb-4 flex items-center">
            APAE
          </h4>
          <p className="opacity-90 leading-relaxed">
            Promovendo a inclusão social e a melhoria da qualidade de vida das pessoas com deficiência intelectual e múltipla.
          </p>
        </div>
        <div>
          <h4 className="text-xl font-fredoka font-bold mb-4">Contato</h4>
          <ul className="space-y-3 opacity-90">
             <li>
              <a href="http://wa.me/553138381567" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-yellow-300 transition-colors">
                <Phone size={18} className="mr-2"/> (31) 3838-1567
              </a>
            </li>
            <li>
              <a href="https://maps.app.goo.gl/5kHH5jxRpzSMY1DJ8" target="_blank" rel="noopener noreferrer" className="flex items-start hover:text-yellow-300 transition-colors">
                <MapPin size={18} className="mr-2 mt-1"/> Santa Maria de Itabira - MG
              </a>
            </li>
             <li>
              <a href="https://docs.google.com/forms/d/e/1FAIpQLSftSszzz78bljMzFoVDeQerexr0mDlxP5XuZxT-zyLDnssndQ/viewform" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-yellow-300 transition-colors font-bold text-yellow-400">
                <Gift size={18} className="mr-2"/> Pix Solidário (Doar)
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-xl font-fredoka font-bold mb-4">Redes Sociais</h4>
          <div className="flex space-x-4">
            <a href="https://www.instagram.com/apaesantamariadeitabira/" target="_blank" rel="noopener noreferrer" className="bg-white/10 p-3 rounded-full hover:bg-white/20 transition hover:-translate-y-1"><Instagram /></a>
          </div>
        </div>
      </div>
      <div className="text-center pt-8 border-t border-white/20 opacity-60 text-sm">
        © 2024 APAE Santa Maria de Itabira. Todos os direitos reservados. Feito com amor.
      </div>
    </div>
  </footer>
);

// --- Main App Component ---

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [activeGame, setActiveGame] = useState<Game['type'] | null>(null);

  const handlePlayGame = (type: Game['type']) => {
    setActiveGame(type);
  };

  const handleExitGame = () => {
    setActiveGame(null);
  };

  const currentYear = new Date().getFullYear();
  const weekDays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

  return (
    <div className="min-h-screen relative font-nunito">
      <PuzzleBackground />
      <Header currentPage={currentPage} setPage={(page) => { setCurrentPage(page); setActiveGame(null); }} />
      
      <AnimatePresence>
        {activeGame && (
          <GamePlay gameType={activeGame} onBack={handleExitGame} />
        )}
      </AnimatePresence>

      <main>
        {currentPage === 'home' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <HeroSection />
            
            {/* Features / Mission */}
            <section className="py-20 px-4 max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-fredoka font-bold text-gray-800 mb-4">Nossa Missão é <span className="text-blue-500">Cuidar</span></h2>
                <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                  Oferecemos suporte integral em diversas áreas para garantir o desenvolvimento pleno de nossos atendidos.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { title: "Educação Especial", desc: "Ensino adaptado às necessidades individuais.", color: "bg-red-100 text-red-600" },
                  { title: "Saúde e Terapia", desc: "Equipe multidisciplinar de ponta.", color: "bg-green-100 text-green-600" },
                  { title: "Assistência Social", desc: "Apoio às famílias e integração comunitária.", color: "bg-blue-100 text-blue-600" }
                ].map((feature, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 text-center"
                  >
                    <div className={`w-16 h-16 rounded-2xl ${feature.color} mx-auto mb-6 flex items-center justify-center font-bold text-2xl`}>
                      {i + 1}
                    </div>
                    <h3 className="text-2xl font-bold font-fredoka mb-3 text-gray-800">{feature.title}</h3>
                    <p className="text-gray-600">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* News & Events */}
            <section className="py-20 bg-white/50 backdrop-blur-sm">
              <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-end mb-12">
                  <div>
                    <h2 className="text-3xl font-bold font-fredoka text-gray-800">Últimas Novidades</h2>
                    <p className="text-gray-500 mt-2">Fique por dentro do que acontece na nossa APAE</p>
                  </div>
                  <button className="hidden md:block text-blue-500 font-bold hover:bg-blue-50 px-4 py-2 rounded-lg transition">Ver todas</button>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                  {NEWS_DATA.map(news => <NewsCard key={news.id} item={news} />)}
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {currentPage === 'calendar' && (
           <motion.div 
           initial={{ opacity: 0 }} 
           animate={{ opacity: 1 }}
           className="pt-32 pb-20 max-w-7xl mx-auto px-4"
         >
           {/* Celebration of the Day */}
           <motion.div 
             initial={{ y: 20, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-3xl p-8 mb-16 shadow-lg border border-yellow-200 text-center relative overflow-hidden"
           >
             <div className="absolute top-0 right-0 p-4 opacity-10">
               <Sparkles size={120} className="text-yellow-500" />
             </div>
             <div className="relative z-10">
               <span className="bg-yellow-400 text-yellow-900 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4 inline-block">Comemoração do Dia</span>
               <h2 className="text-3xl md:text-5xl font-fredoka font-bold text-gray-800 mb-2">Dia Nacional da Inclusão</h2>
               <p className="text-xl text-gray-600 italic">"A inclusão acontece quando se aprende com as diferenças e não com as igualdades."</p>
             </div>
           </motion.div>

           {/* Instagram Feed */}
           <div className="mb-20">
             <div className="flex items-center mb-8 gap-3">
                <div className="bg-pink-500 p-2 rounded-lg text-white"><Instagram size={24} /></div>
                <h3 className="text-3xl font-fredoka font-bold text-gray-800">No nosso Instagram</h3>
             </div>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {INSTAGRAM_POSTS.map((post) => (
                  <motion.div 
                    key={post.id} 
                    whileHover={{ scale: 1.02 }}
                    className="relative group rounded-xl overflow-hidden aspect-square shadow-md"
                  >
                    <img src={post.image} alt="Instagram Post" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
                        <p className="text-white text-sm line-clamp-3 mb-2">{post.caption}</p>
                        <div className="flex items-center text-pink-400 font-bold">
                           <Heart size={16} className="fill-current mr-1" /> {post.likes}
                        </div>
                    </div>
                  </motion.div>
                ))}
             </div>
           </div>

           {/* Annual Calendar Grid */}
           <div className="mb-12">
             <h3 className="text-3xl font-fredoka font-bold text-gray-800 mb-8 text-center">Calendário Anual de Eventos {currentYear}</h3>
             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {CALENDAR_EVENTS.map((monthData, idx) => {
                   // Calculate grid days
                   const firstDayOfMonth = new Date(currentYear, idx, 1).getDay();
                   const daysInMonth = new Date(currentYear, idx + 1, 0).getDate();
                   const emptyDays = Array(firstDayOfMonth).fill(null);
                   const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

                   return (
                     <div key={idx} className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden flex flex-col h-full hover:shadow-2xl transition-shadow">
                        <div className="bg-blue-500 text-white py-3 px-4 font-fredoka font-bold text-xl text-center">
                          {monthData.month}
                        </div>
                        
                        <div className="p-4 bg-slate-50">
                          {/* Calendar Grid */}
                          <div className="grid grid-cols-7 gap-1 text-center mb-4">
                             {weekDays.map(d => (
                               <div key={d} className="text-xs font-bold text-gray-400 uppercase">{d}</div>
                             ))}
                             {/* Empty Slots */}
                             {emptyDays.map((_, i) => <div key={`empty-${i}`} />)}
                             {/* Days */}
                             {daysArray.map(day => {
                               // Check for events
                               const event = monthData.events.find(e => parseInt(e.day) === day);
                               let bgClass = "bg-white text-gray-600 hover:bg-gray-200";
                               let dotClass = null;

                               if (event) {
                                  if (event.type === 'holiday') {
                                    bgClass = "bg-red-100 text-red-700 font-bold border border-red-200";
                                    dotClass = "bg-red-500";
                                  } else if (event.type === 'meeting') {
                                    bgClass = "bg-purple-100 text-purple-700 font-bold border border-purple-200";
                                    dotClass = "bg-purple-500";
                                  } else {
                                    bgClass = "bg-green-100 text-green-700 font-bold border border-green-200";
                                    dotClass = "bg-green-500";
                                  }
                               }

                               return (
                                 <div key={day} className={`aspect-square rounded-full flex flex-col items-center justify-center text-xs relative cursor-default transition-colors ${bgClass}`}>
                                    {day}
                                    {dotClass && <div className={`w-1 h-1 rounded-full absolute bottom-1 ${dotClass}`} />}
                                 </div>
                               );
                             })}
                          </div>
                        </div>

                        {/* Events List */}
                        <div className="px-4 pb-4 pt-2 bg-white flex-1 border-t border-gray-100">
                          {monthData.events.length > 0 ? (
                             <div className="space-y-2 mt-2">
                               {monthData.events.map((evt, i) => (
                                 <div key={i} className="flex items-start gap-3">
                                   <span className={`px-2 py-0.5 rounded text-[10px] font-bold text-white shrink-0 mt-0.5 ${evt.type === 'holiday' ? 'bg-red-400' : evt.type === 'meeting' ? 'bg-purple-400' : 'bg-green-400'}`}>
                                      {evt.day}
                                   </span>
                                   <span className="text-xs font-bold text-gray-600 leading-tight">{evt.title}</span>
                                 </div>
                               ))}
                             </div>
                          ) : (
                            <div className="h-full flex items-center justify-center">
                               <p className="text-xs text-gray-400 italic py-2">Sem eventos programados</p>
                            </div>
                          )}
                        </div>
                     </div>
                   );
                })}
             </div>
           </div>
         </motion.div>
        )}

        {currentPage === 'games' && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="pt-32 pb-20 max-w-7xl mx-auto px-4 min-h-screen"
          >
            <div className="text-center mb-16">
              <span className="text-yellow-500 font-bold tracking-widest uppercase text-sm">Diversão e Aprendizado</span>
              <h1 className="text-5xl font-fredoka font-bold text-gray-800 mb-6">Jogos Educativos</h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Atividades lúdicas desenvolvidas para estimular a cognição, memória e criatividade de forma divertida.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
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
            className="pt-32 pb-20 max-w-7xl mx-auto px-4"
          >
             <div className="text-center mb-16">
              <h1 className="text-5xl font-fredoka font-bold text-gray-800 mb-6">Nossa Galeria</h1>
              <p className="text-xl text-gray-600">Momentos especiais que guardamos no coração.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {GALLERY_DATA.map((img) => (
                <motion.div 
                  key={img.id}
                  whileHover={{ scale: 1.02 }}
                  className="relative group rounded-xl overflow-hidden shadow-md aspect-square"
                >
                  <img src={img.url} alt={img.caption} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <p className="text-white font-bold text-lg">{img.caption}</p>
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
           className="pt-32 pb-20 max-w-4xl mx-auto px-4 text-center"
         >
           <h1 className="text-5xl font-fredoka font-bold text-gray-800 mb-8">Sobre a APAE</h1>
           <div className="bg-white p-10 rounded-3xl shadow-xl space-y-6 text-lg text-gray-600 leading-relaxed text-left">
             <p>
               A Associação de Pais e Amigos dos Excepcionais (APAE) nasceu da necessidade de suprir a carência de atendimento especializado às pessoas com deficiência intelectual e múltipla.
             </p>
             <p>
               Nossa missão é promover e articular ações de defesa de direitos e prevenção, orientações, prestação de serviços, apoio à família, direcionadas à melhoria da qualidade de vida da pessoa com deficiência e à construção de uma sociedade justa e solidária.
             </p>
             <h3 className="text-2xl font-bold text-gray-800 pt-4">Nossos Valores</h3>
             <ul className="list-disc list-inside space-y-2 marker:text-yellow-400">
               <li>Excelência no atendimento</li>
               <li>Respeito à diversidade</li>
               <li>Ética e transparência</li>
               <li>Comprometimento social</li>
             </ul>
           </div>
         </motion.div>
        )}
      </main>

      {/* Daily Info & Events Section (Only on Home) */}
      {currentPage === 'home' && <DailyInfoSection />}

      <Footer />
    </div>
  );
};

export default App;