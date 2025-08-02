import styles from '../styles/AuroraBackground.module.css';

export default function AuroraBackground() {
  return (
    <div className={styles.background}>
      <div className={styles.aurora}></div>
      <div className={styles.stars}></div>
    </div>
  );
}