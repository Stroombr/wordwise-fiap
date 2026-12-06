# WordWise · Vocabulário em inglês

Aplicação web que consome um BFF (Node.js + OpenAI) e exibe palavras em inglês com explicação em português e um exemplo de uso, para ajudar a ampliar o vocabulário. Trabalho da disciplina **Front-end Engineering (FIAP)**.

- **Site (deploy):** `<URL do site na Vercel/Netlify>`
- **API própria (deploy):** `<URL da API no Render>` · repositório: `<URL do repositório da API>`
- **API da aula:** https://one1aojr-bff.onrender.com/ask

## Integrantes

Turma **11AOJR**

- Júlia Benatti Godinho – RA 370586
- Mariele De Bona – RA 370604
- Diego Sanchez D’amaro – RA 373933
- Ramon Gomes da Silva – RA 370989
- Vanderson Antonietti – RA 373344

## Funcionalidades

- Lista de cards com palavra, significado e exemplo.
- Botão **Ouvir** com a pronúncia (Web Speech API do navegador).
- Busca instantânea por palavra, significado ou exemplo.
- Botão **Novas palavras** para pedir um novo lote à API.
- Estados de carregamento (skeleton), erro com "Tentar novamente" e resultado vazio.
- Layout responsivo e acessível (rótulos ARIA, foco visível, contraste).

## Stack

React 19 · Vite · Tailwind CSS 4 · Fetch API. A API própria usa Node.js, Express, OpenAI, CORS e express-rate-limit.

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

**API (Render)**: *Root Directory* = `api`; crie um *Web Service* a partir do repositório da API, Build `npm install`, Start `npm start`, e as variáveis `OPENAI_API_KEY`, `OPENAI_MODEL` e `CORS_ORIGIN`. Sem chave da OpenAI a API devolve palavras de reserva.

## Web Vitals (Lighthouse)

Relatório completo: [web/docs/lighthouse-report.html](web/docs/lighthouse-report.html). Medição feita no build de produção local (preset desktop); refaça na URL publicada e substitua o print abaixo.

| Métrica | Resultado | O que significa |
|---|---|---|
| **Performance** | 82 | Nota geral de velocidade de carregamento e resposta. |
| **FCP** – First Contentful Paint | 0,5 s | Tempo até o primeiro texto ou imagem aparecer. |
| **LCP** – Largest Contentful Paint | 3,2 s | Tempo até o maior elemento visível carregar (aqui, a palavra grande, que depende da resposta da API). Bom: ≤ 2,5 s. |
| **TBT** – Total Blocking Time | 0 ms | Quanto tempo o JavaScript travou a página; indica a responsividade (substitui o FID em laboratório). |
| **CLS** – Cumulative Layout Shift | 0 | Quanto o layout "pula" durante o carregamento. Bom: ≤ 0,1. |
| **Speed Index** | 0,9 s | Rapidez com que o conteúdo é preenchido visualmente. |
| **Acessibilidade** | 100 | Contraste, rótulos, navegação por teclado, etc. |
| **Boas práticas** | 100 | HTTPS, erros no console, APIs seguras. |
| **SEO** | 100 | Meta tags, título, rastreabilidade. |

![Tela do app](web/docs/preview.jpg)

<!-- Adicione aqui o print do Lighthouse da URL publicada: ![Lighthouse](web/docs/lighthouse.png) -->

## Estrutura do repositório

```n web/   front React (Vite + Tailwind)
 api/   API própria (Express + OpenAI), ver api/README.md
```n

