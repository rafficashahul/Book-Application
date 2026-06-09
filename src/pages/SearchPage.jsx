import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import BookCard from "../components/BookCard";
import SkeletonGrid from "../components/SkeletonGrid";
import styles from "./Pages.module.css";

const SearchPage = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasNext, setHasNext] = useState(false);

  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const prefetchNext = (q, pageNum, nextUrl) => {
    if (!nextUrl) return;
    const key = `search-${q}-${pageNum + 1}`;
    if (sessionStorage.getItem(key)) return;
    fetch(nextUrl)
      .then((r) => r.json())
      .then((d) => sessionStorage.setItem(key, JSON.stringify(d)))
      .catch(() => {});
  };

  const fetchBooks = async (q, pageNum) => {
    const key = `search-${q}-${pageNum}`;
    const cached = sessionStorage.getItem(key);

    if (cached) {
      const data = JSON.parse(cached);
      setBooks(data.results || []);
      setHasNext(!!data.next);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const res = await fetch(
        `https://gutendex.com/books/?search=${encodeURIComponent(q)}&page=${pageNum}`
      );

      if (!res.ok) throw new Error("Failed to fetch books");

      const data = await res.json();

      setBooks(data.results || []);
      setHasNext(!!data.next);
      prefetchNext(q, pageNum, data.next);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!query.trim()) {
      setBooks([]);
      return;
    }
    setPage(1);
    fetchBooks(query, 1);
  }, [query]);

  const goNext = () => {
    const next = page + 1;
    setPage(next);
    fetchBooks(query, next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goPrev = () => {
    if (page === 1) return;
    const prev = page - 1;
    setPage(prev);
    fetchBooks(query, prev);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className={styles.page}>
      {query ? (
        <h1 className={styles.pageTitle}>
          <span className={styles.pageTitleIcon}>🔍</span>
          Results for &ldquo;{query}&rdquo;
        </h1>
      ) : (
        <div className={styles.statusBox}>
          <span className={styles.statusBoxIcon}>📚</span>
          Search for books using the bar above
        </div>
      )}

      {error && (
        <div className={styles.errorBox} role="alert">
          ⚠️ {error}
        </div>
      )}

      <>
        {loading && <SkeletonGrid count={12} />}

        {!loading && query && books.length === 0 && (
          <div className={styles.statusBox}>
            <span className={styles.statusBoxIcon}>🔎</span>
            No books found for &ldquo;{query}&rdquo;
          </div>
        )}

        {!loading && (
          <div className={styles.booksGrid}>
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}

        {books.length > 0 && (
          <div className={styles.pagination}>
            <button
              className={styles.pageBtn}
              onClick={goPrev}
              disabled={page === 1 || loading}
            >
              ← Previous
            </button>
            <span className={styles.pageInfo}>Page {page}</span>
            <button
              className={styles.pageBtn}
              onClick={goNext}
              disabled={!hasNext || loading}
            >
              Next →
            </button>
          </div>
        )}
      </>
    </main>
  );
};

export default SearchPage;