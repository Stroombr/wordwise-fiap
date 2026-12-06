import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import OpenAI from 'openai'

const app = express()
const port = process.env.PORT || 3000

// Usa o Groq (gratuito) se tiver GROQ_API_KEY; senão tenta a OpenAI; sem nenhuma das duas, devolve a lista de reserva.
// O Groq tem a mesma interface da OpenAI, então só muda o endereço e o modelo.
let client = null
let model = ''
if (process.env.GROQ_API_KEY) {
  client = new OpenAI({ apiKey: process.env.GROQ_API_KEY, baseURL: 'https://api.groq.com/openai/v1' })
  model = process.env.GROQ_MODEL || 'llama-3.3-70b-versatile'
} else if (process.env.OPENAI_API_KEY) {
  client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  model = process.env.OPENAI_MODEL || 'gpt-4o-mini'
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
    const completion = await client.chat.completions.create({
      model,
      temperature: 1,
      messages: [
        {
          role: 'system',
          content:
            'Você ajuda brasileiros a aprender inglês. Responda SOMENTE com JSON: {"words":[{"word","description","useCase"}]} com 5 palavras em inglês de nível intermediário, diferentes a cada chamada. "description" em português; "useCase" é uma frase de exemplo em inglês.',
        },
        { role: 'user', content: 'Gere 5 palavras novas.' },
      ],
      response_format: { type: 'json_object' },
    })
    const { words } = JSON.parse(completion.choices[0].message.content)
    if (!Array.isArray(words)) throw new Error('Resposta inválida da OpenAI')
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
