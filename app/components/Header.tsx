export function Header() {
  return (
    <header className="w-full border-b border-zinc-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a
          href="https://www.bluebricks.co"
          target="_blank"
          rel="noopener noreferrer"
          className="text-base font-semibold tracking-tight text-zinc-900"
        >
          Bluebricks
        </a>
        <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">
          Roundtable
        </span>
      </div>
    </header>
  );
}
