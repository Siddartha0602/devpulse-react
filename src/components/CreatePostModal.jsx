import { useState } from "react";
import { postService } from "../services/postService";

export function CreatePostModal({ isOpen, onClose, onCreatePost, defaultAuthor }) {
  const [author, setAuthor] = useState(defaultAuthor);
  const [category, setCategory] = useState("Engineering");
  const [tagsInput, setTagsInput] = useState("React, UI");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    const result = postService.validateNewPost({ author, category, title, content });
    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      await onCreatePost({
        ...result.sanitized,
        tags: tagsInput
      });
      setTitle("");
      setContent("");
      onClose();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Publish a New Post</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-sm text-slate-500 hover:bg-slate-100"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="author-input" className="mb-1 block text-xs font-semibold text-slate-700">
              Author Name
            </label>
            <input
              id="author-input"
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            {errors.author && <p className="mt-1 text-xs text-red-600">{errors.author}</p>}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="category-select" className="mb-1 block text-xs font-semibold text-slate-700">
                Category
              </label>
              <select
                id="category-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="Engineering">Engineering</option>
                <option value="System Design">System Design</option>
                <option value="Career">Career</option>
              </select>
              {errors.category && <p className="mt-1 text-xs text-red-600">{errors.category}</p>}
            </div>

            <div>
              <label htmlFor="tags-input" className="mb-1 block text-xs font-semibold text-slate-700">
                Tags (comma-separated)
              </label>
              <input
                id="tags-input"
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="React, Performance"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="title-input" className="mb-1 block text-xs font-semibold text-slate-700">
              Headline
            </label>
            <input
              id="title-input"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., How we structure React state for multi-filter feeds"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            {errors.title && <p className="mt-1 text-xs text-red-600">{errors.title}</p>}
          </div>

          <div>
            <label htmlFor="content-input" className="mb-1 block text-xs font-semibold text-slate-700">
              Details
            </label>
            <textarea
              id="content-input"
              rows="4"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share key architecture decisions, lessons learned, or questions..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            {errors.content && <p className="mt-1 text-xs text-red-600">{errors.content}</p>}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              {submitting ? "Publishing..." : "Publish Post"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}