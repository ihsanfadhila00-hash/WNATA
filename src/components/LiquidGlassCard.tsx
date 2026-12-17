import React, { useRef } from 'react';

interface LiquidGlassCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'orange';
  interactive?: boolean;
}

export const LiquidGlassCard: React.FC<LiquidGlassCardProps> = ({
  children,
  className = '',
  variant = 'default',
  interactive = true,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty('--mouse-x', `${x}px`);
    el.style.setProperty('--mouse-y', `${y}px`);
  };

  const baseClass =
    variant === 'orange'
      ? 'liquid-glass-orange'
      : `liquid-glass ${interactive ? 'liquid-glass-interactive' : ''}`;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`${baseClass} ${className}`}
    >
      {children}
    </div>
  );
};
