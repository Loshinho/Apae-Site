import { NewsItem, Game, GalleryImage, CalendarEvent, InstaPost } from './types';

export const COLORS = {
  apaeYellow: '#FCD34D', // Amber 300
  apaeGreen: '#4ADE80',  // Green 400
  autismBlue: '#3B82F6', // Blue 500
  autismRed: '#EF4444',  // Red 500
  softBg: '#F8FAFC',     // Slate 50
};

export const NEWS_DATA: NewsItem[] = [
  {
    id: 1,
    title: "Semana da Inclusão 2024",
    date: "20/05/2024",
    summary: "Venha participar das nossas atividades especiais dedicadas à conscientização e integração.",
    image: "https://picsum.photos/id/10/800/600",
    category: 'Evento'
  },
  {
    id: 2,
    title: "Oficina de Artesanato",
    date: "15/06/2024",
    summary: "Nossos alunos apresentaram trabalhos incríveis feitos com materiais recicláveis.",
    image: "https://picsum.photos/id/20/800/600",
    category: 'Notícia'
  },
  {
    id: 3,
    title: "Assembleia de Pais",
    date: "10/07/2024",
    summary: "Reunião importante para definir as diretrizes do próximo semestre. Contamos com sua presença.",
    image: "https://picsum.photos/id/30/800/600",
    category: 'Aviso'
  }
];

export const GAMES_DATA: Game[] = [
  {
    id: 1,
    title: "Jogo da Memória",
    description: "Encontre os pares de animais fofinhos!",
    thumbnail: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=400&q=80",
    color: "bg-blue-400",
    type: 'memory'
  },
  {
    id: 2,
    title: "Desafio Matemático",
    description: "Continhas divertidas para somar e subtrair.",
    thumbnail: "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?w=400&q=80",
    color: "bg-green-400",
    type: 'math'
  },
  {
    id: 3,
    title: "Roleta das Cores",
    description: "Pare a roda na cor certa!",
    thumbnail: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=400&q=80",
    color: "bg-yellow-400",
    type: 'colors'
  },
  {
    id: 4,
    title: "Lousa Mágica",
    description: "Desenhe e use formas geométricas.",
    thumbnail: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80",
    color: "bg-purple-400",
    type: 'drawing'
  },
  {
    id: 5,
    title: "Caça Palavras",
    description: "Muitos níveis com palavras novas.",
    thumbnail: "https://images.unsplash.com/photo-1472289065668-ce650ac443d2?w=400&q=80",
    color: "bg-red-400",
    type: 'wordsearch'
  },
  {
    id: 6,
    title: "Passarinho Voador",
    description: "Desvie dos obstáculos voando alto!",
    thumbnail: "https://images.unsplash.com/photo-1629760946220-5693ee4c46ac?w=400&q=80",
    color: "bg-sky-400",
    type: 'flappy'
  },
  {
    id: 7,
    title: "Cobrinha",
    description: "O clássico jogo da cobrinha.",
    thumbnail: "https://images.unsplash.com/photo-1610056494052-6a4f63bbc468?w=400&q=80",
    color: "bg-emerald-500",
    type: 'snake'
  },
  {
    id: 8,
    title: "Bubble Pop",
    description: "Combine as cores das bolhas!",
    thumbnail: "https://images.unsplash.com/photo-1577744061633-9993309a4306?w=400&q=80",
    color: "bg-pink-400",
    type: 'bubble'
  }
];

export const GALLERY_DATA: GalleryImage[] = [
  { id: 1, url: "https://picsum.photos/id/50/800/800", caption: "Atividade ao Ar Livre" },
  { id: 2, url: "https://picsum.photos/id/51/800/800", caption: "Aula de Música" },
  { id: 3, url: "https://picsum.photos/id/52/800/800", caption: "Festival de Dança" },
  { id: 4, url: "https://picsum.photos/id/53/800/800", caption: "Dia da Família" },
  { id: 5, url: "https://picsum.photos/id/54/800/800", caption: "Pintura Coletiva" },
  { id: 6, url: "https://picsum.photos/id/55/800/800", caption: "Passeio no Parque" },
];

export const CALENDAR_EVENTS: CalendarEvent[] = [
  {
    month: "Janeiro",
    events: [
      { day: "04", title: "Dia Mundial do Braille", type: "activity" },
      { day: "20", title: "Dia do Farmacêutico", type: "activity" },
      { day: "24", title: "Dia dos Aposentados", type: "activity" },
      { day: "30", title: "Dia do Padrinho", type: "activity" }
    ]
  },
  {
    month: "Fevereiro",
    events: [
      { day: "02", title: "Dia do Agente Fiscal", type: "activity" },
      { day: "27", title: "Dia do Livro Didático", type: "activity" },
      { day: "28", title: "Dia Mundial da Doença Rara", type: "meeting" }
    ]
  },
  {
    month: "Março",
    events: [
      { day: "03", title: "Dia do Otorrinolaringologista", type: "activity" },
      { day: "08", title: "Dia Internacional da Mulher", type: "activity" },
      { day: "12", title: "Dia do Bibliotecário", type: "activity" },
      { day: "21", title: "Dia Internacional da Síndrome de Down", type: "meeting" }
    ]
  },
  {
    month: "Abril",
    events: [
      { day: "02", title: "Conscientização do Autismo", type: "meeting" },
      { day: "07", title: "Dia Mundial da Saúde", type: "activity" },
      { day: "08", title: "Dia Nacional do Sistema Braille", type: "activity" },
      { day: "14", title: "Dia do Neurocirurgião", type: "activity" },
      { day: "18", title: "Dia do Livro Infantil", type: "activity" },
      { day: "24", title: "Dia Nacional da Libras", type: "activity" },
      { day: "28", title: "Dia da Educação", type: "activity" }
    ]
  },
  {
    month: "Maio",
    events: [
      { day: "10", title: "Dia das Mães", type: "holiday" },
      { day: "12", title: "Dia do Enfermeiro", type: "activity" },
      { day: "13", title: "Dia do Assistente Social", type: "activity" },
      { day: "18", title: "Luta Antimanicomial", type: "meeting" },
      { day: "18", title: "Combate ao Abuso Infantil", type: "meeting" },
      { day: "20", title: "Dia do Pedagogo", type: "activity" },
      { day: "26", title: "Combate ao Glaucoma", type: "activity" }
    ]
  },
  {
    month: "Junho",
    events: [
      { day: "06", title: "Dia Nacional do Teste do Pezinho", type: "activity" },
      { day: "18", title: "Dia do Orgulho Autista", type: "activity" },
      { day: "24", title: "Festa Junina da APAE", type: "holiday" },
      { day: "27", title: "Dia Nacional do Vôlei", type: "activity" }
    ]
  },
  {
    month: "Julho",
    events: [
      { day: "13", title: "Aniversário do ECA", type: "meeting" },
      { day: "14", title: "Dia do Administrador Hospitalar", type: "activity" },
      { day: "26", title: "Dia dos Avós", type: "activity" },
      { day: "27", title: "Dia do Pediatra", type: "activity" }
    ]
  },
  {
    month: "Agosto",
    events: [
      { day: "05", title: "Dia Nacional da Saúde", type: "activity" },
      { day: "09", title: "Dia da Equoterapia", type: "activity" },
      { day: "21", title: "Semana Nacional da Pessoa com Deficiência", type: "meeting" },
      { day: "22", title: "Dia do Supervisor Escolar", type: "activity" },
      { day: "27", title: "Dia do Psicólogo", type: "activity" },
      { day: "28", title: "Dia Nacional do Voluntariado", type: "activity" },
      { day: "31", title: "Dia do Nutricionista", type: "activity" }
    ]
  },
  {
    month: "Setembro",
    events: [
      { day: "01", title: "Profissional de Ed. Física", type: "activity" },
      { day: "08", title: "Dia Mundial da Fisioterapia", type: "activity" },
      { day: "21", title: "Luta da Pessoa com Deficiência", type: "meeting" },
      { day: "22", title: "Dia do Atleta Paralímpico", type: "activity" },
      { day: "26", title: "Dia Nacional dos Surdos", type: "activity" },
      { day: "30", title: "Dia da Secretária", type: "activity" }
    ]
  },
  {
    month: "Outubro",
    events: [
      { day: "03", title: "Dia Mundial do Dentista", type: "activity" },
      { day: "12", title: "Dia das Crianças", type: "holiday" },
      { day: "13", title: "Dia do Fisioterapeuta e Terapeuta Ocupacional", type: "activity" },
      { day: "15", title: "Dia do Professor", type: "activity" },
      { day: "18", title: "Dia do Médico", type: "activity" },
      { day: "30", title: "Dia da Merendeira Escolar", type: "activity" }
    ]
  },
  {
    month: "Novembro",
    events: [
      { day: "10", title: "Prevenção da Surdez", type: "activity" },
      { day: "12", title: "Dia do Diretor Escolar", type: "activity" },
      { day: "18", title: "Dia do Conselheiro Tutelar", type: "activity" },
      { day: "27", title: "Combate ao Câncer", type: "meeting" }
    ]
  },
  {
    month: "Dezembro",
    events: [
      { day: "03", title: "Dia Internacional da Pessoa com Deficiência", type: "meeting" },
      { day: "05", title: "Dia Internacional do Voluntário", type: "activity" },
      { day: "09", title: "Dia do Fonoaudiólogo", type: "activity" },
      { day: "11", title: "Dia Nacional das APAEs", type: "meeting" },
      { day: "13", title: "Dia Nacional do Cego", type: "activity" },
      { day: "25", title: "Natal", type: "holiday" }
    ]
  },
];

export const INSTAGRAM_POSTS: InstaPost[] = [
  { id: 1, image: "https://picsum.photos/id/1015/600/600", caption: "Hoje foi dia de muita alegria na nossa aula de música! 🎵 #apae #musica #inclusao", likes: 124 },
  { id: 2, image: "https://picsum.photos/id/1016/600/600", caption: "Nossos atletas se preparando para as Olimpíadas Especiais. Força galera! 💪🏆", likes: 256 },
  { id: 3, image: "https://picsum.photos/id/1018/600/600", caption: "Agradecemos a todos que contribuíram com o nosso Bazar. Foi um sucesso! ❤️", likes: 189 },
  { id: 4, image: "https://picsum.photos/id/1019/600/600", caption: "Oficina de culinária hoje: Biscoitos deliciosos saindo do forno! 🍪", likes: 142 },
];