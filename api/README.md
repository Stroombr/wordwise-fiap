# words-api

API de palavras em inglês (Express + OpenAI) consumida pelo front WordWise.

## Endpoints
- `GET /` – status
- `GET /ask` – retorna `[{ word, description, useCase }]` (5 palavras)

## Executar
```bash
npm install
cp .env.example .env   # preencha OPENAI_API_KEY
npm run dev            # http://localhost:3000
```
Sem `OPENAI_API_KEY`, ou se a OpenAI falhar, `/ask` devolve uma lista de reserva.

## Deploy na Vercel
Projeto com Root Directory `api`. O `server.js` exporta o app Express. Variáveis: `OPENAI_API_KEY`, `OPENAI_MODEL` (opcional), `CORS_ORIGIN`.

- URL pública: https://wordwise-api-chi.vercel.app/ask
