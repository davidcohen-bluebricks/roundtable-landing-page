export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-zinc-900">Bluebricks</p>
          <p className="mt-1 max-w-md text-sm text-zinc-600">
            The infrastructure context layer for agents.
          </p>
        </div>
        <div className="flex items-center gap-6 text-sm text-zinc-600">
          <a
            href="https://www.bluebricks.co"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900"
          >
            bluebricks.co
          </a>
          <span className="text-zinc-400">
            &copy; {new Date().getFullYear()} Bluebricks
          </span>
        </div>
      </div>
    </footer>
  );
}
