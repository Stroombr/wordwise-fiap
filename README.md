# WordWise · Vocabulário em inglês

Aplicação web que consome um BFF (Node.js + OpenAI) e exibe palavras em inglês com explicação em português e um exemplo de uso, para ajudar a ampliar o vocabulário. Trabalho da disciplina **Front-end Engineering (FIAP)**.

- **Site (deploy):** https://wordwise-fiap.vercel.app
- **API própria (deploy):** https://wordwise-api-chi.vercel.app/ask · código na pasta [`api/`](api) deste mesmo repositório
- **API da aula:** https://one1aojr-bff.onrender.com/ask

## Integrantes

Turma **11AOJR**

- Júlia Benatti Godinho – RA 370586
- Mariele De Bona – RA 370604
- Diego Sanchez D’amaro – RA 373933
- Ramon Gomes da Silva – RA 370989
- Vanderson Antonietti – RA 373344

## Funcionalidades

- **Estudar:** lista de palavras e um painel grande com significado, exemplo de uso (com a palavra destacada) e botão de pronúncia (Web Speech API).
- **Quiz:** completar a frase escolhendo a palavra certa entre as do lote atual, com placar.
- **Salvas:** guarde palavras para revisar. Salvas, placar e o último lote ficam no `localStorage`, então o site abre já com conteúdo.
- Busca instantânea, botão **Novas palavras**, estados de carregamento, erro e vazio.
- Layout responsivo, foco visível, contraste AA e `prefers-reduced-motion` respeitado. Cores inspiradas na identidade da FIAP.

## Stack

React 19 · Vite · Tailwind CSS 4 · Fetch API · fonte Bricolage Grotesque (self-hosted). A API própria usa Node.js, Express, OpenAI, CORS e express-rate-limit.

## Como executar

Requer Node.js 18+.

```bash
cd web
npm install
cp .env.example .env     # opcional: define VITE_API_URL
npm run dev              # http://localhost:5173
```

Por padrão o app usa `https://one1aojr-bff.onrender.com/ask`. Para usar outra API, defina em `.env`:

```
VITE_API_URL=https://sua-api.onrender.com/ask
```

Build de produção: `npm run build` (saída em `dist/`) e `npm run preview`.

## Como fazer o deploy

**Vercel ou Netlify** (monorepo: *Root Directory* = `web`)

1. Suba o repositório no GitHub.
2. Importe o projeto na plataforma (framework Vite é detectado).
3. Build command: `npm run build` · Output directory: `dist`.
4. Em *Environment Variables*, defina `VITE_API_URL` com a URL da sua API.
5. Deploy. Cada push na branch principal publica uma nova versão.

**API (Vercel)**: crie outro projeto com *Root Directory* = `api` (o `server.js` exporta o app Express) e as variáveis `GROQ_API_KEY` (ou `OPENAI_API_KEY`) e `CORS_ORIGIN`. Também roda no Render (Start `npm start`). Sem chave, a API devolve palavras de reserva.

## Web Vitals (Lighthouse)

Medido no PageSpeed Insights (Lighthouse, modo celular) em https://wordwise-fiap.vercel.app. Relatório HTML completo, gerado na versão desktop: [web/docs/lighthouse-report.html](web/docs/lighthouse-report.html).

| Métrica | Resultado | O que significa |
|---|---|---|
| **Performance** | 100 | Nota geral de velocidade de carregamento e resposta. |
| **FCP** – First Contentful Paint | 0,8 s | Tempo até o primeiro texto ou imagem aparecer. |
| **LCP** – Largest Contentful Paint | 0,8 s | Tempo até o maior elemento visível carregar. Bom: ≤ 2,5 s. |
| **TBT** – Total Blocking Time | 0 ms | Quanto tempo o JavaScript travou a página; indica a responsividade (substitui o FID em laboratório). |
| **CLS** – Cumulative Layout Shift | 0 | Quanto o layout "pula" durante o carregamento. Bom: ≤ 0,1. |
| **Speed Index** | 0,8 s | Rapidez com que o conteúdo é preenchido visualmente. |
| **Acessibilidade** | 100 | Contraste, rótulos, navegação por teclado, etc. |
| **Boas práticas** | 100 | HTTPS, erros no console, APIs seguras. |
| **SEO** | 100 | Meta tags, título, rastreabilidade. |

![WordWise no celular e no notebook](web/docs/mockup.png)


## Estrutura do repositório

```n web/   front React (Vite + Tailwind)
 api/   API própria (Express + Groq/OpenAI), ver api/README.md
```n

