import { useState } from "react";

export function PostCard({
  post,
  onToggleLike,
  onToggleSave,
  onAddComment,
  onDeletePost,
  onSelectTag
}) {
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [commentAuthor, setCommentAuthor] = useState("");
  const [commentBody, setCommentBody] = useState("");
  const [commentError, setCommentError] = useState("");

  function handleReplySubmit(e) {
    e.preventDefault();
    if (commentAuthor.trim().length < 2) {
      setCommentError("Name is required (min 2 chars).");
      return;
    }
    if (commentBody.trim().length < 2) {
      setCommentError("Reply cannot be empty.");
      return;
    }
    setCommentError("");
    onAddComment(post.id, commentAuthor, commentBody);
    setCommentBody("");
    setCommentsOpen(true);
  }

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <div>
          <span className="font-semibold text-slate-800">{post.author}</span>{" "}
          <span>{post.handle}</span> · <span>{post.createdAt}</span>
          {post.pinned && (
            <span className="ml-2 rounded bg-slate-100 px-1.5 py-0.5 font-semibold text-slate-700">
              Pinned
            </span>
          )}
        </div>
        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-semibold text-blue-700">
          {post.category}
        </span>
      </div>

      <h2 className="mb-2 text-lg font-bold leading-snug text-slate-900">{post.title}</h2>
      <p className="mb-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">
        {post.content}
      </p>

      {Array.isArray(post.tags) && post.tags.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onSelectTag(tag)}
              className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 hover:bg-slate-200"
            >
              #{tag}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleLike(post.id)}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              post.likedByCurrentUser
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            ▲ Upvote ({post.likes})
          </button>

          <button
            type="button"
            onClick={() => setCommentsOpen((prev) => !prev)}
            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-200"
          >
            💬 Comments ({post.comments.length})
          </button>

          <button
            type="button"
            onClick={() => onToggleSave(post.id)}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              post.savedByCurrentUser
                ? "bg-amber-100 text-amber-800"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {post.savedByCurrentUser ? "★ Saved" : "☆ Save"}
          </button>
        </div>

        <button
          type="button"
          onClick={() => onDeletePost(post.id)}
          className="text-xs font-medium text-slate-400 transition hover:text-red-600"
        >
          Remove
        </button>
      </div>

      {commentsOpen && (
        <div className="mt-4 space-y-2.5 border-t border-dashed border-slate-200 pt-3.5">
          {post.comments.length === 0 ? (
            <p className="text-xs text-slate-400">No comments yet. Start the thread below.</p>
          ) : (
            post.comments.map((comment) => (
              <div key={comment.id} className="rounded-lg bg-slate-50 px-3 py-2 text-sm">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-semibold text-slate-800">{comment.author}</span>
                  <span>{comment.createdAt}</span>
                </div>
                <p className="mt-1 text-slate-700">{comment.body}</p>
              </div>
            ))
          )}

          {commentError && <p className="text-xs font-medium text-red-600">{commentError}</p>}

          <form onSubmit={handleReplySubmit} className="flex flex-col gap-2 pt-1 sm:flex-row">
            <input
              type="text"
              placeholder="Your name"
              value={commentAuthor}
              onChange={(e) => setCommentAuthor(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm sm:w-40"
            />
            <input
              type="text"
              placeholder="Add a thoughtful reply..."
              value={commentBody}
              onChange={(e) => setCommentBody(e.target.value)}
              className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
            />
            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-4 py-1.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Reply
            </button>
          </form>
        </div>
      )}
    </article>
  );
}