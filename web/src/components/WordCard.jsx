function speak(text) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'en-US'
  u.rate = 0.9
  window.speechSynthesis.speak(u)
}

export default function WordCard({ item }) {
  const { word, description, useCase } = item
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:border-indigo-500/60">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-2xl font-bold capitalize text-indigo-300">{word}</h2>
        <button
          onClick={() => speak(word)}
          aria-label={`Ouvir a pronúncia de ${word}`}
          className="rounded-full bg-slate-800 px-3 py-1.5 text-sm text-slate-200 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        >
          🔊 Ouvir
        </button>
      </div>
      <p className="mt-3 text-slate-200">{description}</p>
      <div className="mt-auto pt-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Exemplo</p>
        <blockquote className="mt-1 border-l-2 border-indigo-400 pl-3 italic text-slate-300">
          {useCase}
        </blockquote>
      </div>
    </article>
  )
}
