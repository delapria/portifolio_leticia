import './TituloSecao.css';

interface TituloSecaoProps {
  id: string;
  rotulo: string;
  titulo: string;
  intro?: string;
  centro?: boolean;
}

// Cabeçalho de seção: rótulo pequeno, título e um feixe de luz que acende na rolagem.
export default function TituloSecao({ id, rotulo, titulo, intro, centro = false }: TituloSecaoProps) {
  return (
    <header className={`titulo-secao ${centro ? 'titulo-secao--centro' : ''}`}>
      <p className="eyebrow" data-reveal="subir">
        {rotulo}
      </p>
      <h2 id={id} data-reveal="subir" style={{ '--i': 1 }}>
        {titulo}
      </h2>
      <span className="titulo-feixe" data-reveal="feixe" style={{ '--i': 2 }} aria-hidden="true" />
      {intro && (
        <p className="intro" data-reveal="subir" style={{ '--i': 3 }}>
          {intro}
        </p>
      )}
    </header>
  );
}
