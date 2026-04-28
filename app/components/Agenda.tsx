const questions = [
  "Where is AI actually being used in cloud infrastructure today, and where do teams still not trust it to take action?",
  "Why does AI struggle with infrastructure context (state, dependencies, multi-cloud complexity), and how are teams addressing these limitations today?",
  "How can enterprises adopt AI in infrastructure while maintaining control across security, compliance, cost, and reliability?",
];

export function Agenda() {
  return (
    <section id="agenda" className="border-b border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
            Agenda
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            Three questions we&rsquo;ll work through together
          </h2>
          <p className="mt-4 text-base text-zinc-600">
            Peer-to-peer discussion under Chatham House rules. No slides. No
            pitch.
          </p>
        </div>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {questions.map((question, index) => (
            <li
              key={index}
              className="rounded-md border border-zinc-200 bg-white p-6"
            >
              <span className="text-sm font-semibold text-zinc-400">
                0{index + 1}
              </span>
              <p className="mt-3 text-base leading-relaxed text-zinc-900">
                {question}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
