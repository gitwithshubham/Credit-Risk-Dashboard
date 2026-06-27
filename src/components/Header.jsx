import { ShieldCheck, RefreshCw, Bell } from 'lucide-react';
import styles from './Header.module.css';

export default function Header() {
  const now = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium', timeStyle: 'short',
  });

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <div className={styles.logo}>
          <ShieldCheck size={20} color="#3b82f6" />
        </div>
        <div>
          <h1 className={styles.title}>Credit Risk Dashboard</h1>
          <p className={styles.sub}>Portfolio Analytics · {now}</p>
        </div>
      </div>
      <div className={styles.right}>
        <span className={styles.live}>
          <span className={styles.dot} />
          Live
        </span>
        <button className={styles.iconBtn} title="Refresh">
          <RefreshCw size={15} />
        </button>
        <button className={styles.iconBtn} title="Notifications">
          <Bell size={15} />
          <span className={styles.badge}>3</span>
        </button>
      </div>
    </header>
  );
}
