# words-api

API de palavras em inglês (Express + OpenAI) consumida pelo front WordWise.

## Endpoints
- `GET /` – status
- `GET /ask` – retorna `[{ word, description, useCase }]` (5 palavras)

## Executar
```bash
npm install
cp .env.example .env   # preencha GROQ_API_KEY (gratuita) ou OPENAI_API_KEY
npm run dev            # http://localhost:3000
```
Usa o Groq (`GROQ_API_KEY`) ou a OpenAI (`OPENAI_API_KEY`). Sem nenhuma chave, ou se o provedor falhar, `/ask` devolve uma lista de reserva.

## Deploy na Vercel
Projeto com Root Directory `api`. O `server.js` exporta o app Express. Variáveis: `GROQ_API_KEY` (ou `OPENAI_API_KEY`), `CORS_ORIGIN`.

- URL pública: https://wordwise-api-chi.vercel.app/ask
