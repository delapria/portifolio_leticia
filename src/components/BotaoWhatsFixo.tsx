import { useEffect, useState } from 'react';
import { links } from '../data/perfil.ts';
import { IconeWhatsApp } from './Icones.tsx';
import './BotaoWhatsFixo.css';

// Botão fixo de WhatsApp, só no celular. Aparece depois que a pessoa rola um pouco.
export default function BotaoWhatsFixo() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const aoRolar = () => setVisivel(window.scrollY > 320);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  return (
    <a
      className={`whats-fixo ${visivel ? 'whats-fixo--visivel' : ''}`}
      href={links.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={visivel ? 0 : -1}
      aria-hidden={visivel ? undefined : 'true'}
    >
      <IconeWhatsApp />
      Agendar pelo WhatsApp
    </a>
  );
}
