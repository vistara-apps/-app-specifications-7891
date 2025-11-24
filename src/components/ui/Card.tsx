import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`rounded-lg bg-surface border border-white/10 shadow-card ${className}`}>
      {children}
    </div>
  );
}