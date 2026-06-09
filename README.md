# Gutendex Book App

A React application for browsing and searching free books from the [Gutendex API](https://gutendex.com/) — a web API for Project Gutenberg's catalog of public domain books.

## Live Demo

[View Live App](https://book-application-two.vercel.app/)

## Features

- **Search** — Search books by title or author from the header
- **Categories** — Browse books by genre (Fiction, Mystery, Thriller, Romance, Fantasy, and more)
- **Book Details** — View cover image, author, language, download count, categories, and a link to read the book
- **Favorites** — Save and remove favorite books, persisted in localStorage
- **Pagination** — Navigate through search and category results
- **Skeleton Loader** — Animated placeholder cards while books are loading
- **Prefetch** — Next page is fetched in the background for faster navigation

## Tech Stack

- [React](https://react.dev/) with Vite
- [React Router v6](https://reactrouter.com/) — `createBrowserRouter` for routing
- CSS Modules — scoped component styling
- [Gutendex API](https://gutendex.com/) — free public domain books API
- `sessionStorage` — caching for faster page navigation
- `localStorage` — persistent favorites across sessions

## Project Structure

```
src/
├── components/
│   ├── Header.jsx
│   ├── Header.module.css
│   ├── BookCard.jsx
│   ├── BookCard.module.css
│   └── SkeletonGrid.jsx
├── context/
│   └── FavoritesContext.jsx
├── pages/
│   ├── SearchPage.jsx
│   ├── CategoryPage.jsx
│   ├── DetailPage.jsx
│   ├── DetailPage.module.css
│   ├── FavoritesPage.jsx
│   ├── FavoritesPage.module.css
│   └── Pages.module.css
├── router/
│   └── index.jsx
├── index.css
└── main.jsx
```

## API

This app uses the [Gutendex API](https://gutendex.com/) — a free, open API that provides access to over 70,000 public domain books from Project Gutenberg.

Example endpoints used:
- `GET /books/?search=hamlet` — search books
- `GET /books/?topic=fiction` — browse by category
- `GET /books/:id` — get book details