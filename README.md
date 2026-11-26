# DevPulse — Full-Stack Content & Community Web Platform

A responsive content and community discussion platform built with **React.js (Vite)** on the frontend and **PHP & Laravel MVC** with a relational database (**MySQL / SQLite**) for structured backend controllers, models, and input sanitization.

## Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+), React.js, Vite
- **Backend:** PHP, Laravel MVC (Controllers, Eloquent ORM, Validation & Input Sanitization)
- **Database:** MySQL / SQLite (Relational schema for posts, comments, categories, and engagement counts)

## Key Features & Engineering Highlights

- **Responsive Community Feed:** Channel/category filtering, keyword and tag search, sorting (`Latest`, `Most Upvoted`, `Most Discussed`), post creation, upvotes, bookmarks, and comment threads.
- **Laravel MVC & Database Layer:** Structured controllers, relational models, and server-side validation/sanitization alongside client-side form checks.
- **Performance & Quality:** Memoized feed filtering/sorting, responsive layout adaptation across desktop and mobile viewports, and browser/viewport verification.

## Run Locally (Frontend)

```bash
npm install
npm start
