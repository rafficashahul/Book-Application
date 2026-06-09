import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BookCard from "../components/BookCard";
import SkeletonGrid from "../components/SkeletonGrid";
import styles from "./Pages.module.css";

const CategoryPage = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasNext, setHasNext] = useState(false);

  const { slug } = useParams();

  const prefetchNext = (topic, pageNum, nextUrl) => {
    if (!nextUrl) return;
    const key = `category-${topic}-${pageNum + 1}`;
    if (sessionStorage.getItem(key)) return;
    fetch(nextUrl)
      .then((r) => r.json())
      .then((d) => sessionStorage.setItem(key, JSON.stringify(d)))
      .catch(() => {});
  };

  const loadBooks = async (topic, pageNum) => {
    const key = `category-${topic}-${pageNum}`;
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
        `https://gutendex.com/books/?topic=${encodeURIComponent(topic)}&page=${pageNum}`
      );

      if (!res.ok) throw new Error("Failed to fetch books");

      const data = await res.json();

      setBooks(data.results || []);
      setHasNext(!!data.next);
      prefetchNext(topic, pageNum, data.next);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPage(1);
    loadBooks(slug, 1);
  }, [slug]);

  const goNext = () => {
    const next = page + 1;
    setPage(next);
    loadBooks(slug, next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goPrev = () => {
    if (page === 1) return;
    const prev = page - 1;
    setPage(prev);
    loadBooks(slug, prev);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const label = slug.charAt(0).toUpperCase() + slug.slice(1);

  return (
    <main className={styles.page}>
      <h1 className={styles.pageTitle}>
        <span className={styles.pageTitleIcon}>🏷️</span>
        {label}
      </h1>

      {error && (
        <div className={styles.errorBox} role="alert">
          ⚠️ {error}
        </div>
      )}

      <>
        {loading && <SkeletonGrid count={12} />}

        {!loading && books.length === 0 && (
          <div className={styles.statusBox}>
            <span className={styles.statusBoxIcon}>📭</span>
            No books found in {label}.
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

export default CategoryPage;