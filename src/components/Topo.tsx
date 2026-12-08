import { perfil, links } from '../data/perfil.ts';
import { useReveal } from '../hooks/useReveal.ts';
import { IconeWhatsApp, IconeCasa } from './Icones.tsx';
import Logo from './Logo.tsx';
import './Topo.css';

export default function Topo() {
  const ref = useReveal({ threshold: 0.05 });

  return (
    <header className="topo" ref={ref}>
      <div className="topo-luz" aria-hidden="true">
        <span className="topo-feixe topo-feixe--1" />
        <span className="topo-feixe topo-feixe--2" />
        <span className="topo-feixe topo-feixe--3" />
      </div>

      <div className="container topo-grade">
        <div className="topo-texto">
          <div data-reveal="luz">
            <Logo tamanho={56} />
          </div>

          <p className="topo-modalidade" data-reveal="subir" style={{ '--i': 1 }}>
            <IconeCasa /> {perfil.modalidade}
          </p>

          <h1 data-reveal="subir" style={{ '--i': 2 }}>
            {perfil.nome}
            <span className="topo-profissao">{perfil.profissao}</span>
          </h1>

          <p className="topo-frase" data-reveal="subir" style={{ '--i': 3 }}>
            Luz que ajuda o corpo a se recuperar. Sessões rápidas, sem agulha, no conforto da sua casa.
          </p>

          <div className="topo-acoes" data-reveal="subir" style={{ '--i': 4 }}>
            <a className="btn btn-principal" href={links.whatsapp} target="_blank" rel="noopener noreferrer">
              <IconeWhatsApp />
              Agendar pelo WhatsApp
            </a>
            <a className="btn btn-contorno" href="#o-que-e">
              Entender o tratamento
            </a>
          </div>
        </div>

        <figure className="topo-foto" data-reveal="escala" style={{ '--i': 2 }}>
          <div className="topo-foto-halo" aria-hidden="true" />
          {perfil.foto ? (
            <img src={perfil.foto} alt={perfil.fotoAlt} width="1086" height="1448" />
          ) : (
            <div className="topo-foto-vazia" role="img" aria-label="Espaço reservado para a foto da profissional">
              <Logo tamanho={96} />
              <span>Foto da Letícia aqui</span>
            </div>
          )}
        </figure>
      </div>
    </header>
  );
}
