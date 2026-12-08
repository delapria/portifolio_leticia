import { useReveal } from '../hooks/useReveal.ts';
import TituloSecao from './TituloSecao.tsx';
import './Atendimento.css';

const etapas: string[] = ['Avaliação', 'Plano de cuidado', 'Sessões', 'Acompanhamento'];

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
          {etapas.map((titulo, i) => (
            <li key={titulo} className="etapa" data-reveal="esquerda" style={{ '--i': i }}>
              <span className="etapa-numero" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="etapa-corpo">{titulo}</h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
