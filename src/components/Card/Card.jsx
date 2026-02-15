import styles from "./Card.module.css";

export default function Card({ card }) {
  return (
    <div className={styles.box}>
      <div className={styles.title}>{card.title}</div>
      <div className={styles.subtitle}>{card.subtitle}</div>
      <div className={styles.country}>{card.country}</div>
      <div className={styles.club}>{card.club}</div>
      <div className={styles.stats}>{card.stats}</div>
      <div className={styles.speed}>{card.speed}</div>
      <div className={styles.dri}>{card.dri}</div>
      <div className={styles.def}>{card.def}</div>
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPd6jRIApvwMpkwr_CWZJgcK29MeM_eu_ljQ&s"
        className="card-image"
      />
    </div>
  );
}
