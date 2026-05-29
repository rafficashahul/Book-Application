import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import shared from "./pages.module.css";
import styles from "./DetailPage.module.css";

const DetailPage = () => {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { id } = useParams();
  const navigate = useNavigate();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(`https://gutendex.com/books/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Book not found");
        return res.json();
      })
      .then((data) => {
        setBook(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <main className={shared.page}>
        <div className={shared.statusBox}>
          <span className={shared.statusBoxIcon}>⏳</span>
          Loading book…
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className={shared.page}>
        <div className={shared.errorBox} role="alert">⚠️ {error}</div>
      </main>
    );
  }

  if (!book) return null;

  const cover = book.formats?.["image/jpeg"];
  const readUrl =
    book.formats?.["text/html"] ||
    book.formats?.["application/epub+zip"] ||
    book.formats?.["text/plain; charset=utf-8"];
  const author =
    book.authors?.length > 0 ? book.authors[0].name : "Unknown author";
  const subjects = (book.subjects || []).slice(0, 5);
  const bookshelves = (book.bookshelves || []).slice(0, 4);
  const languages = book.languages?.join(", ") || "Unknown";
  const fav = isFavorite(book.id);

  const toggleFavorite = () => {
    fav ? removeFavorite(book.id) : addFavorite(book);
  };

  return (
    <main className={shared.page}>
      <button className={styles.backBtn} onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className={styles.layout}>
        {/* Cover */}
        <div className={styles.cover}>
          {cover ? (
            <img src={cover} alt={`Cover of ${book.title}`} />
          ) : (
            <span className={styles.coverPlaceholder}>📖</span>
          )}
        </div>

        {/* Info */}
        <div>
          <h1 className={styles.title}>{book.title}</h1>
          <p className={styles.author}>{author}</p>

          <table className={styles.metaTable}>
            <tbody>
              <tr>
                <td className={styles.metaLabel}>Downloads</td>
                <td className={styles.metaValue}>
                  {book.download_count?.toLocaleString() ?? "—"}
                </td>
              </tr>
              <tr>
                <td className={styles.metaLabel}>Language</td>
                <td className={styles.metaValue}>{languages}</td>
              </tr>
              {subjects.length > 0 && (
                <tr>
                  <td className={styles.metaLabel}>Categories</td>
                  <td className={styles.metaValue}>
                    {subjects.map((s) => (
                      <span key={s} className={styles.tag}>
                        {s.split("--")[0].trim()}
                      </span>
                    ))}
                  </td>
                </tr>
              )}
              {bookshelves.length > 0 && (
                <tr>
                  <td className={styles.metaLabel}>Bookshelves</td>
                  <td className={styles.metaValue}>
                    {bookshelves.map((s) => (
                      <span key={s} className={styles.tag}>{s}</span>
                    ))}
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <div className={styles.actions}>
            {readUrl ? (
              <a
                href={readUrl}
                target="_blank"
                rel="noreferrer"
                className={styles.btnRead}
              >
                📖 Read book
              </a>
            ) : (
              <span style={{ fontSize: 13, color: "var(--text-muted)" }}>
                No readable version available
              </span>
            )}

            <button
              className={
                fav
                  ? `${styles.btnFav} ${styles.btnFavActive}`
                  : styles.btnFav
              }
              onClick={toggleFavorite}
            >
              {fav ? "♥ Saved" : "♡ Add to favorites"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default DetailPage;
