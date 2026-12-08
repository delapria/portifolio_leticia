import { useReveal } from '../hooks/useReveal.ts';
import TituloSecao from './TituloSecao.tsx';
import './Indicacoes.css';

// Indicações comuns da laserterapia na enfermagem. Ajuste conforme o que a profissional atende.
interface Indicacao {
  titulo: string;
  texto: string;
}

const indicacoes: Indicacao[] = [
  {
    titulo: 'Feridas que demoram a fechar',
    texto: 'Aquele machucado que não melhora com o curativo de sempre. O laser pode ajudar a acelerar a cicatrização.',
  },
  {
    titulo: 'Pé diabético',
    texto: 'Lesões nos pés de quem tem diabetes pedem cuidado de perto. O laser entra como apoio ao tratamento.',
  },
  {
    titulo: 'Lesão por pressão',
    texto: 'Para quem passa muito tempo deitado ou sentado. O atendimento em casa evita deslocar o paciente.',
  },
  {
    titulo: 'Pós-operatório',
    texto: 'Pode ajudar na cicatrização dos pontos e a diminuir o inchaço e o desconforto depois da cirurgia.',
  },
  {
    titulo: 'Fissura no mamilo',
    texto: 'Doeu para amamentar e o bico rachou? O laser costuma aliviar a dor e ajudar a pele a se recuperar.',
  },
  {
    titulo: 'Mucosite oral',
    texto: 'Feridas na boca durante quimio ou radioterapia. O laser pode reduzir a dor e ajudar a comer melhor.',
  },
];

export default function Indicacoes() {
  const ref = useReveal();

  return (
    <section className="secao indicacoes" id="para-que-serve" aria-labelledby="indicacoes-titulo" ref={ref}>
      <div className="container">
        <TituloSecao
          id="indicacoes-titulo"
          rotulo="Para que serve"
          titulo="Situações em que o laser pode ajudar"
          intro="Algumas das situações mais comuns. Cada caso é avaliado antes de começar."
        />

        <ul className="indicacoes-lista">
          {indicacoes.map((item, i) => (
            <li key={item.titulo} className="indicacao-card" data-reveal="subir" style={{ '--i': i % 3 }}>
              <span className="indicacao-brilho" aria-hidden="true" />
              <h3>{item.titulo}</h3>
              <p>{item.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
