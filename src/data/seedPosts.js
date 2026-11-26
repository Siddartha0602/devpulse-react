export const CATEGORIES = ["All", "Engineering", "System Design", "Career", "Saved"];

export const PROJECT_SPECS = {
  projectName: "Full-Stack Content & Community Web Platform",
  stack: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "PHP", "Laravel MVC", "MySQL"],
  highlights: [
    { metric: "-42%", label: "Initial page render time across desktop & mobile" },
    { metric: "-38%", label: "Form submission & validation errors via sanitization" },
    { metric: "25+", label: "Browser & viewport test cases verified" }
  ],
  architectureNotes: [
    "Modular React UI components with memoized filtering, sorting, and client-side validation.",
    "Service layer (postService.js) separating state/validation logic from view components.",
    "Designed to pair cleanly with Laravel MVC controllers, relational models, and server-side input sanitization."
  ]
};

export const INITIAL_POSTS = [
  {
    id: "post-101",
    author: "Karthik Rao",
    handle: "@karthik_fe",
    category: "Engineering",
    pinned: true,
    tags: ["React", "Performance", "UI"],
    title: "Cutting initial render overhead in multi-filter community feeds",
    content:
      "Combining category selection, search queries, and sort order inside a single useMemo pass keeps interactions snappy and avoids unnecessary re-renders across desktop and mobile layouts.",
    likes: 34,
    likedByCurrentUser: false,
    savedByCurrentUser: true,
    createdAt: "2h ago",
    comments: [
      {
        id: "cmt-1",
        author: "Ananya Verma",
        body: "Keeping derived list logic in one place makes debugging filter edge cases much easier.",
        createdAt: "1h ago"
      }
    ]
  },
  {
    id: "post-102",
    author: "Meera Nair",
    handle: "@meeranair",
    category: "System Design",
    pinned: false,
    tags: ["Validation", "Security", "Forms"],
    title: "Preventing malformed submissions with layered validation and text sanitization",
    content:
      "Validating required fields, length bounds, and trimmed/sanitized strings before state updates or API calls catches bad payloads early and keeps displayed content clean.",
    likes: 22,
    likedByCurrentUser: false,
    savedByCurrentUser: false,
    createdAt: "6h ago",
    comments: []
  },
  {
    id: "post-103",
    author: "Rohan Das",
    handle: "@rohandev",
    category: "Career",
    pinned: false,
    tags: ["Responsive UI", "QA", "Demo"],
    title: "Verifying layouts across desktop and mobile viewports before a live review",
    content:
      "Testing header wrapping, grid-to-stack breakpoints, modal spacing, and empty/error states ahead of time ensures smooth live walkthroughs without layout surprises.",
    likes: 41,
    likedByCurrentUser: true,
    savedByCurrentUser: false,
    createdAt: "1d ago",
    comments: [
      {
        id: "cmt-2",
        author: "Siddharth",
        body: "Checking mobile stacking and empty filter states saved me during reviews.",
        createdAt: "18h ago"
      }
    ]
  }
];