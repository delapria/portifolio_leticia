# Letícia Delapria · Laserterapia

Landing page em React + Vite + TypeScript para apresentar a laserterapia com atendimento domiciliar e levar ao agendamento pelo WhatsApp.

## Rodar

```bash
npm install     # instala as dependências
npm run dev     # servidor local em http://localhost:5173
npm run build   # checa os tipos e gera a versão final em dist/
npm run typecheck  # só checa os tipos
```

## Onde mudar as coisas

- **Dados da profissional e links:** `src/data/perfil.ts`
- **Cores e fontes:** `src/styles/variables.css`
- **Textos de cada seção:** `src/components/<Seção>.tsx`
- **Foto:** coloque o arquivo em `public/` (ex.: `public/leticia.jpg`) e preencha `foto: '/leticia.jpg'` em `perfil.ts`.

## Campos marcados com [SUBSTITUIR]

Todos estão em `src/data/perfil.ts`:

| Campo | Valor de exemplo |
|---|---|
| `registro` | COREN-PR 000.000 [SUBSTITUIR] |
| `email` | contato@exemplo.com [SUBSTITUIR] |
| `areaAtendimento` (também usado no link do Google Maps) | Maringá e região – PR [SUBSTITUIR] |

Também vale conferir:

- `foto`: está vazio, então a página mostra um espaço reservado.
- Se o número `(44) 9 9909-5414` tem mesmo WhatsApp.
- A lista de indicações em `src/components/Indicacoes.tsx` (escrita para laserterapia na enfermagem).
