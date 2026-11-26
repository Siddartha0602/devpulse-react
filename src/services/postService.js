import { INITIAL_POSTS } from "../data/seedPosts";

const STORAGE_KEY = "devpulse_react_state_v2";

function delay(ms = 120) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function sanitizeText(value) {
  return String(value || "").replace(/[<>]/g, "").trim();
}

export function parseTags(rawTags) {
  const list = Array.isArray(rawTags)
    ? rawTags
    : String(rawTags || "")
        .split(",")
        .map((t) => sanitizeText(t))
        .filter(Boolean);

  return [...new Set(list)].slice(0, 4);
}

export const postService = {
  async fetchPosts() {
    await delay(140);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_POSTS));
      return INITIAL_POSTS;
    } catch {
      return INITIAL_POSTS;
    }
  },

  async saveAllPosts(posts) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    } catch {
      // Ignore storage errors in restricted browser modes
    }
  },

  validateNewPost({ author, title, content, category }) {
    const errors = {};
    const cleanAuthor = sanitizeText(author);
    const cleanTitle = sanitizeText(title);
    const cleanContent = sanitizeText(content);

    if (cleanAuthor.length < 2) {
      errors.author = "Author name must be at least 2 characters.";
    }
    if (!["Engineering", "System Design", "Career"].includes(category)) {
      errors.category = "Please choose a valid category.";
    }
    if (cleanTitle.length < 5) {
      errors.title = "Title must be at least 5 characters.";
    }
    if (cleanContent.length < 12) {
      errors.content = "Post details must be at least 12 characters.";
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
      sanitized: {
        author: cleanAuthor,
        category,
        title: cleanTitle,
        content: cleanContent
      }
    };
  },

  async createPost(payload) {
    await delay(150);
    const { author, category, title, content, tags = [] } = payload;
    const slugHandle = `@${author.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 12) || "member"}`;

    return {
      id: `post-${Date.now()}`,
      author,
      handle: slugHandle,
      category,
      pinned: false,
      tags: parseTags(tags),
      title,
      content,
      likes: 1,
      likedByCurrentUser: true,
      savedByCurrentUser: false,
      createdAt: "Just now",
      comments: []
    };
  },

  async addComment(author, body) {
    await delay(100);
    return {
      id: `cmt-${Date.now()}`,
      author: sanitizeText(author),
      body: sanitizeText(body),
      createdAt: "Just now"
    };
  }
};