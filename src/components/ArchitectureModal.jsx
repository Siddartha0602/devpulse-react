import { PROJECT_SPECS } from "../data/seedPosts";

export function ArchitectureModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{PROJECT_SPECS.projectName}</h2>
            <p className="text-xs text-slate-500">Architecture, benchmarks &amp; stack summary</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-sm text-slate-500 hover:bg-slate-100"
          >
            ✕
          </button>
        </div>

        <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {PROJECT_SPECS.highlights.map((item) => (
            <div key={item.label} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-lg font-bold text-blue-700">{item.metric}</div>
              <div className="mt-0.5 text-xs text-slate-600">{item.label}</div>
            </div>
          ))}
        </div>

        <div className="mb-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Target Stack
          </p>
          <div className="flex flex-wrap gap-1.5">
            {PROJECT_SPECS.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Key Design Decisions
          </p>
          <ul className="space-y-2 text-sm text-slate-700">
            {PROJECT_SPECS.architectureNotes.map((note) => (
              <li key={note} className="rounded-lg bg-slate-50 px-3 py-2">
                {note}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}