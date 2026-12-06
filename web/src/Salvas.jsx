import { ouvir } from './voz.js'

export default function Salvas({ salvas, aoRemover }) {
  if (salvas.length === 0) {
    return (
      <p className="max-w-prose text-lg text-white/70">
        Você ainda não salvou nenhuma palavra. Na aba Estudar, toque em “Salvar para revisar” nas que quiser guardar.
      </p>
    )
  }

  return (
    <ul className="grid gap-x-10 md:grid-cols-2">
      {salvas.map((p) => (
        <li key={p.word} className="border-b border-white/15 py-5">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-3xl font-extrabold tracking-tight">{p.word}</h3>
            <div className="flex gap-4 text-sm">
              <button onClick={() => ouvir(p.word)} className="underline decoration-rosa decoration-2 underline-offset-4 hover:text-rosa">
                Ouvir
              </button>
              <button onClick={() => aoRemover(p)} className="underline decoration-white/40 underline-offset-4 hover:text-white/70">
                Remover
              </button>
            </div>
          </div>
          <p className="mt-2">{p.description}</p>
          <p className="mt-1 italic text-white/70">{p.useCase}</p>
        </li>
      ))}
    </ul>
  )
}
