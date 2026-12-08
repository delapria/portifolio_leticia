import { useState } from 'react';
import { useReveal } from '../hooks/useReveal.ts';
import TituloSecao from './TituloSecao.tsx';
import { IconeSeta } from './Icones.tsx';
import './Duvidas.css';

interface Pergunta {
  /** Pergunta */
  p: string;
  /** Resposta */
  r: string;
}

const perguntas: Pergunta[] = [
  {
    p: 'Dói?',
    r: 'Na maioria das vezes, não. O laser de baixa potência não corta nem queima. Algumas pessoas sentem um leve calor ou formigamento no local.',
  },
  {
    p: 'Quantas sessões vou precisar?',
    r: 'Depende do que está sendo tratado e de como o seu corpo responde. Na avaliação eu passo uma estimativa, e a gente revê ao longo do caminho.',
  },
  {
    p: 'Quanto tempo dura cada sessão?',
    r: 'A aplicação em si costuma levar poucos minutos. Com conversa e curativo, quando tem, a visita fica entre 30 e 60 minutos.',
  },
  {
    p: 'Quem não pode fazer?',
    r: 'Há situações em que o laser não é indicado, como sobre alguns tipos de tumor ou direto nos olhos. Por isso a avaliação vem antes de tudo.',
  },
  {
    p: 'Substitui o tratamento do meu médico?',
    r: 'Não. O laser é um apoio. Você continua com o acompanhamento e as medicações que o seu médico indicou.',
  },
  {
    p: 'Que regiões você atende?',
    r: 'Atendo em domicílio. Me chame no WhatsApp com o seu bairro e eu confirmo se chego até você.',
  },
];

export default function Duvidas() {
  const ref = useReveal();
  const [aberta, setAberta] = useState<number>(0);

  return (
    <section className="secao duvidas" id="duvidas" aria-labelledby="duvidas-titulo" ref={ref}>
      <div className="container duvidas-container">
        <TituloSecao id="duvidas-titulo" rotulo="Dúvidas comuns" titulo="O que costumam me perguntar" centro />

        <div className="acordeao">
          {perguntas.map((item, i) => {
            const estaAberta = aberta === i;
            const idBotao = `duvida-btn-${i}`;
            const idPainel = `duvida-painel-${i}`;
            return (
              // O wrapper recebe a classe "visivel" do useReveal. O className dele nunca muda,
              // então o React não apaga essa classe quando o item abre ou fecha.
              <div key={item.p} data-reveal="subir" style={{ '--i': i }}>
                <div className={`acordeao-item ${estaAberta ? 'aberto' : ''}`}>
                  <h3 className="acordeao-titulo">
                    <button
                      type="button"
                      id={idBotao}
                      aria-expanded={estaAberta}
                      aria-controls={idPainel}
                      onClick={() => setAberta(estaAberta ? -1 : i)}
                    >
                      <span>{item.p}</span>
                      <IconeSeta className="acordeao-seta" />
                    </button>
                  </h3>
                  <div
                    id={idPainel}
                    role="region"
                    aria-labelledby={idBotao}
                    className="acordeao-painel"
                    inert={estaAberta ? undefined : ''}
                  >
                    <div className="acordeao-conteudo">
                      <p>{item.r}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
