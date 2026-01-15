import { NewsItem, Game, GalleryImage, CalendarEvent, InstaPost } from './types';

export const COLORS = {
  apaeYellow: '#FFFF00', // Acid Yellow
  apaeGreen: '#00FF00',  // Neon Green
  autismBlue: '#00FFFF', // Cyan
  autismRed: '#FF0000',  // Pure Red
  softBg: '#F0F0F0',     // Light Gray
  neonPink: '#FF00FF',
  electricPurple: '#9900FF',
};

export const NEWS_DATA: NewsItem[] = [
  {
    id: 1,
    title: "SEMANA DA INCLUSÃO!!!",
    date: "20/05/2024",
    summary: "VAI SER ÉPICO! Atividades radicais de conscientização e integração.",
    image: "https://picsum.photos/id/10/800/600",
    category: 'Evento'
  },
  {
    id: 2,
    title: "OFICINA DE ARTE // DIY",
    date: "15/06/2024",
    summary: "Colagem, pintura e reciclagem. Nossos alunos são artistas puros.",
    image: "https://picsum.photos/id/20/800/600",
    category: 'Notícia'
  },
  {
    id: 3,
    title: "REUNIÃO GERAL",
    date: "10/07/2024",
    summary: "Papo sério sobre o futuro. Pais e responsáveis, apareçam!",
    image: "https://picsum.photos/id/30/800/600",
    category: 'Aviso'
  }
];

export const GAMES_DATA: Game[] = [
  {
    id: 1,
    title: "MEMÓRIA",
    description: "Ache os pares antes que o tempo acabe!",
    thumbnail: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=400&q=80",
    color: "bg-[#00FFFF]",
    type: 'memory'
  },
  {
    id: 2,
    title: "MATEMÁTICA",
    description: "Números não mentem. Você consegue?",
    thumbnail: "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?w=400&q=80",
    color: "bg-[#00FF00]",
    type: 'math'
  },
  {
    id: 3,
    title: "ROLETA",
    description: "Sorte ou Azar? Gire agora!",
    thumbnail: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=400&q=80",
    color: "bg-[#FFFF00]",
    type: 'colors'
  },
  {
    id: 4,
    title: "LOUSA",
    description: "Risque, rabisque e crie arte.",
    thumbnail: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&q=80",
    color: "bg-[#FF00FF]",
    type: 'drawing'
  },
  {
    id: 5,
    title: "CAÇA PALAVRAS",
    description: "Encontre as palavras escondidas no caos.",
    thumbnail: "https://images.unsplash.com/photo-1472289065668-ce650ac443d2?w=400&q=80",
    color: "bg-[#FF0000]",
    type: 'wordsearch'
  },
  {
    id: 6,
    title: "FLAPPY BIRD",
    description: "Não bata nos canos! Voe alto!",
    thumbnail: "https://images.unsplash.com/photo-1629760946220-5693ee4c46ac?w=400&q=80",
    color: "bg-[#9900FF]",
    type: 'flappy'
  },
  {
    id: 7,
    title: "SNAKE",
    description: "Clássico retrô. Coma e cresça.",
    thumbnail: "https://images.unsplash.com/photo-1610056494052-6a4f63bbc468?w=400&q=80",
    color: "bg-[#000000] text-white",
    type: 'snake'
  },
  {
    id: 8,
    title: "BUBBLE POP",
    description: "Estoure tudo! Satisfatório demais.",
    thumbnail: "https://images.unsplash.com/photo-1577744061633-9993309a4306?w=400&q=80",
    color: "bg-[#FF0099]",
    type: 'bubble'
  }
];

export const GALLERY_DATA: GalleryImage[] = [
  { id: 1, url: "https://picsum.photos/id/50/800/800", caption: "VIBES AO AR LIVRE" },
  { id: 2, url: "https://picsum.photos/id/51/800/800", caption: "SOM NA CAIXA" },
  { id: 3, url: "https://picsum.photos/id/52/800/800", caption: "DANÇA MUITO" },
  { id: 4, url: "https://picsum.photos/id/53/800/800", caption: "FAMÍLIA UNIDA" },
  { id: 5, url: "https://picsum.photos/id/54/800/800", caption: "ARTE PURA" },
  { id: 6, url: "https://picsum.photos/id/55/800/800", caption: "NATUREZA" },
];

export const CALENDAR_EVENTS: CalendarEvent[] = [
  {
    month: "Janeiro",
    events: [
      { day: "04", title: "Dia do Braille", type: "activity" },
      { day: "20", title: "Dia do Farmacêutico", type: "activity" },
      { day: "30", title: "Dia do Padrinho", type: "activity" }
    ]
  },
  {
    month: "Fevereiro",
    events: [
      { day: "28", title: "Doenças Raras", type: "meeting" }
    ]
  },
  {
    month: "Março",
    events: [
      { day: "08", title: "Dia da Mulher", type: "activity" },
      { day: "21", title: "Síndrome de Down", type: "meeting" }
    ]
  },
  {
    month: "Abril",
    events: [
      { day: "02", title: "Autismo", type: "meeting" },
      { day: "07", title: "Dia da Saúde", type: "activity" },
      { day: "24", title: "Libras", type: "activity" }
    ]
  },
  {
    month: "Maio",
    events: [
      { day: "10", title: "Dia das Mães", type: "holiday" },
      { day: "18", title: "Luta Antimanicomial", type: "meeting" }
    ]
  },
  {
    month: "Junho",
    events: [
      { day: "18", title: "Orgulho Autista", type: "activity" },
      { day: "24", title: "Festa Junina", type: "holiday" }
    ]
  },
  {
    month: "Julho",
    events: [
      { day: "13", title: "ECA Aniversário", type: "meeting" },
      { day: "26", title: "Dia dos Avós", type: "activity" }
    ]
  },
  {
    month: "Agosto",
    events: [
      { day: "21", title: "Semana PCD", type: "meeting" },
      { day: "28", title: "Voluntariado", type: "activity" }
    ]
  },
  {
    month: "Setembro",
    events: [
      { day: "21", title: "Luta PCD", type: "meeting" },
      { day: "26", title: "Dia dos Surdos", type: "activity" }
    ]
  },
  {
    month: "Outubro",
    events: [
      { day: "12", title: "Dia das Crianças", type: "holiday" },
      { day: "15", title: "Dia do Professor", type: "activity" }
    ]
  },
  {
    month: "Novembro",
    events: [
      { day: "10", title: "Prev. Surdez", type: "activity" },
      { day: "27", title: "Combate Câncer", type: "meeting" }
    ]
  },
  {
    month: "Dezembro",
    events: [
      { day: "03", title: "Dia Int. PCD", type: "meeting" },
      { day: "11", title: "Dia das APAEs", type: "meeting" },
      { day: "25", title: "Natal", type: "holiday" }
    ]
  },
];

export const INSTAGRAM_POSTS: InstaPost[] = [
  { id: 1, image: "https://picsum.photos/id/1015/600/600", caption: "VIBES! #apae #musica #inclusao", likes: 124 },
  { id: 2, image: "https://picsum.photos/id/1016/600/600", caption: "OLIMPÍADAS! Força galera!", likes: 256 },
  { id: 3, image: "https://picsum.photos/id/1018/600/600", caption: "BAZAR FOI TOP! Valeu a todos!", likes: 189 },
  { id: 4, image: "https://picsum.photos/id/1019/600/600", caption: "COOKIES! Oficina de culinária.", likes: 142 },
];