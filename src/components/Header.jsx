import { useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import styles from "./Header.module.css";

const CATEGORIES = [
  "Fiction", "Mystery", "Thriller", "Romance", "Fantasy",
  "Morality", "Society", "Power", "Justice",
  "Adventure", "Tragedy", "War", "Philosophy",
];

const Header = () => {
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { favorites } = useFavorites();

  const handleSearch = () => {
    const q = inputRef.current?.value.trim();
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <header className={styles.header}>
      <div className={styles.headerTop}>
        <NavLink to="/" className={styles.logo}>
          <span className={styles.logoIcon}>📚</span>
          Gutendex
        </NavLink>

        <div className={styles.searchBar}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            ref={inputRef}
            placeholder="Search books…"
            onKeyDown={handleKeyDown}
          />
        </div>

        <button className={styles.searchBtn} onClick={handleSearch}>
          Search
        </button>

        <NavLink
          to="/favorites"
          className={({ isActive }) =>
            isActive
              ? `${styles.favLink} ${styles.favLinkActive}`
              : styles.favLink
          }
        >
          ♥ Favorites
          <span className={styles.favBadge}>{favorites.length}</span>
        </NavLink>
      </div>

      <nav className={styles.navBar} aria-label="Book categories">
        {CATEGORIES.map((cat) => (
          <NavLink
            key={cat}
            to={`/category/${cat.toLowerCase()}`}
            className={({ isActive }) =>
              isActive
                ? `${styles.navLink} ${styles.navLinkActive}`
                : styles.navLink
            }
          >
            {cat}
          </NavLink>
        ))}
      </nav>
    </header>
  );
};

export default Header;
