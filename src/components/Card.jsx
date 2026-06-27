import styles from './Card.module.css';

export default function Card({ title, children, fullWidth, style }) {
  return (
    <div className={`${styles.card} ${fullWidth ? styles.fullWidth : ''}`} style={style}>
      {title && <p className={styles.title}>{title}</p>}
      {children}
    </div>
  );
}
