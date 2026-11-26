export function StatsPanel({ posts, onResetDemo, onOpenArchitecture }) {
  const totalLikes = posts.reduce((acc, p) => acc + p.likes, 0);
  const totalComments = posts.reduce((acc, p) => acc + p.comments.length, 0);
  const totalSaved = posts.filter((p) => p.savedByCurrentUser).length;

  return (
    <aside className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-sm font-bold text-slate-900">Feed Overview</h2>
        <dl className="space-y-2.5 text-sm">
          <div className="flex justify-between border-b border-slate-100 pb-2">
            <dt className="text-slate-500">Active Posts</dt>
            <dd className="font-semibold text-slate-900">{posts.length}</dd>
          </div>
          <div className="flex justify-between border-b border-slate-100 pb-2">
            <dt className="text-slate-500">Total Upvotes</dt>
            <dd className="font-semibold text-slate-900">{totalLikes}</dd>
          </div>
          <div className="flex justify-between border-b border-slate-100 pb-2">
            <dt className="text-slate-500">Total Replies</dt>
            <dd className="font-semibold text-slate-900">{totalComments}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Bookmarked</dt>
            <dd className="font-semibold text-slate-900">{totalSaved}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={onOpenArchitecture}
          className="mt-4 w-full rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
        >
          View Architecture &amp; Metrics
        </button>

        <button
          type="button"
          onClick={onResetDemo}
          className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Reset Seed Data
        </button>
      </div>
    </aside>
  );
}