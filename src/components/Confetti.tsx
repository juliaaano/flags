import { useState, useEffect } from 'react';

interface ConfettiPiece {
  id: number;
  color: string;
  left: number;
  top: number;
  x: number;
  y: number;
  r: number;
  delay: number;
}

const COLORS = ['#7C4DFF', '#B388FF', '#4CAF50', '#EF5350', '#F8E71C', '#E8DEFF'];

export default function Confetti({ trigger }: { trigger: number }) {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (trigger === 0) return;
    const newPieces: ConfettiPiece[] = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      left: 40 + Math.random() * 20,
      top: 30 + Math.random() * 10,
      x: (Math.random() - 0.5) * 500,
      y: -200 + Math.random() * 500,
      r: Math.random() * 1080,
      delay: Math.random() * 0.3,
    }));
    setPieces(newPieces);
    const timer = setTimeout(() => setPieces([]), 1600);
    return () => clearTimeout(timer);
  }, [trigger]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[200]">
      {pieces.map(p => (
        <div
          key={p.id}
          className="absolute w-2.5 h-2.5 rounded-sm animate-confetti-fall"
          style={{
            background: p.color,
            left: `${p.left}%`,
            top: `${p.top}%`,
            '--x': `${p.x}px`,
            '--y': `${p.y}px`,
            '--r': `${p.r}deg`,
            animationDelay: `${p.delay}s`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
