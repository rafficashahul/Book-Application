import styles from "../pages/Pages.module.css";

const SkeletonGrid = ({ count = 12 }) => (
  <div className={styles.skeletonGrid}>
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className={styles.skeletonCard}>
        <div className={styles.skeletonCover} />
        <div className={styles.skeletonLine} />
        <div className={styles.skeletonLineShort} />
      </div>
    ))}
  </div>
);

export default SkeletonGrid;