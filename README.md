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
- **Foto:** `public/leticia.jpg`. Para trocar, substitua o arquivo ou mude o campo `foto` em `perfil.ts`. O enquadramento fica em `object-position` no `Topo.css`.

## Campos marcados com [SUBSTITUIR]

Todos estão em `src/data/perfil.ts`:

| Campo | Valor de exemplo |
|---|---|
| `registro` | COREN-PR 000.000 [SUBSTITUIR] |
 
Também vale conferir:
 
- Se o número `(44) 9 9909-5414` tem mesmo WhatsApp.
- A lista de indicações em `src/components/Indicacoes.tsx` (escrita para laserterapia na enfermagem).
