import { perfil, links } from '../data/perfil.ts';
import { useReveal } from '../hooks/useReveal.ts';
import { IconeWhatsApp, IconeTelefone, IconeInstagram, IconeEmail, IconeMapa, type IconeProps } from './Icones.tsx';
import type { ComponentType } from 'react';
import './Contato.css';

interface Canal {
  Icone: ComponentType<IconeProps>;
  rotulo: string;
  valor: string;
  href: string;
  externo?: boolean;
}

export default function Contato() {
  const ref = useReveal();

  const canais: Canal[] = [
    { Icone: IconeTelefone, rotulo: 'Telefone', valor: perfil.telefoneExibicao, href: links.telefone },
    { Icone: IconeInstagram, rotulo: 'Instagram', valor: `@${perfil.instagram}`, href: links.instagram, externo: true },
    { Icone: IconeEmail, rotulo: 'E-mail', valor: perfil.email, href: links.email },
    { Icone: IconeMapa, rotulo: 'Onde atendo', valor: perfil.areaAtendimento, href: links.maps, externo: true },
  ];

  return (
    <section className="secao contato" id="contato" aria-labelledby="contato-titulo" ref={ref}>
      <div className="contato-luz" aria-hidden="true" />
      <div className="container contato-container">
        <p className="eyebrow contato-eyebrow" data-reveal="subir">
          Vamos conversar
        </p>
        <h2 id="contato-titulo" data-reveal="luz" style={{ '--i': 1 }}>
          Quer saber se o laser serve para você?
        </h2>
        <p className="contato-intro" data-reveal="subir" style={{ '--i': 2 }}>
          Me mande uma mensagem contando o que está acontecendo. Eu respondo e a gente marca a avaliação.
        </p>

        <a
          className="btn contato-btn"
          href={links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          data-reveal="escala"
          style={{ '--i': 3 }}
        >
          <IconeWhatsApp />
          Chamar no WhatsApp
        </a>

        <ul className="contato-canais">
          {canais.map(({ Icone, rotulo, valor, href, externo }, i) => (
            <li key={rotulo} data-reveal="subir" style={{ '--i': i + 4 }}>
              <a
                href={href}
                {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="contato-canal"
              >
                <span className="contato-canal-icone">
                  <Icone />
                </span>
                <span>
                  <span className="contato-canal-rotulo">{rotulo}</span>
                  <span className="contato-canal-valor">{valor}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
