export function Hero() {
  return (
    <section className="border-b border-zinc-200">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
          Virtual roundtable · May 22, 2026 · 1:00pm ET
        </p>
        <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl md:text-6xl">
          Where AI Actually Works in Cloud Infrastructure
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600">
          A small-group conversation with cloud, platform, and DevOps leaders on
          what&rsquo;s working today &mdash; and what&rsquo;s stopping teams
          from taking it further.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#rsvp"
            className="inline-flex h-12 items-center justify-center rounded-md bg-zinc-900 px-6 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
          >
            Request your seat
          </a>
          <a
            href="#agenda"
            className="inline-flex h-12 items-center justify-center rounded-md border border-zinc-300 bg-white px-6 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-900"
          >
            See the agenda
          </a>
        </div>
      </div>
    </section>
  );
}
