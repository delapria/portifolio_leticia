import { useReveal } from '../hooks/useReveal.ts';
import TituloSecao from './TituloSecao.tsx';
import CanetaLaser from './CanetaLaser.tsx';
import './OQueE.css';

export default function OQueE() {
  const ref = useReveal();

  return (
    <section className="secao oquee" id="o-que-e" aria-labelledby="oquee-titulo" ref={ref}>
      <div className="container oquee-grade">
        <div>
          <TituloSecao id="oquee-titulo" rotulo="Laserterapia" titulo="O que é, em poucas palavras" />
          <div className="oquee-texto">
            <p data-reveal="subir" style={{ '--i': 1 }}>
              É um laser de baixa potência. Ele não corta e não queima. A luz entra na pele e estimula as células a
              trabalharem melhor.
            </p>
            <p data-reveal="subir" style={{ '--i': 2 }}>
              Na prática, isso pode ajudar a cicatrizar, a diminuir a dor e a reduzir o inchaço. O nome técnico é
              fotobiomodulação.
            </p>
          </div>
        </div>

        <div className="oquee-visual" data-reveal="luz">
          <CanetaLaser />
        </div>
      </div>
    </section>
  );
}
