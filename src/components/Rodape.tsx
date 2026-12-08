import { perfil } from '../data/perfil.ts';
import Logo from './Logo.tsx';
import './Rodape.css';

export default function Rodape() {
  const ano = new Date().getFullYear();

  return (
    <footer className="rodape">
      <div className="container rodape-conteudo">
        <Logo tamanho={40} />
        <div>
          <p className="rodape-nome">{perfil.nome}</p>
          <p>
            {perfil.profissao} · {perfil.registro}
          </p>
          <p className="rodape-aviso">
            As informações deste site não substituem consulta. Cada caso é avaliado individualmente.
          </p>
          <p className="rodape-copy">© {ano} {perfil.nome}</p>
        </div>
      </div>
    </footer>
  );
}
