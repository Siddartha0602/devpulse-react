export function Navbar({
  search,
  onSearchChange,
  onOpenComposer,
  onOpenArchitecture,
  currentUser
}) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="h-3 w-3 rounded-full bg-blue-600" />
          <span className="text-lg font-bold tracking-tight text-slate-900">DevPulse</span>
          <span className="hidden rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 sm:inline">
            {currentUser}
          </span>
        </div>

        <div className="min-w-[210px] flex-1 sm:max-w-sm">
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search posts, tags, authors..."
            aria-label="Search discussions"
            className="w-full rounded-full border border-slate-300 bg-slate-50 px-4 py-1.5 text-sm text-slate-900"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenArchitecture}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Project Specs
          </button>

          <button
            type="button"
            onClick={onOpenComposer}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            + New Post
          </button>
        </div>
      </div>
    </header>
  );
}