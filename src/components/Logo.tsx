import { IconeEstrela } from './Icones.tsx';
import './Logo.css';

interface LogoProps {
  /** Tamanho da letra em px */
  tamanho?: number;
  className?: string;
}

// Monograma "LD" inspirado no cartão: L e D sobrepostos com uma estrela de brilho.
export default function Logo({ tamanho = 64, className = '' }: LogoProps) {
  return (
    <span
      className={`logo ${className}`}
      style={{ '--tam': `${tamanho}px` }}
      role="img"
      aria-label="Monograma LD"
    >
      <span className="logo-l" aria-hidden="true">L</span>
      <span className="logo-d" aria-hidden="true">D</span>
      <IconeEstrela className="logo-estrela" />
    </span>
  );
}
