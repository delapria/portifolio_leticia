import Topo from './components/Topo.tsx';
import OQueE from './components/OQueE.tsx';
import Indicacoes from './components/Indicacoes.tsx';
import Beneficios from './components/Beneficios.tsx';
import Atendimento from './components/Atendimento.tsx';
import Duvidas from './components/Duvidas.tsx';
import Contato from './components/Contato.tsx';
import Rodape from './components/Rodape.tsx';
import BotaoWhatsFixo from './components/BotaoWhatsFixo.tsx';

export default function App() {
  return (
    <>
      <a className="pular-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Topo />
      <main id="conteudo">
        <OQueE />
        <Indicacoes />
        <Beneficios />
        <Atendimento />
        <Duvidas />
        <Contato />
      </main>
      <Rodape />
      <BotaoWhatsFixo />
    </>
  );
}
