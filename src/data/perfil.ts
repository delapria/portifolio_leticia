// Todos os dados da profissional ficam aqui.
// Itens com [SUBSTITUIR] são exemplos: troque pelos dados reais antes de publicar.

export interface Perfil {
  nome: string;
  iniciais: string;
  profissao: string;
  modalidade: string;
  registro: string;
  telefoneExibicao: string;
  /** DDD + número, só dígitos */
  telefoneDigitos: string;
  email: string;
  /** Usuário do Instagram, sem @ */
  instagram: string;
  areaAtendimento: string;
  /** Caminho da foto em /public, ex.: '/leticia.jpg'. Vazio mostra o espaço reservado. */
  foto: string;
  fotoAlt: string;
}

export interface Links {
  whatsapp: string;
  telefone: string;
  email: string;
  instagram: string;
  maps: string;
}

const telefoneDigitos = '44999095414'; // lido no cartão
const mensagemWhatsApp =
  'Olá, Letícia! Vi seu site e gostaria de saber mais sobre a laserterapia e agendar uma avaliação.';

export const perfil: Perfil = {
  nome: 'Letícia Delapria',
  iniciais: 'LD',
  profissao: 'Enfermeira em Laserterapia',
  modalidade: 'Atendimento domiciliar',
  registro: 'COREN-PR 000.000 [SUBSTITUIR]',

  telefoneExibicao: '(44) 9 9909-5414',
  telefoneDigitos,
  email: 'leticia-duarte89@hotmail.com',
  instagram: 'leticiadelapria25',
  areaAtendimento: 'Maringá e região – PR',

  foto: '/leticia.jpg',
  fotoAlt: 'Enfermeira Letícia Delapria segurando a caneta de laserterapia',
};

const semMarca = (texto: string): string => texto.replace(/\s*\[SUBSTITUIR\]/, '');

export const links: Links = {
  whatsapp: `https://wa.me/55${telefoneDigitos}?text=${encodeURIComponent(mensagemWhatsApp)}`,
  telefone: `tel:+55${telefoneDigitos}`,
  email: `mailto:${semMarca(perfil.email)}?subject=${encodeURIComponent('Laserterapia - agendamento')}`,
  instagram: `https://www.instagram.com/${perfil.instagram}/`,
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(semMarca(perfil.areaAtendimento))}`,
};
