import styles from '../styles/HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.bgGradient}></div>

      <div className={styles.content}>
        <h1 className={styles.mainHeading}>
          Unleashing <span>AI Automation</span> for the Next-Gen Businesses
        </h1>
        <p className={styles.subHeading}>
          At <strong>FlownestAI</strong>, we craft bleeding-edge AI workflows, automate chaos, and scale your digital empire with zero noise and maximum efficiency.
        </p>

        <div className={styles.buttonRow}>
          <a href="/services" className={styles.primaryBtn}>⚡ Explore Our Solutions</a>
          <a href="/contact" className={styles.secondaryBtn}>📞 Talk to Us</a>
        </div>
      </div>
    </section>
  );
}