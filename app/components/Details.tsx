const items = [
  { label: "Date", value: "Thursday, May 22, 2026" },
  { label: "Time", value: "1:00pm – 2:00pm ET" },
  { label: "Format", value: "Virtual · Google Meet" },
  { label: "Seats", value: "Invitation-only · ~10 leaders" },
  { label: "Style", value: "Peer discussion · Chatham House rules" },
  { label: "For", value: "Cloud, platform & DevOps leaders" },
];

export function Details() {
  return (
    <section className="border-b border-zinc-200">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
            Details
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            What to expect
          </h2>
        </div>
        <dl className="mt-12 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.label}
              className="border-t border-zinc-200 pt-4"
            >
              <dt className="text-xs font-medium uppercase tracking-[0.15em] text-zinc-500">
                {item.label}
              </dt>
              <dd className="mt-2 text-base text-zinc-900">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
