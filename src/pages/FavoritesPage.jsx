import { useNavigate } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import shared from "./Pages.module.css";
import styles from "./FavoritesPage.module.css";

const FavoritesPage = () => {
  const { favorites, removeFavorite } = useFavorites();
  const navigate = useNavigate();

  return (
    <main className={shared.page}>
      <h1 className={shared.pageTitle}>
        <span className={shared.pageTitleIcon}>♥</span>
        Favorites
      </h1>

      {favorites.length === 0 ? (
        <div className={shared.statusBox}>
          <span className={shared.statusBoxIcon}>🤍</span>
          No favorites yet. Browse books and save some!
        </div>
      ) : (
        <div className={styles.list}>
          {favorites.map((book) => {
            const cover = book.formats?.["image/jpeg"];
            const author =
              book.authors?.length > 0
                ? book.authors[0].name
                : "Unknown author";

            return (
              <div key={book.id} className={styles.item}>
                <div className={styles.thumb}>
                  {cover ? <img src={cover} alt="" /> : <span>📖</span>}
                </div>

                <div
                  className={styles.info}
                  onClick={() => navigate(`/book/${book.id}`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) =>
                    e.key === "Enter" && navigate(`/book/${book.id}`)
                  }
                >
                  <div className={styles.bookTitle}>{book.title}</div>
                  <div className={styles.bookAuthor}>{author}</div>
                  {book.download_count != null && (
                    <div className={styles.downloads}>
                      {book.download_count.toLocaleString()} downloads
                    </div>
                  )}
                </div>

                <button
                  className={styles.removeBtn}
                  onClick={() => removeFavorite(book.id)}
                  aria-label={`Remove ${book.title} from favorites`}
                >
                  Remove
                </button>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
};

export default FavoritesPage;
