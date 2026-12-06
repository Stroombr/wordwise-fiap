import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import OpenAI from 'openai'

const app = express()
const port = process.env.PORT || 3000

// Usa o Groq (gratuito) se tiver GROQ_API_KEY; senão tenta a OpenAI; sem nenhuma das duas, devolve a lista de reserva.
// O Groq tem a mesma interface da OpenAI, então só muda o endereço e o modelo.
// Os modelos do Groq mudam com o tempo, então a gente tenta alguns em ordem e guarda o que funcionar
let client = null
let modelos = []
if (process.env.GROQ_API_KEY) {
  client = new OpenAI({ apiKey: process.env.GROQ_API_KEY, baseURL: 'https://api.groq.com/openai/v1' })
  modelos = [process.env.GROQ_MODEL, 'openai/gpt-oss-20b', 'llama-3.1-8b-instant', 'openai/gpt-oss-120b', 'llama-3.3-70b-versatile'].filter(Boolean)
} else if (process.env.OPENAI_API_KEY) {
  client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  modelos = [process.env.OPENAI_MODEL || 'gpt-4o-mini']
}

const PEDIDO = [
  {
    role: 'system',
    content:
      'Você ajuda brasileiros a aprender inglês. Responda SOMENTE com JSON: {"words":[{"word","description","useCase"}]} com 5 palavras em inglês de nível intermediário, diferentes a cada chamada. "description" em português; "useCase" é uma frase de exemplo em inglês.',
  },
  { role: 'user', content: 'Gere 5 palavras novas.' },
]

async function pedirPalavras() {
  let ultimoErro
  for (const model of modelos) {
    try {
      const resposta = await client.chat.completions.create({
        model,
        temperature: 1,
        messages: PEDIDO,
        response_format: { type: 'json_object' },
      })
      // Esse modelo funcionou: passa para a frente da fila nas próximas chamadas
      modelos = [model, ...modelos.filter((m) => m !== model)]
      return JSON.parse(resposta.choices[0].message.content).words
    } catch (erro) {
      ultimoErro = erro
      console.error(`Modelo ${model} falhou: ${erro.message}`)
      if (erro.status !== 404 && erro.status !== 400) break // só troca de modelo se o problema for o modelo
    }
  }
  throw ultimoErro
}

app.set('trust proxy', 1)
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }))
app.use(rateLimit({ windowMs: 60_000, limit: 20, standardHeaders: true, legacyHeaders: false }))

// Palavras de reserva, usadas se a OpenAI estiver indisponível.
const FALLBACK = [
  { word: 'curious', description: 'Curioso; interessado em aprender ou saber algo.', useCase: 'She is curious about how airplanes work.' },
  { word: 'borrow', description: 'Pegar algo emprestado de alguém, com a intenção de devolver.', useCase: 'Can I borrow your pencil?' },
  { word: 'although', description: 'Embora; usado para apresentar uma ideia que contrasta com outra.', useCase: 'Although it was raining, we went for a walk.' },
  { word: 'improve', description: 'Melhorar ou tornar algo melhor.', useCase: 'He practices every day to improve his English.' },
  { word: 'quiet', description: 'Silencioso ou tranquilo; com pouco ou nenhum barulho.', useCase: 'The library is usually quiet in the morning.' },
]

app.get('/', (_req, res) => res.json({ status: 'ok', endpoints: ['/ask'] }))

app.get('/ask', async (_req, res) => {
  if (!client) return res.json(FALLBACK)
  try {
    const words = await pedirPalavras()
    if (!Array.isArray(words)) throw new Error('Resposta inválida do provedor')
    res.json(words.map(({ word, description, useCase }) => ({ word, description, useCase })))
  } catch (err) {
    console.error(err.message)
    res.json(FALLBACK)
  }
})

// Na Vercel o app é exportado; localmente a gente sobe o servidor
if (!process.env.VERCEL) {
  app.listen(port, () => console.log(`words-api na porta ${port}`))
}

export default app
