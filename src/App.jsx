import { useEffect, useMemo, useState } from "react";
import { INITIAL_POSTS } from "./data/seedPosts";
import { postService } from "./services/postService";
import { Navbar } from "./components/Navbar";
import { SidebarNav } from "./components/SidebarNav";
import { PostCard } from "./components/PostCard";
import { CreatePostModal } from "./components/CreatePostModal";
import { ArchitectureModal } from "./components/ArchitectureModal";
import { StatsPanel } from "./components/StatsPanel";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("latest");
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [isArchitectureOpen, setIsArchitectureOpen] = useState(false);
  const [bannerMessage, setBannerMessage] = useState("");

  useEffect(() => {
    let active = true;
    postService.fetchPosts().then((data) => {
      if (active) {
        setPosts(data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!loading) {
      postService.saveAllPosts(posts);
    }
  }, [posts, loading]);

  function showToast(message) {
    setBannerMessage(message);
    setTimeout(() => setBannerMessage(""), 2400);
  }

  const counts = useMemo(
    () => ({
      All: posts.length,
      Engineering: posts.filter((p) => p.category === "Engineering").length,
      "System Design": posts.filter((p) => p.category === "System Design").length,
      Career: posts.filter((p) => p.category === "Career").length,
      Saved: posts.filter((p) => p.savedByCurrentUser).length
    }),
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const query = search.trim().toLowerCase();

    const matches = posts.filter((post) => {
      const categoryMatch =
        activeCategory === "All" ||
        (activeCategory === "Saved" ? post.savedByCurrentUser : post.category === activeCategory);

      const tagsText = Array.isArray(post.tags) ? post.tags.join(" ").toLowerCase() : "";
      const textMatch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query) ||
        post.author.toLowerCase().includes(query) ||
        tagsText.includes(query);

      return categoryMatch && textMatch;
    });

    if (sortBy === "upvotes") {
      return [...matches].sort((a, b) => b.likes - a.likes);
    }
    if (sortBy === "comments") {
      return [...matches].sort((a, b) => b.comments.length - a.comments.length);
    }
    return matches;
  }, [posts, activeCategory, search, sortBy]);

  async function handleCreatePost(payload) {
    const created = await postService.createPost(payload);
    setPosts((prev) => [created, ...prev]);
    showToast("New post published");
  }

  function handleToggleLike(id) {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== id) return post;
        const nextLiked = !post.likedByCurrentUser;
        return {
          ...post,
          likedByCurrentUser: nextLiked,
          likes: nextLiked ? post.likes + 1 : Math.max(0, post.likes - 1)
        };
      })
    );
  }

  function handleToggleSave(id) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, savedByCurrentUser: !post.savedByCurrentUser } : post
      )
    );
    showToast("Bookmark updated");
  }

  async function handleAddComment(postId, author, body) {
    const comment = await postService.addComment(author, body);
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, comments: [...post.comments, comment] } : post
      )
    );
    showToast("Comment posted");
  }

  function handleDeletePost(id) {
    setPosts((prev) => prev.filter((post) => post.id !== id));
    showToast("Post removed");
  }

  function handleResetDemo() {
    setPosts(INITIAL_POSTS);
    setActiveCategory("All");
    setSearch("");
    setSortBy("latest");
    showToast("Seed data restored");
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        search={search}
        onSearchChange={setSearch}
        onOpenComposer={() => setIsComposerOpen(true)}
        onOpenArchitecture={() => setIsArchitectureOpen(true)}
        currentUser="Siddu"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-4 py-6 lg:grid-cols-[220px_1fr_260px]">
        <SidebarNav
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          counts={counts}
        />

        <main className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                {activeCategory === "All" ? "Developer Feed" : activeCategory}
              </h1>
              <p className="text-xs text-slate-500">
                Showing {filteredPosts.length} of {posts.length} discussions
              </p>
            </div>

            <select
              aria-label="Sort posts"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700"
            >
              <option value="latest">Latest</option>
              <option value="upvotes">Most Upvoted</option>
              <option value="comments">Most Discussed</option>
            </select>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[1, 2].map((n) => (
                <div
                  key={n}
                  className="h-36 animate-pulse rounded-xl border border-slate-200 bg-white p-5"
                />
              ))}
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
              <p className="font-semibold text-slate-800">No matching posts</p>
              <p className="mt-1 text-sm text-slate-500">
                Try clearing your search or switching channels.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onToggleLike={handleToggleLike}
                  onToggleSave={handleToggleSave}
                  onAddComment={handleAddComment}
                  onDeletePost={handleDeletePost}
                  onSelectTag={(tag) => setSearch(tag)}
                />
              ))}
            </div>
          )}
        </main>

        <StatsPanel
          posts={posts}
          onResetDemo={handleResetDemo}
          onOpenArchitecture={() => setIsArchitectureOpen(true)}
        />
      </div>

      <CreatePostModal
        isOpen={isComposerOpen}
        onClose={() => setIsComposerOpen(false)}
        onCreatePost={handleCreatePost}
        defaultAuthor="Siddu"
      />

      <ArchitectureModal
        isOpen={isArchitectureOpen}
        onClose={() => setIsArchitectureOpen(false)}
      />

      {bannerMessage && (
        <div className="fixed bottom-5 right-5 z-50 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg">
          {bannerMessage}
        </div>
      )}
    </div>
  );
}