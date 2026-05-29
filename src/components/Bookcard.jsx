import { useNavigate } from "react-router-dom";
import styles from "./BookCard.module.css";

const BookCard = ({ book }) => {
  const navigate = useNavigate();
  const cover = book.formats?.["image/jpeg"];
  const author =
    book.authors?.length > 0 ? book.authors[0].name : "Unknown author";

  return (
    <article
      className={styles.card}
      onClick={() => navigate(`/book/${book.id}`)}
      tabIndex={0}
      role="button"
      aria-label={book.title}
      onKeyDown={(e) => e.key === "Enter" && navigate(`/book/${book.id}`)}
    >
      <div className={styles.cover}>
        {cover ? (
          <img
            src={cover}
            alt={`Cover of ${book.title}`}
            loading="lazy"
            onError={(e) => {
              e.target.parentNode.innerHTML =
                '<div class="placeholder"><span>📖</span>No cover</div>';
            }}
          />
        ) : (
          <div className={styles.placeholder}>
            <span>📖</span>
            No cover
          </div>
        )}
      </div>
      <div className={styles.info}>
        <div className={styles.title}>{book.title}</div>
        <div className={styles.author}>{author}</div>
      </div>
    </article>
  );
};

export default BookCard;
