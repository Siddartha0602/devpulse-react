import { CATEGORIES } from "../data/seedPosts";

export function SidebarNav({ activeCategory, onSelectCategory, counts }) {
  return (
    <aside className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <p className="mb-2 px-2.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
        Channels
      </p>
      <nav aria-label="Post categories" className="flex flex-wrap gap-1.5 lg:flex-col">
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              className={`flex items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition ${
                isActive
                  ? "bg-blue-50 font-semibold text-blue-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <span>{category}</span>
              <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                {counts[category] ?? 0}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}