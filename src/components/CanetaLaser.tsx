// Ilustração da caneta de laserterapia emitindo luz sobre a pele.
// Inspirada no aparelho da foto: corpo branco, ventilação, ponteira metálica fina e ponta azul.
// Desenhada na horizontal (ponta em 0,0) e girada para apontar para a pele.
export default function CanetaLaser() {
  return (
    <svg className="caneta" viewBox="0 0 360 280" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="caneta-corpo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#f3f1f4" />
          <stop offset="1" stopColor="#d6d1da" />
        </linearGradient>
        <linearGradient id="caneta-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef0f3" />
          <stop offset="0.5" stopColor="#b9c0c8" />
          <stop offset="1" stopColor="#8d959f" />
        </linearGradient>
        <linearGradient id="caneta-feixe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="0.6" stopColor="#cdb6d5" stopOpacity="0.7" />
          <stop offset="1" stopColor="#9f74ae" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id="caneta-pele" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ecd3c8" />
          <stop offset="1" stopColor="#d8b2a2" />
        </linearGradient>
        <radialGradient id="caneta-brilho">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.4" stopColor="#e6d6ec" stopOpacity="0.9" />
          <stop offset="1" stopColor="#cdb6d5" stopOpacity="0" />
        </radialGradient>
        <filter id="caneta-sombra" x="-20%" y="-40%" width="140%" height="180%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#6e4a80" floodOpacity="0.25" />
        </filter>
      </defs>

      {/* Pele */}
      <rect x="30" y="228" width="300" height="30" rx="15" fill="url(#caneta-pele)" />

      {/* Ondas de luz entrando na pele */}
      <g className="caneta-ondas" fill="none" stroke="#9f74ae" strokeWidth="2">
        <path className="caneta-onda" d="M98 228a22 14 0 0 1 44 0" />
        <path className="caneta-onda caneta-onda--2" d="M98 228a22 14 0 0 1 44 0" />
        <path className="caneta-onda caneta-onda--3" d="M98 228a22 14 0 0 1 44 0" />
      </g>

      {/* Feixe saindo da ponta */}
      <polygon className="caneta-feixe" points="116,170 124,170 160,228 80,228" fill="url(#caneta-feixe)" />
      <ellipse cx="120" cy="228" rx="42" ry="7" fill="#ffffff" opacity="0.7" className="caneta-feixe" />

      {/* Caneta: ponta em (120,168), corpo subindo para a direita */}
      <g transform="translate(120 168) rotate(-38) scale(0.78)" filter="url(#caneta-sombra)">
        {/* ponteira metálica fina */}
        <rect x="8" y="-3" width="86" height="6" rx="3" fill="url(#caneta-metal)" />
        {/* ponta azul */}
        <rect x="0" y="-5.5" width="13" height="11" rx="3" fill="#2f84d6" />
        {/* anel de encaixe */}
        <rect x="90" y="-9" width="16" height="18" rx="3" fill="url(#caneta-metal)" />
        {/* cabeça: alarga em direção ao cabo */}
        <path d="M104 -12 L178 -22 L178 22 L104 12 Z" fill="url(#caneta-corpo)" stroke="#d2ccd6" strokeWidth="1" />
        {/* aviso de laser */}
        <path d="M114 -9 l6 -10 l6 10 Z" fill="#f2c230" stroke="#8a6d00" strokeWidth="0.8" />
        {/* ventilação */}
        <g fill="#5b5560">
          <rect x="132" y="4" width="4" height="12" rx="2" />
          <rect x="140" y="4" width="4" height="13" rx="2" />
          <rect x="148" y="3" width="4" height="14" rx="2" />
          <rect x="156" y="3" width="4" height="15" rx="2" />
          <rect x="164" y="2" width="4" height="16" rx="2" />
        </g>
        {/* cabo com leve curva */}
        <path
          d="M176 -22 C210 -24 250 -20 300 -14 Q318 -12 318 0 Q318 12 300 14 C250 20 210 24 176 22 Z"
          fill="url(#caneta-corpo)"
          stroke="#d2ccd6"
          strokeWidth="1"
        />
        {/* botão */}
        <circle cx="200" cy="-14" r="3.2" fill="#c0392b" />
        <circle cx="212" cy="-15" r="3.2" fill="#9aa0a6" />
        {/* reflexo */}
        <path d="M184 -15 C220 -17 260 -14 296 -9" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.9" />
      </g>

      {/* Brilho na ponta */}
      <circle className="caneta-ponto" cx="120" cy="170" r="13" fill="url(#caneta-brilho)" />
    </svg>
  );
}
