import { useReveal } from '../hooks/useReveal.ts';
import TituloSecao from './TituloSecao.tsx';
import { IconeCasa, IconeRelogio, IconeMao, IconeCurativo, type IconeProps } from './Icones.tsx';
import type { ComponentType } from 'react';
import './Beneficios.css';

interface Beneficio {
  Icone: ComponentType<IconeProps>;
  titulo: string;
  texto: string;
}

const beneficios: Beneficio[] = [
  {
    Icone: IconeCasa,
    titulo: 'Na sua casa',
    texto: 'Sem trânsito, sem sala de espera. Bom para quem tem dificuldade de se locomover.',
  },
  {
    Icone: IconeRelogio,
    titulo: 'Sessão rápida',
    texto: 'A aplicação do laser costuma levar poucos minutos por região.',
  },
  {
    Icone: IconeMao,
    titulo: 'Sem agulha e sem corte',
    texto: 'É não invasivo. A maioria das pessoas sente no máximo um leve calor.',
  },
  {
    Icone: IconeCurativo,
    titulo: 'Junto com o curativo',
    texto: 'Quando há ferida, o laser e o curativo podem ser feitos na mesma visita.',
  },
];

export default function Beneficios() {
  const ref = useReveal();

  return (
    <section className="secao beneficios" id="beneficios" aria-labelledby="beneficios-titulo" ref={ref}>
      <div className="beneficios-luz" aria-hidden="true" />
      <div className="container">
        <TituloSecao
          id="beneficios-titulo"
          rotulo="Para você"
          titulo="O que muda no seu dia a dia"
          centro
        />

        <ul className="beneficios-lista">
          {beneficios.map(({ Icone, titulo, texto }, i) => (
            <li key={titulo} className="beneficio" data-reveal="escala" style={{ '--i': i }}>
              <span className="beneficio-icone">
                <Icone />
              </span>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
