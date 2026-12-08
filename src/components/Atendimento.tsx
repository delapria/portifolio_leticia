import { useReveal } from '../hooks/useReveal.ts';
import TituloSecao from './TituloSecao.tsx';
import './Atendimento.css';

interface Etapa {
  titulo: string;
  texto: string;
  esperar: string;
}

const etapas: Etapa[] = [
  {
    titulo: 'Avaliação',
    texto:
      'Vou até você. Conversamos sobre a sua história, olho a região e vejo se o laser faz sentido para o seu caso.',
    esperar: 'Separe exames e receitas que tiver. A visita dura cerca de uma hora.',
  },
  {
    titulo: 'Plano de cuidado',
    texto: 'Com a avaliação feita, monto um plano: quantas sessões, com que frequência e quais cuidados em casa.',
    esperar: 'Você sai sabendo o valor e o que vem pela frente.',
  },
  {
    titulo: 'Sessões',
    texto: 'Aplico o laser e usamos óculos de proteção durante a sessão. Se houver ferida, faço o curativo na mesma visita.',
    esperar: 'A maioria das pessoas não sente dor. No máximo, um leve calor.',
  },
  {
    titulo: 'Acompanhamento',
    texto: 'A cada visita, registro como a região está. Se precisar, ajusto o plano.',
    esperar: 'Se algo fugir do esperado, oriento você a procurar o seu médico.',
  },
];

export default function Atendimento() {
  const ref = useReveal();

  return (
    <section className="secao atendimento" id="como-funciona" aria-labelledby="atendimento-titulo" ref={ref}>
      <div className="container">
        <TituloSecao
          id="atendimento-titulo"
          rotulo="Passo a passo"
          titulo="Como é o atendimento"
          intro="Tudo acontece na sua casa. Assim funciona, do primeiro contato até a alta."
        />

        <ol className="etapas">
          {etapas.map((etapa, i) => (
            <li key={etapa.titulo} className="etapa" data-reveal="esquerda" style={{ '--i': i }}>
              <span className="etapa-numero" aria-hidden="true">
                {i + 1}
              </span>
              <div className="etapa-corpo">
                <h3>{etapa.titulo}</h3>
                <p>{etapa.texto}</p>
                <p className="etapa-esperar">
                  <strong>O que esperar:</strong> {etapa.esperar}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
