import styles from '../styles/Pricing.module.css';

export default function Pricing() {
  return (
    <section className={styles.pricingSection}>
      <h2 className={styles.heading}>Our Pricing Plans</h2>
      <div className={styles.cardsWrapper}>
        <div className={`${styles.card} ${styles.basic}`}>
          <h3>Starter</h3>
          <p className={styles.price}>$19<span>/mo</span></p>
          <ul>
            <li>🤖 AI Chatbot</li>
            <li>📧 Email Support</li>
            <li>❌ No Custom Branding</li>
          </ul>
          <button className={styles.button}>Get Started</button>
        </div>

        <div className={`${styles.card} ${styles.pro}`}>
          <h3>Pro</h3>
          <p className={styles.price}>$49<span>/mo</span></p>
          <ul>
            <li>🚀 All Starter Features</li>
            <li>🎨 Custom Branding</li>
            <li>📊 Analytics Dashboard</li>
          </ul>
          <button className={styles.button}>Upgrade Now</button>
        </div>

        <div className={`${styles.card} ${styles.enterprise}`}>
          <h3>Enterprise</h3>
          <p className={styles.price}>$99<span>/mo</span></p>
          <ul>
            <li>🧠 All Features</li>
            <li>🧑‍💼 Dedicated Manager</li>
            <li>✅ SLA + Support</li>
          </ul>
          <button className={styles.button}>Contact Us</button>
        </div>
      </div>
    </section>
  );
}