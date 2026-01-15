import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Plus, Trash2, X, Calendar, Newspaper, LogOut } from 'lucide-react';

export const AdminPanel: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { isAdmin, login, logout, news, addNews, deleteNews, calendar, updateCalendar } = useData();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'news' | 'calendar'>('news');

  // New Item States
  const [newNewsTitle, setNewNewsTitle] = useState('');
  const [newNewsSummary, setNewNewsSummary] = useState('');
  const [newNewsDate, setNewNewsDate] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'Julio' && password === '98833133') {
      login();
      setError('');
    } else {
      setError('Credenciais inválidas');
    }
  };

  const handleAddNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (newNewsTitle && newNewsSummary) {
      addNews({
        title: newNewsTitle,
        summary: newNewsSummary,
        date: newNewsDate || new Date().toLocaleDateString('pt-BR'),
        image: "https://picsum.photos/800/600",
        category: 'Notícia'
      });
      setNewNewsTitle('');
      setNewNewsSummary('');
      setNewNewsDate('');
    }
  };

  if (!isAdmin) {
    return (
      <div className="fixed inset-0 z-[60] flex items-center justify-center bg-gray-100/80 backdrop-blur-md">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-sm"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Admin</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={20}/></button>
          </div>
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <input 
              type="text" 
              placeholder="Usuário" 
              className="neu-pressed p-4 outline-none text-gray-600"
              value={username}
              onChange={e => setUsername(e.target.value)}
            />
            <input 
              type="password" 
              placeholder="Senha" 
              className="neu-pressed p-4 outline-none text-gray-600"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            <button type="submit" className="neu-btn py-3 text-blue-600 font-bold mt-2">Entrar</button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[60] bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-white border-r border-gray-100 p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-black text-gray-800 mb-8 flex items-center gap-2">
            <Lock size={20} className="text-blue-500"/> Painel
          </h2>
          <nav className="flex flex-col gap-2">
            <button 
              onClick={() => setActiveTab('news')}
              className={`p-3 rounded-xl flex items-center gap-3 font-medium transition-all ${activeTab === 'news' ? 'bg-blue-50 text-blue-600' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <Newspaper size={18}/> Notícias
            </button>
            <button 
              onClick={() => setActiveTab('calendar')}
              className={`p-3 rounded-xl flex items-center gap-3 font-medium transition-all ${activeTab === 'calendar' ? 'bg-blue-50 text-blue-600' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <Calendar size={18}/> Calendário
            </button>
          </nav>
        </div>
        <div className="flex flex-col gap-2">
             <button onClick={logout} className="p-3 rounded-xl flex items-center gap-3 font-medium text-red-500 hover:bg-red-50">
                <LogOut size={18}/> Sair
            </button>
            <button onClick={onClose} className="p-3 rounded-xl flex items-center gap-3 font-medium text-gray-400 hover:bg-gray-100">
                <X size={18}/> Fechar
            </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 md:p-10 overflow-y-auto">
        <h3 className="text-3xl font-bold text-gray-800 mb-8">{activeTab === 'news' ? 'Gerenciar Notícias' : 'Gerenciar Calendário'}</h3>

        {activeTab === 'news' && (
          <div className="max-w-4xl">
            {/* Add Form */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mb-8">
              <h4 className="font-bold text-gray-700 mb-4 flex items-center gap-2"><Plus size={18}/> Adicionar Notícia</h4>
              <form onSubmit={handleAddNews} className="grid gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input 
                        type="text" placeholder="Título" 
                        className="bg-gray-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-100"
                        value={newNewsTitle} onChange={e => setNewNewsTitle(e.target.value)}
                    />
                    <input 
                        type="text" placeholder="Data (Ex: 20/05/2024)" 
                        className="bg-gray-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-100"
                        value={newNewsDate} onChange={e => setNewNewsDate(e.target.value)}
                    />
                </div>
                <textarea 
                    placeholder="Resumo..." 
                    className="bg-gray-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-100 h-24"
                    value={newNewsSummary} onChange={e => setNewNewsSummary(e.target.value)}
                ></textarea>
                <button type="submit" className="bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition">Publicar</button>
              </form>
            </div>

            {/* List */}
            <div className="space-y-4">
              {news.map(item => (
                <div key={item.id} className="bg-white p-4 rounded-2xl border border-gray-100 flex justify-between items-center shadow-sm">
                  <div>
                    <h5 className="font-bold text-gray-800">{item.title}</h5>
                    <p className="text-sm text-gray-500">{item.date}</p>
                  </div>
                  <button onClick={() => deleteNews(item.id)} className="p-2 text-gray-400 hover:text-red-500 bg-gray-50 rounded-lg hover:bg-red-50 transition">
                    <Trash2 size={18}/>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'calendar' && (
             <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 text-center">
                 <Calendar size={48} className="mx-auto text-gray-300 mb-4" />
                 <p className="text-gray-500">A edição do calendário é complexa e requer backend real para persistência estruturada de dados aninhados. No modo demonstração, edite as notícias.</p>
             </div>
        )}
      </div>
    </div>
  );
};