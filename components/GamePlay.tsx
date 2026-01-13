import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, LayoutGroup } from 'framer-motion';
import { RefreshCw, Check, Eraser, Trash2, Undo, Play, ArrowUp, ArrowRight, ArrowDown, ArrowLeft, PaintBucket, Square, Circle, Triangle, Star } from 'lucide-react';
import { MemoryCard, Game } from '../types';

// --- Shared Components ---
const GameContainer: React.FC<{ children: React.ReactNode; title: string; color: string; onRestart: () => void; instructions?: string }> = ({ children, title, color, onRestart, instructions }) => (
  <div className="bg-white rounded-3xl shadow-2xl p-4 md:p-6 max-w-4xl mx-auto border-4 border-slate-100 relative select-none">
    <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
      <div>
        <h2 className={`text-2xl md:text-3xl font-fredoka font-bold ${color}`}>{title}</h2>
        {instructions && <p className="text-gray-500 text-sm mt-1">{instructions}</p>}
      </div>
      <button onClick={onRestart} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition" title="Reiniciar Jogo">
        <RefreshCw size={24} className="text-gray-600" />
      </button>
    </div>
    {children}
  </div>
);

// --- 1. Memory Game ---
const MemoryGame = () => {
  // Pool of cute animal images
  const allAnimals = [
    'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=200&q=80', // Cat
    'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=200&q=80', // Dog
    'https://images.unsplash.com/photo-1598755257130-c2aaca1f061c?w=200&q=80', // Bear
    'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=200&q=80', // Monkey
    'https://images.unsplash.com/photo-1518796745738-41048802f99a?w=200&q=80', // Rabbit
    'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=200&q=80', // Tiger
    'https://images.unsplash.com/photo-1534565260026-6a9787a74136?w=200&q=80', // Giraffe
    'https://images.unsplash.com/photo-1551009175-8a68da93d5f9?w=200&q=80', // Cow
    'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?w=200&q=80', // Polar Bear
    'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=200&q=80', // Cat with glasses
    'https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=200&q=80', // Polar Bear 2
    'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=200&q=80', // Hamster
    'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=200&q=80', // Puppy
    'https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=200&q=80', // Monkey 2
    'https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=200&q=80', // Leopard
    'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=200&q=80', // Dog 2
    'https://images.unsplash.com/photo-1484406566174-9da000c2378a?w=200&q=80', // Owl
    'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=200&q=80', // Cat 3
    'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=200&q=80', // Lion
    'https://images.unsplash.com/photo-1517035747533-401c04a8c30c?w=200&q=80', // Pig
  ];
  
  const [level, setLevel] = useState(1);
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [turns, setTurns] = useState(0);
  const [choiceOne, setChoiceOne] = useState<MemoryCard | null>(null);
  const [choiceTwo, setChoiceTwo] = useState<MemoryCard | null>(null);
  const [disabled, setDisabled] = useState(false);
  const [completed, setCompleted] = useState(false);

  const startLevel = useCallback(() => {
    // Determine number of pairs based on level (4, 6, 8, 10, etc.)
    const numPairs = Math.min(4 + (level - 1) * 2, 12); 
    const shuffledAnimals = [...allAnimals].sort(() => 0.5 - Math.random()).slice(0, numPairs);
    
    const shuffledCards = [...shuffledAnimals, ...shuffledAnimals]
      .sort(() => Math.random() - 0.5)
      .map((img) => ({ id: Math.random(), value: img, isFlipped: false, isMatched: false }));

    setChoiceOne(null);
    setChoiceTwo(null);
    setCards(shuffledCards);
    setTurns(0);
    setCompleted(false);
  }, [level]);

  const handleChoice = (card: MemoryCard) => {
    choiceOne ? setChoiceTwo(card) : setChoiceOne(card);
  };

  useEffect(() => {
    if (choiceOne && choiceTwo) {
      setDisabled(true);
      if (choiceOne.value === choiceTwo.value) {
        setCards(prevCards => {
          return prevCards.map(card => {
            if (card.value === choiceOne.value) {
              return { ...card, isMatched: true };
            } else {
              return card;
            }
          });
        });
        resetTurn();
      } else {
        setTimeout(() => resetTurn(), 1000);
      }
    }
  }, [choiceOne, choiceTwo]);

  useEffect(() => {
    if (cards.length > 0 && cards.every(c => c.isMatched)) {
        setCompleted(true);
        setTimeout(() => {
            setLevel(l => l + 1);
        }, 2000);
    }
  }, [cards]);

  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setTurns(prevTurns => prevTurns + 1);
    setDisabled(false);
  };

  useEffect(() => { startLevel(); }, [startLevel]);

  return (
    <GameContainer title={`Jogo da Memória - Nível ${level}`} color="text-blue-500" onRestart={() => { setLevel(1); startLevel(); }} instructions="Encontre os pares de fotos iguais!">
      {completed && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-3xl">
           <div className="text-center animate-bounce">
                <h3 className="text-4xl font-bold text-blue-500 mb-2">Parabéns!</h3>
                <p className="text-xl text-gray-600">Próximo nível...</p>
           </div>
        </div>
      )}
      <div className={`grid gap-2 md:gap-4 ${cards.length > 16 ? 'grid-cols-5' : cards.length > 12 ? 'grid-cols-4' : 'grid-cols-4'}`}>
        {cards.map(card => (
          <div key={card.id} className="relative aspect-square">
            <motion.div
              className={`w-full h-full rounded-xl cursor-pointer shadow-md overflow-hidden flex items-center justify-center transition-all duration-300 ${
                card.isFlipped || card.isMatched || card === choiceOne || card === choiceTwo
                  ? 'bg-white border-4 border-blue-400 rotate-0'
                  : 'bg-blue-400 rotate-180'
              }`}
              onClick={() => {
                if (!disabled && !(card.isFlipped || card.isMatched || card === choiceOne || card === choiceTwo)) {
                  handleChoice(card);
                }
              }}
              animate={{ rotateY: card.isFlipped || card.isMatched || card === choiceOne || card === choiceTwo ? 0 : 180 }}
            >
              {(card.isFlipped || card.isMatched || card === choiceOne || card === choiceTwo) ? (
                <img src={card.value} alt="animal" className="w-full h-full object-cover" />
              ) : (
                <span className="text-4xl">🐾</span>
              )}
            </motion.div>
          </div>
        ))}
      </div>
      <p className="text-center mt-4 font-bold text-gray-500">Tentativas: {turns}</p>
    </GameContainer>
  );
};

// --- 2. Math Game ---
const MathGame = () => {
  const [question, setQuestion] = useState({ a: 0, b: 0, op: '+', ans: 0 });
  const [options, setOptions] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'none' | 'correct' | 'wrong'>('none');

  const generateQuestion = () => {
    const isAddition = Math.random() > 0.5;
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    const ans = isAddition ? a + b : (a >= b ? a - b : b - a);
    const valA = isAddition ? a : (a >= b ? a : b);
    const valB = isAddition ? b : (a >= b ? b : a);

    setQuestion({ a: valA, b: valB, op: isAddition ? '+' : '-', ans });
    setFeedback('none');

    const opts = new Set<number>();
    opts.add(ans);
    while (opts.size < 3) {
      const r = Math.floor(Math.random() * 20);
      if (r !== ans && r >= 0) opts.add(r);
    }
    setOptions(Array.from(opts).sort(() => Math.random() - 0.5));
  };

  const checkAnswer = (val: number) => {
    if (val === question.ans) {
      setScore(score + 1);
      setFeedback('correct');
      setTimeout(generateQuestion, 1500);
    } else {
      setFeedback('wrong');
    }
  };

  useEffect(generateQuestion, []);

  return (
    <GameContainer title="Desafio Matemático" color="text-green-500" onRestart={() => { setScore(0); generateQuestion(); }}>
      <div className="text-center py-8">
        <div className="text-5xl md:text-8xl font-fredoka font-bold text-gray-800 mb-8 flex flex-wrap justify-center items-center gap-4">
          <span className="bg-white px-4 py-2 rounded-xl shadow-inner">{question.a}</span>
          <span className="text-green-500">{question.op}</span>
          <span className="bg-white px-4 py-2 rounded-xl shadow-inner">{question.b}</span>
          <span>=</span>
          {feedback === 'correct' ? (
             <motion.span 
             initial={{ scale: 0 }} animate={{ scale: 1 }}
             className="text-green-600"
            >
              {question.ans}
            </motion.span>
          ) : (
            <span className="text-blue-500">?</span>
          )}
        </div>

        <div className="flex gap-4 justify-center">
          {options.map((opt, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => checkAnswer(opt)}
              disabled={feedback === 'correct'}
              className={`w-20 h-20 md:w-24 md:h-24 rounded-full text-white text-3xl font-bold shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300 ${feedback === 'correct' && opt === question.ans ? 'bg-green-500' : 'bg-blue-500 hover:bg-blue-600'}`}
            >
              {opt}
            </motion.button>
          ))}
        </div>

        {feedback === 'correct' && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="mt-6 text-green-500 font-bold text-2xl">Muito bem! 🎉</motion.div>}
        {feedback === 'wrong' && <motion.div initial={{ x: -10 }} animate={{ x: 0 }} className="mt-6 text-red-500 font-bold text-2xl">Tente de novo! 🤔</motion.div>}
        
        <p className="mt-8 text-gray-500 font-bold">Pontuação: {score}</p>
      </div>
    </GameContainer>
  );
};

// --- 3. Color Game ---
const ColorGame = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isSpinning, setIsSpinning] = useState(true); // Auto-spin by default
  const [rotation, setRotation] = useState(0);
  const [targetColor, setTargetColor] = useState<{name:string, color:string, hex: string}>({name:'', color:'', hex:''});
  const [feedback, setFeedback] = useState('');
  const [score, setScore] = useState(0);

  const colors = [
    { name: 'Vermelho', color: 'red', hex: '#EF4444' },
    { name: 'Azul', color: 'blue', hex: '#3B82F6' },
    { name: 'Amarelo', color: 'yellow', hex: '#FACC15' },
    { name: 'Verde', color: 'green', hex: '#22C55E' },
    { name: 'Roxo', color: 'purple', hex: '#A855F7' },
    { name: 'Laranja', color: 'orange', hex: '#F97316' },
    { name: 'Rosa', color: 'pink', hex: '#EC4899' },
    { name: 'Ciano', color: 'cyan', hex: '#06B6D4' },
  ];

  const pickNewTarget = () => {
    const random = colors[Math.floor(Math.random() * colors.length)];
    setTargetColor(random);
    setFeedback('');
    setIsSpinning(true);
  };

  useEffect(() => {
    pickNewTarget();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = canvas.width / 2 - 20;
    const sliceAngle = (2 * Math.PI) / colors.length;

    let animationFrameId: number;

    const drawWheel = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < colors.length; i++) {
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        const startAngle = i * sliceAngle + (rotation * Math.PI) / 180;
        const endAngle = (i + 1) * sliceAngle + (rotation * Math.PI) / 180;
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = colors[i].hex;
        ctx.fill();
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.moveTo(canvas.width - 10, centerY);
      ctx.lineTo(canvas.width + 10, centerY - 15);
      ctx.lineTo(canvas.width + 10, centerY + 15);
      ctx.fillStyle = '#333';
      ctx.fill();
    };

    drawWheel();

    if (isSpinning) {
      const animate = () => {
        // Reduced speed: 0.5 degrees per frame
        setRotation(prev => (prev + 0.5) % 360);
        animationFrameId = requestAnimationFrame(animate);
      };
      animate();
    }

    return () => cancelAnimationFrame(animationFrameId);
  }, [rotation, isSpinning]);

  const stopWheel = () => {
    if (isSpinning) {
      setIsSpinning(false);
      const normalizedRotation = rotation % 360;
      const pointerAngle = (360 - normalizedRotation) % 360;
      const sliceDeg = 360 / colors.length;
      const index = Math.floor(pointerAngle / sliceDeg);
      
      const selected = colors[index];
      if (selected.name === targetColor.name) {
        setFeedback('Parabéns! Você acertou! 🎉');
        setScore(s => s + 1);
        setTimeout(pickNewTarget, 2000);
      } else {
        setFeedback(`Ops! Caiu no ${selected.name}.`);
        setTimeout(() => setIsSpinning(true), 1500);
      }
    }
  };

  return (
    <GameContainer title="Roleta das Cores" color="text-yellow-500" onRestart={() => { setScore(0); pickNewTarget(); }}>
      <div className="flex flex-col items-center">
        <h3 className="text-2xl font-fredoka mb-4 flex items-center gap-2 text-gray-700">
          Pare na cor: 
          {/* Display Name instead of colored swatch, standard text color */}
          <span className="font-bold text-gray-800 text-3xl ml-2 uppercase tracking-wide">{targetColor.name}</span>
        </h3>
        
        <div className="relative">
          <canvas ref={canvasRef} width={300} height={300} className="max-w-full" />
          <div className="absolute top-1/2 right-[-20px] transform -translate-y-1/2">
             <div className="w-0 h-0 border-t-[10px] border-t-transparent border-r-[20px] border-r-black border-b-[10px] border-b-transparent"></div>
          </div>
        </div>

        <button 
          onClick={stopWheel}
          disabled={!isSpinning}
          className={`mt-6 px-8 py-3 rounded-full text-xl font-bold shadow-lg text-white transition-transform active:scale-95 ${!isSpinning ? 'bg-gray-400 cursor-not-allowed' : 'bg-red-500 hover:bg-red-600'}`}
        >
          PARAR!
        </button>

        <p className="mt-4 text-xl font-bold h-8 text-gray-700">{feedback}</p>
        <p className="mt-2 text-gray-500">Pontos: {score}</p>
      </div>
    </GameContainer>
  );
};

// --- 4. Drawing Game ---
const DrawingGame = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canvasSnapshot = useRef<ImageData | null>(null); // For previewing shapes
  const [color, setColor] = useState('#000000');
  const [lineWidth, setLineWidth] = useState(5);
  const [tool, setTool] = useState<'brush'|'bucket'|'square'|'circle'|'triangle'|'star'>('brush');
  const [startPos, setStartPos] = useState<{x:number, y:number} | null>(null);

  const palette = [
    '#000000', '#4B5563', '#9CA3AF', '#FFFFFF', 
    '#EF4444', '#DC2626', '#991B1B', '#F87171',
    '#F59E0B', '#D97706', '#B45309', '#FBBF24',
    '#FACC15', '#EAB308', '#CA8A04', '#FEF08A',
    '#10B981', '#059669', '#047857', '#34D399',
    '#3B82F6', '#2563EB', '#1D4ED8', '#60A5FA',
    '#6366F1', '#4F46E5', '#4338CA', '#818CF8',
    '#8B5CF6', '#7C3AED', '#5B21B6', '#A78BFA',
    '#EC4899', '#DB2777', '#BE185D', '#F472B6'
  ];

  const getCoordinates = (e: React.MouseEvent | React.TouchEvent, canvas: HTMLCanvasElement) => {
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }
    const rect = canvas.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const floodFill = (ctx: CanvasRenderingContext2D, startX: number, startY: number, fillColor: string) => {
    const width = ctx.canvas.width;
    const height = ctx.canvas.height;
    const imgData = ctx.getImageData(0, 0, width, height);
    const data = imgData.data;
    
    // Parse hex color
    const hex = fillColor.replace('#', '');
    const fillR = parseInt(hex.substring(0, 2), 16);
    const fillG = parseInt(hex.substring(2, 4), 16);
    const fillB = parseInt(hex.substring(4, 6), 16);

    const pixelPos = (startY * width + startX) * 4;
    const startR = data[pixelPos];
    const startG = data[pixelPos + 1];
    const startB = data[pixelPos + 2];
    const startA = data[pixelPos + 3];

    // If trying to fill with the same color, or clicking on fully transparent if canvas not initialized correctly
    if (startR === fillR && startG === fillG && startB === fillB && startA === 255) return;

    const matchStartColor = (pos: number) => {
        // Tolerance for anti-aliasing (approximate match)
        const r = data[pos], g = data[pos+1], b = data[pos+2], a = data[pos+3];
        // Exact match works best for simple canvas apps
        return r === startR && g === startG && b === startB && a === startA;
    }

    const colorPixel = (pos: number) => {
        data[pos] = fillR;
        data[pos + 1] = fillG;
        data[pos + 2] = fillB;
        data[pos + 3] = 255;
    }

    const stack = [[startX, startY]];

    while(stack.length) {
        const [curX, curY] = stack.pop()!;
        let pos = (curY * width + curX) * 4;

        if (curX >= 0 && curX < width && curY >= 0 && curY < height && matchStartColor(pos)) {
            colorPixel(pos);
            stack.push([curX + 1, curY]);
            stack.push([curX - 1, curY]);
            stack.push([curX, curY + 1]);
            stack.push([curX, curY - 1]);
        }
    }
    ctx.putImageData(imgData, 0, 0);
  };

  const drawShape = (ctx: CanvasRenderingContext2D, start: {x:number, y:number}, end: {x:number, y:number}, shape: string) => {
      ctx.beginPath();
      ctx.fillStyle = color;
      const w = end.x - start.x;
      const h = end.y - start.y;

      if (shape === 'square') {
          ctx.fillRect(start.x, start.y, w, h);
      } else if (shape === 'circle') {
          const radius = Math.sqrt(w*w + h*h);
          ctx.arc(start.x, start.y, radius, 0, 2 * Math.PI);
          ctx.fill();
      } else if (shape === 'triangle') {
          ctx.moveTo(start.x, start.y - h); // Top
          ctx.lineTo(start.x - w, start.y + h); // Left
          ctx.lineTo(start.x + w, start.y + h); // Right
          ctx.fill();
      } else if (shape === 'star') {
          const cx = start.x;
          const cy = start.y;
          const spikes = 5;
          const outerRadius = Math.sqrt(w*w + h*h);
          const innerRadius = outerRadius / 2;
          let rot = Math.PI / 2 * 3;
          let x = cx;
          let y = cy;
          const step = Math.PI / spikes;

          ctx.moveTo(cx, cy - outerRadius);
          for (let i = 0; i < spikes; i++) {
            x = cx + Math.cos(rot) * outerRadius;
            y = cy + Math.sin(rot) * outerRadius;
            ctx.lineTo(x, y);
            rot += step;

            x = cx + Math.cos(rot) * innerRadius;
            y = cy + Math.sin(rot) * innerRadius;
            ctx.lineTo(x, y);
            rot += step;
          }
          ctx.lineTo(cx, cy - outerRadius);
          ctx.fill();
      }
  };

  const startAction = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const coords = getCoordinates(e, canvas);

    if (tool === 'bucket') {
        floodFill(ctx, Math.floor(coords.x), Math.floor(coords.y), color);
        return;
    }

    setStartPos(coords);

    if (tool !== 'brush') {
      // Save canvas state for shape preview
      canvasSnapshot.current = ctx.getImageData(0, 0, canvas.width, canvas.height);
    }

    if (tool === 'brush') {
        ctx.beginPath();
        ctx.moveTo(coords.x, coords.y);
    }
  };

  const moveAction = (e: React.MouseEvent | React.TouchEvent) => {
    if (!startPos) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const coords = getCoordinates(e, canvas);

    if (tool === 'brush') {
        ctx.lineTo(coords.x, coords.y);
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
        ctx.lineCap = 'round';
        ctx.stroke();
    } else if (tool !== 'bucket' && canvasSnapshot.current) {
        // Preview logic: restore original state, then draw shape
        ctx.putImageData(canvasSnapshot.current, 0, 0);
        drawShape(ctx, startPos, coords, tool);
    }
  };

  const endAction = (e: React.MouseEvent | React.TouchEvent) => {
    if (!startPos) return;
    // Finalize shape
    if (tool !== 'brush' && tool !== 'bucket' && canvasSnapshot.current) {
       // Handled by moveAction's last frame + keeping it there.
       // Just clean up references.
       canvasSnapshot.current = null;
    }
    setStartPos(null);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
        const rect = canvas.parentElement?.getBoundingClientRect();
        if(rect) {
            canvas.width = rect.width;
            canvas.height = 450;
        }
    }
  }, []);

  return (
    <GameContainer title="Lousa Mágica" color="text-purple-500" onRestart={clearCanvas}>
      <div className="flex flex-col gap-4">
        <div className="bg-gray-100 p-3 rounded-xl flex flex-col gap-3">
            <div className="flex items-center justify-between gap-4 flex-wrap">
                 <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-gray-500">Ferramentas:</span>
                    <div className="flex gap-1 bg-white p-1 rounded-lg shadow-sm">
                        <button onClick={() => setTool('brush')} className={`p-2 rounded ${tool === 'brush' ? 'bg-purple-100 text-purple-600' : ''}`} title="Pincel"><ArrowUp className="rotate-45" size={20}/></button>
                        <button onClick={() => setTool('bucket')} className={`p-2 rounded ${tool === 'bucket' ? 'bg-purple-100 text-purple-600' : ''}`} title="Balde"><PaintBucket size={20}/></button>
                        <button onClick={() => setTool('square')} className={`p-2 rounded ${tool === 'square' ? 'bg-purple-100 text-purple-600' : ''}`} title="Quadrado"><Square size={20}/></button>
                        <button onClick={() => setTool('circle')} className={`p-2 rounded ${tool === 'circle' ? 'bg-purple-100 text-purple-600' : ''}`} title="Círculo"><Circle size={20}/></button>
                        <button onClick={() => setTool('triangle')} className={`p-2 rounded ${tool === 'triangle' ? 'bg-purple-100 text-purple-600' : ''}`} title="Triângulo"><Triangle size={20}/></button>
                        <button onClick={() => setTool('star')} className={`p-2 rounded ${tool === 'star' ? 'bg-purple-100 text-purple-600' : ''}`} title="Estrela"><Star size={20}/></button>
                    </div>
                 </div>
                 <div className="flex gap-2">
                    <input type="range" min="2" max="30" value={lineWidth} onChange={(e) => setLineWidth(Number(e.target.value))} className="w-24 accent-purple-500"/>
                    <button onClick={() => setColor('#FFFFFF')} className="p-2 rounded hover:bg-gray-200" title="Borracha"><Eraser size={20} /></button>
                    <button onClick={clearCanvas} className="p-2 rounded hover:bg-red-100 text-red-500" title="Limpar Tudo"><Trash2 size={20} /></button>
                 </div>
            </div>
            
            <div className="grid grid-cols-9 sm:grid-cols-12 gap-1.5 justify-center">
                {palette.map(c => (
                    <button 
                        key={c} 
                        onClick={() => setColor(c)}
                        className={`w-6 h-6 md:w-8 md:h-8 rounded-full border-2 transition-transform hover:scale-110 ${color === c ? 'border-gray-800 scale-110 ring-2 ring-offset-1 ring-gray-400' : 'border-white'}`}
                        style={{ backgroundColor: c }}
                        title={c}
                    />
                ))}
            </div>
        </div>
        
        <div className="border-4 border-purple-200 rounded-xl overflow-hidden touch-none relative h-[450px] w-full bg-white cursor-crosshair shadow-inner">
            <canvas
                ref={canvasRef}
                onMouseDown={startAction}
                onMouseMove={moveAction}
                onMouseUp={endAction}
                onMouseLeave={endAction}
                onTouchStart={startAction}
                onTouchMove={moveAction}
                onTouchEnd={endAction}
                className="absolute inset-0 w-full h-full"
            />
        </div>
      </div>
    </GameContainer>
  );
};

// --- 5. Word Search Game ---
const WordSearchGame = () => {
    const GRID_SIZE = 10;
    // Expanded list with accents and cedillas
    const ALL_WORDS = [
      "AMOR", "PAZ", "LUZ", "VIDA", "SOL", "LUA", "CÉU", "MAR", "FLOR", "BEM", 
      "RISO", "BOLA", "GATO", "CÃO", "AVE", "MÃE", "PAI", "TIA", "TIO", "AVÔ", 
      "DOCE", "PALA", "SUCO", "ÁGUA", "AR", "PÉ", "MÃO", "OLÁ", "SIM", "NÃO", 
      "DIA", "ANO", "MÊS", "UVA", "OVO", "SAL", "MEL", "RIO", "COR", "VER", 
      "LER", "DAR", "IR", "VIR", "SER", "TER", "CRER", "ORAR", "AMAR", "AMIGO",
      "VIVÊNCIA", "UNIÃO", "FÉ", "VOVÓ", "IRMÃO"
    ];

    const [level, setLevel] = useState(1);
    const [grid, setGrid] = useState<string[][]>([]);
    const [currentWords, setCurrentWords] = useState<string[]>([]);
    const [foundWords, setFoundWords] = useState<string[]>([]); // Tracks words found in current level
    const [totalFoundCount, setTotalFoundCount] = useState(0); // Tracks total found across game
    const [selectedCells, setSelectedCells] = useState<{r:number, c:number}[]>([]);
    const [foundCells, setFoundCells] = useState<Set<string>>(new Set());
    const [toast, setToast] = useState('');

    const generateGrid = useCallback(() => {
        const shuffled = [...ALL_WORDS].sort(() => 0.5 - Math.random());
        const levelWords = shuffled.slice(0, 4);
        
        const newGrid = Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(''));
        
        for (const word of levelWords) {
            let placed = false;
            let attempts = 0;
            while (!placed && attempts < 100) {
                const direction = Math.floor(Math.random() * 3); // 0: horiz, 1: vert, 2: diag
                const r = Math.floor(Math.random() * GRID_SIZE);
                const c = Math.floor(Math.random() * GRID_SIZE);
                
                if (canPlace(newGrid, word, r, c, direction)) {
                    place(newGrid, word, r, c, direction);
                    placed = true;
                }
                attempts++;
            }
        }

        const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZÁÉÍÓÚÃÕÂÊÔÇ";
        for(let r=0; r<GRID_SIZE; r++) {
            for(let c=0; c<GRID_SIZE; c++) {
                if(newGrid[r][c] === '') {
                    newGrid[r][c] = letters[Math.floor(Math.random() * letters.length)];
                }
            }
        }

        setGrid(newGrid);
        setCurrentWords(levelWords);
        setFoundWords([]);
        setFoundCells(new Set());
        setSelectedCells([]);
    }, []);

    const canPlace = (g: string[][], w: string, r: number, c: number, dir: number) => {
        if (dir === 0) {
            if (c + w.length > GRID_SIZE) return false;
            for (let i = 0; i < w.length; i++) if (g[r][c + i] !== '' && g[r][c + i] !== w[i]) return false;
        } else if (dir === 1) {
            if (r + w.length > GRID_SIZE) return false;
            for (let i = 0; i < w.length; i++) if (g[r + i][c] !== '' && g[r + i][c] !== w[i]) return false;
        } else {
            if (r + w.length > GRID_SIZE || c + w.length > GRID_SIZE) return false;
            for (let i = 0; i < w.length; i++) if (g[r + i][c + i] !== '' && g[r + i][c + i] !== w[i]) return false;
        }
        return true;
    };

    const place = (g: string[][], w: string, r: number, c: number, dir: number) => {
        for (let i = 0; i < w.length; i++) {
            if (dir === 0) g[r][c + i] = w[i];
            else if (dir === 1) g[r + i][c] = w[i];
            else g[r + i][c + i] = w[i];
        }
    };

    const toggleCell = (r: number, c: number) => {
        if (foundCells.has(`${r}-${c}`)) return;

        const existingIndex = selectedCells.findIndex(cell => cell.r === r && cell.c === c);
        if (existingIndex >= 0) {
            const newSel = [...selectedCells];
            newSel.splice(existingIndex, 1);
            setSelectedCells(newSel);
        } else {
            setSelectedCells([...selectedCells, {r, c}]);
        }
    };

    const checkSelection = () => {
        if (selectedCells.length < 2) return;

        const cells = [...selectedCells].sort((a,b) => (a.r - b.r) || (a.c - b.c));
        
        let word = "";
        cells.forEach(cell => word += grid[cell.r][cell.c]);
        
        const revWord = word.split('').reverse().join('');

        if (currentWords.includes(word) && !foundWords.includes(word)) {
            handleWordFound(word, cells);
        } else if (currentWords.includes(revWord) && !foundWords.includes(revWord)) {
            handleWordFound(revWord, cells);
        } else {
            setToast('Tente novamente');
            setTimeout(() => setToast(''), 1000);
            setSelectedCells([]);
        }
    };

    const handleWordFound = (word: string, cells: {r: number, c: number}[]) => {
        setFoundWords([...foundWords, word]);
        setTotalFoundCount(prev => prev + 1);
        setToast(`Achou: ${word}!`);
        
        const newFound = new Set(foundCells);
        cells.forEach(c => newFound.add(`${c.r}-${c.c}`));
        setFoundCells(newFound);
        
        setSelectedCells([]);
    };

    useEffect(() => {
        if (foundWords.length > 0 && foundWords.length === currentWords.length) {
            setTimeout(() => {
                setLevel(l => l + 1);
                generateGrid();
                setToast('Próximo Nível! 🚀');
            }, 1500);
        }
    }, [foundWords, currentWords, generateGrid]);

    useEffect(() => {
        generateGrid();
    }, [generateGrid]);

    return (
        <GameContainer title={`Caça Palavras - Nível ${level}`} color="text-red-500" onRestart={() => { setTotalFoundCount(0); generateGrid(); }} instructions="Toque nas letras para formar as palavras.">
            <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex-1 w-full overflow-x-auto">
                    <div className="grid gap-1 bg-gray-200 p-2 rounded-lg select-none min-w-[300px]" style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}>
                        {grid.map((row, r) => (
                            row.map((char, c) => {
                                const isSelected = selectedCells.some(cell => cell.r === r && cell.c === c);
                                const isFound = foundCells.has(`${r}-${c}`);
                                
                                return (
                                    <div 
                                        key={`${r}-${c}`}
                                        onClick={() => toggleCell(r, c)}
                                        className={`
                                            aspect-square flex items-center justify-center font-bold text-lg md:text-xl rounded cursor-pointer transition-colors shadow-sm
                                            ${isFound ? 'bg-green-500 text-white scale-100' : isSelected ? 'bg-yellow-400 text-yellow-900 scale-105' : 'bg-white text-gray-700 hover:bg-gray-50'}
                                        `}
                                    >
                                        {char}
                                    </div>
                                )
                            })
                        ))}
                    </div>
                </div>
                <div className="w-full md:w-56 bg-red-50 p-4 rounded-xl shadow-inner">
                    <div className="mb-4">
                        <div className="flex justify-between text-xs font-bold text-gray-500 mb-1">
                            <span>Total Descoberto</span>
                            <span>{totalFoundCount} / {ALL_WORDS.length}</span>
                        </div>
                        <div className="w-full bg-red-200 rounded-full h-3">
                            <motion.div 
                                className="bg-green-500 h-3 rounded-full" 
                                initial={{ width: 0 }}
                                animate={{ width: `${(totalFoundCount / ALL_WORDS.length) * 100}%` }}
                                transition={{ duration: 0.5 }}
                            />
                        </div>
                    </div>

                    <h3 className="font-bold mb-4 text-red-800 border-b border-red-200 pb-2">Nível Atual:</h3>
                    <ul className="space-y-3">
                        {currentWords.map(word => (
                            <li key={word} className={`flex items-center gap-2 font-medium ${foundWords.includes(word) ? 'text-green-600 font-bold' : 'text-gray-700'}`}>
                                {foundWords.includes(word) ? <Check size={18} className="text-green-600"/> : <div className="w-4 h-4 border-2 border-gray-400 rounded-full"/>}
                                <span className={foundWords.includes(word) ? 'line-through opacity-70' : ''}>{word}</span>
                            </li>
                        ))}
                    </ul>
                    <button 
                        onClick={checkSelection}
                        className="mt-6 w-full py-3 bg-red-500 text-white rounded-lg font-bold shadow hover:bg-red-600 active:scale-95 transition-all"
                    >
                        Verificar Seleção
                    </button>
                    {toast && <div className="mt-2 text-center font-bold text-blue-600 animate-pulse">{toast}</div>}
                </div>
            </div>
        </GameContainer>
    );
};

// --- 6. Flappy Bird Clone ---
const FlappyBird = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const scoreRef = useRef(0); // Use ref for game loop syncing

  const startGame = () => {
    setIsPlaying(true);
    setScore(0);
    scoreRef.current = 0;
  };

  useEffect(() => {
    if (!isPlaying) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let birdY = 200;
    let birdVelocity = -6; // Initial jump when game starts
    const gravity = 0.5;
    
    let pipes: {x: number, topHeight: number, passed: boolean}[] = [];
    const pipeWidth = 50;
    const pipeGap = 150;
    const pipeSpeed = 3;
    let frameCount = 0;
    
    let animationId: number;

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      birdVelocity += gravity;
      birdY += birdVelocity;

      // Draw Bird
      ctx.fillStyle = '#FCD34D'; 
      ctx.beginPath();
      ctx.arc(100, birdY, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      
      // Eye
      ctx.fillStyle = 'white';
      ctx.beginPath();
      ctx.arc(106, birdY - 4, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'black';
      ctx.beginPath();
      ctx.arc(108, birdY - 4, 2, 0, Math.PI * 2);
      ctx.fill();

      // Pipes
      if (frameCount % 100 === 0) {
        pipes.push({
          x: canvas.width,
          topHeight: Math.random() * (canvas.height - pipeGap - 100) + 50,
          passed: false
        });
      }

      ctx.fillStyle = '#4ADE80'; 
      for (let i = 0; i < pipes.length; i++) {
        const p = pipes[i];
        p.x -= pipeSpeed;
        
        ctx.fillRect(p.x, 0, pipeWidth, p.topHeight);
        ctx.strokeRect(p.x, 0, pipeWidth, p.topHeight);
        
        const bottomY = p.topHeight + pipeGap;
        ctx.fillRect(p.x, bottomY, pipeWidth, canvas.height - bottomY);
        ctx.strokeRect(p.x, bottomY, pipeWidth, canvas.height - bottomY);

        // Score update logic
        if (!p.passed && p.x + pipeWidth < 100 - 15) { 
            p.passed = true;
            scoreRef.current += 1;
            setScore(scoreRef.current); // Force re-render for UI
        }

        // Collision detection
        if (
          (100 + 15 > p.x && 100 - 15 < p.x + pipeWidth && (birdY - 15 < p.topHeight || birdY + 15 > bottomY)) ||
          birdY + 15 > canvas.height || birdY - 15 < 0
        ) {
          setIsPlaying(false);
          cancelAnimationFrame(animationId);
          return;
        }
      }

      pipes = pipes.filter(p => p.x + pipeWidth > 0);
      frameCount++;
      animationId = requestAnimationFrame(loop);
    };

    animationId = requestAnimationFrame(loop);

    const jump = () => { birdVelocity = -8; };
    const handleInput = (e: any) => {
        if(!isPlaying) return;
        e.preventDefault();
        jump();
    };

    window.addEventListener('keydown', handleInput);
    canvas.addEventListener('touchstart', handleInput);
    canvas.addEventListener('mousedown', handleInput);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('keydown', handleInput);
      canvas.removeEventListener('touchstart', handleInput);
      canvas.removeEventListener('mousedown', handleInput);
    };
  }, [isPlaying]);

  return (
    <GameContainer title="Passarinho Voador" color="text-sky-500" onRestart={() => { setScore(0); setIsPlaying(false); }}>
      <div className="flex flex-col items-center relative">
        <div className="relative">
            <canvas 
                ref={canvasRef} 
                width={350} 
                height={400} 
                className="bg-sky-200 rounded-xl cursor-pointer shadow-inner block"
            />
            {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/10 rounded-xl">
                    <button 
                        onClick={startGame}
                        className="px-8 py-6 bg-green-500 text-white rounded-full font-bold text-2xl hover:bg-green-600 shadow-xl border-4 border-white active:scale-95 transition-transform flex flex-col items-center animate-bounce"
                    >
                        <Play size={40} className="mb-1 fill-current" />
                        {score > 0 ? 'JOGAR DE NOVO' : 'COMEÇAR'}
                    </button>
                </div>
            )}
        </div>
        <p className="mt-2 text-xl font-bold text-gray-600">Pontos: {score}</p>
        <p className="text-gray-400 text-sm">Toque na tela para voar</p>
      </div>
    </GameContainer>
  );
};

// --- 7. Snake Game ---
const SnakeGame = () => {
    const GRID_SIZE = 15;
    const [snake, setSnake] = useState<{x:number, y:number}[]>([{x:5, y:5}]);
    const [food, setFood] = useState({x:10, y:10});
    const [dir, setDir] = useState({x:1, y:0});
    const [gameOver, setGameOver] = useState(false);
    const [score, setScore] = useState(0);
    const [isPaused, setIsPaused] = useState(true);

    const moveSnake = useCallback(() => {
        if(gameOver || isPaused) return;

        const newHead = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

        // Check walls
        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
            setGameOver(true);
            return;
        }

        // Check self
        if (snake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
            setGameOver(true);
            return;
        }

        const newSnake = [newHead, ...snake];

        if (newHead.x === food.x && newHead.y === food.y) {
            setScore(s => s + 10);
            setFood({
                x: Math.floor(Math.random() * GRID_SIZE),
                y: Math.floor(Math.random() * GRID_SIZE)
            });
        } else {
            newSnake.pop();
        }

        setSnake(newSnake);
    }, [snake, dir, food, gameOver, isPaused]);

    useEffect(() => {
        const interval = setInterval(moveSnake, 200);
        return () => clearInterval(interval);
    }, [moveSnake]);

    const changeDir = (x: number, y: number) => {
        if(dir.x !== -x && dir.y !== -y) setDir({x, y});
        setIsPaused(false);
    };

    const restart = () => {
        setSnake([{x:5, y:5}]);
        setDir({x:1, y:0});
        setGameOver(false);
        setScore(0);
        setIsPaused(true);
    };

    return (
        <GameContainer title="Cobrinha Retro" color="text-emerald-500" onRestart={restart}>
            <div className="flex flex-col items-center">
                {/* Retro Styling: Dark bg, bright pixels */}
                <div className="relative bg-gray-900 p-2 rounded-lg border-4 border-gray-600 shadow-2xl">
                    <div 
                        className="grid gap-px bg-gray-800"
                        style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 20px)`, gridTemplateRows: `repeat(${GRID_SIZE}, 20px)` }}
                    >
                        {Array.from({length: GRID_SIZE*GRID_SIZE}).map((_, i) => {
                            const x = i % GRID_SIZE;
                            const y = Math.floor(i / GRID_SIZE);
                            const isSnake = snake.some(s => s.x === x && s.y === y);
                            const isHead = snake[0].x === x && snake[0].y === y;
                            const isFood = food.x === x && food.y === y;

                            return (
                                <div key={i} className={`w-full h-full 
                                    ${isHead ? 'bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.8)]' 
                                    : isSnake ? 'bg-green-600' 
                                    : isFood ? 'bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]' 
                                    : 'bg-black/40'}
                                `} />
                            );
                        })}
                    </div>
                    {gameOver && (
                        <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                            <div className="text-center">
                                <p className="text-green-500 font-bold text-2xl font-mono mb-2">GAME OVER</p>
                                <button onClick={restart} className="bg-green-600 text-black px-4 py-1 font-bold font-mono hover:bg-green-500">RESTART</button>
                            </div>
                        </div>
                    )}
                    {isPaused && !gameOver && (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <p className="text-white/50 font-mono text-xl animate-pulse">PRESS ARROW</p>
                        </div>
                    )}
                </div>

                <div className="mt-6 grid grid-cols-3 gap-3">
                    <div/>
                    <button onClick={() => changeDir(0, -1)} className="w-16 h-16 bg-gray-800 rounded-lg shadow-lg flex items-center justify-center active:bg-gray-700 text-green-500 border-b-4 border-gray-950 active:border-b-0 active:translate-y-1"><ArrowUp/></button>
                    <div/>
                    <button onClick={() => changeDir(-1, 0)} className="w-16 h-16 bg-gray-800 rounded-lg shadow-lg flex items-center justify-center active:bg-gray-700 text-green-500 border-b-4 border-gray-950 active:border-b-0 active:translate-y-1"><ArrowLeft/></button>
                    <button onClick={() => changeDir(0, 1)} className="w-16 h-16 bg-gray-800 rounded-lg shadow-lg flex items-center justify-center active:bg-gray-700 text-green-500 border-b-4 border-gray-950 active:border-b-0 active:translate-y-1"><ArrowDown/></button>
                    <button onClick={() => changeDir(1, 0)} className="w-16 h-16 bg-gray-800 rounded-lg shadow-lg flex items-center justify-center active:bg-gray-700 text-green-500 border-b-4 border-gray-950 active:border-b-0 active:translate-y-1"><ArrowRight/></button>
                </div>
                <p className="mt-4 font-mono text-green-700 font-bold">SCORE: {score}</p>
            </div>
        </GameContainer>
    );
};

// --- 8. Bubble Pop Game ---
const BubblePop = () => {
    const ROWS = 8;
    const COLS = 8;
    const COLORS = ['bg-red-400', 'bg-blue-400', 'bg-green-400', 'bg-yellow-400', 'bg-purple-400'];
    
    const [board, setBoard] = useState<{id: number, color: string}[][]>([]);
    const [score, setScore] = useState(0);

    const initBoard = () => {
        const newBoard = Array(ROWS).fill(null).map((_, r) => 
            Array(COLS).fill(null).map((_, c) => ({
                id: Math.random(), 
                color: COLORS[Math.floor(Math.random() * COLORS.length)]
            }))
        );
        setBoard(newBoard);
        setScore(0);
    };

    useEffect(initBoard, []);

    const handlePop = (r: number, c: number) => {
        const cell = board[r][c];
        if(!cell.color) return;

        // Flood fill to find connected
        const toPop: {r:number, c:number}[] = [];
        const visited = new Set<string>();
        const stack = [{r, c}];
        
        while(stack.length > 0) {
            const curr = stack.pop()!;
            const key = `${curr.r}-${curr.c}`;
            if(visited.has(key)) continue;
            visited.add(key);
            toPop.push(curr);

            const neighbors = [
                {r: curr.r+1, c: curr.c}, {r: curr.r-1, c: curr.c},
                {r: curr.r, c: curr.c+1}, {r: curr.r, c: curr.c-1}
            ];

            neighbors.forEach(n => {
                if(n.r >=0 && n.r < ROWS && n.c >= 0 && n.c < COLS && board[n.r][n.c].color === cell.color) {
                    stack.push(n);
                }
            });
        }

        if(toPop.length < 2) return; // Need at least 2 to pop

        // Update score
        setScore(s => s + toPop.length * 10);

        // Remove bubbles (mark as empty string color, keeping ID for stable mapping if needed, 
        // but actually we want to shift. Let's create new board state)
        const newBoard = board.map(row => row.map(cell => ({...cell}))); // Deep copy
        
        toPop.forEach(p => {
             newBoard[p.r][p.c].color = ''; // Mark empty
        });

        // Apply Gravity (Column by Column, bottom to top)
        for(let col=0; col<COLS; col++) {
            let writeRow = ROWS - 1;
            for(let row=ROWS-1; row>=0; row--) {
                if(newBoard[row][col].color !== '') {
                    // If current cell is not empty, move it to writeRow
                    newBoard[writeRow][col] = newBoard[row][col];
                    
                    // If we moved it, clear the old position
                    if(writeRow !== row) {
                         newBoard[row][col] = { id: Math.random(), color: '' }; 
                    }
                    writeRow--;
                }
            }
            // Fill top with new random bubbles
            while(writeRow >= 0) {
                newBoard[writeRow][col] = { id: Math.random(), color: COLORS[Math.floor(Math.random() * COLORS.length)] };
                writeRow--;
            }
        }

        setBoard(newBoard);
    };

    return (
        <GameContainer title="Bubble Pop" color="text-pink-400" onRestart={initBoard} instructions="Toque em grupos de bolhas da mesma cor para estourar!">
            <div className="flex flex-col items-center">
                <div className="bg-white p-2 rounded-xl shadow-lg border-2 border-gray-100 overflow-hidden">
                    <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}>
                        <LayoutGroup>
                            {board.map((row, r) => (
                                row.map((cell, c) => (
                                    <motion.div
                                        layout
                                        key={cell.id} // Important for Framer Motion to track element across positions
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                                        whileTap={{ scale: 0.8 }}
                                        onClick={() => handlePop(r, c)}
                                        className={`w-8 h-8 md:w-10 md:h-10 rounded-full cursor-pointer shadow-sm ${cell.color}`}
                                    />
                                ))
                            ))}
                        </LayoutGroup>
                    </div>
                </div>
                <p className="mt-4 font-bold text-xl text-pink-500">Pontos: {score}</p>
            </div>
        </GameContainer>
    );
};

// --- Main Game Switching Component ---
interface GamePlayProps {
  gameType: Game['type'];
  onBack: () => void;
}

export const GamePlay: React.FC<GamePlayProps> = ({ gameType, onBack }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }} 
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      className="fixed inset-0 z-50 bg-slate-50 overflow-y-auto"
    >
      <div className="max-w-7xl mx-auto px-4 py-6">
        <button 
          onClick={onBack}
          className="mb-6 flex items-center text-gray-600 hover:text-blue-500 font-bold px-4 py-2 bg-white rounded-full shadow-sm"
        >
          <Undo size={20} className="mr-2" /> Voltar para Jogos
        </button>
        
        <div className="mt-4 pb-10">
          {gameType === 'memory' && <MemoryGame />}
          {gameType === 'math' && <MathGame />}
          {gameType === 'colors' && <ColorGame />}
          {gameType === 'drawing' && <DrawingGame />}
          {gameType === 'wordsearch' && <WordSearchGame />}
          {gameType === 'flappy' && <FlappyBird />}
          {gameType === 'snake' && <SnakeGame />}
          {gameType === 'bubble' && <BubblePop />}
        </div>
      </div>
    </motion.div>
  );
};