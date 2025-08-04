import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { FaRocket, FaCogs } from 'react-icons/fa';
import styles from '../styles/HeroSection.module.css';

export default function HeroSection() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('user');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed && (parsed.name || parsed.email)) {
            setUser(parsed);
          }
        } catch (e) {
          setUser(null);
        }
      }
    }
  }, []);

  const goToDashboard = () => {
    router.push('/dashboard');
  };

  return (
    <section className={styles.hero}>
      <div className={styles.bgGradient}></div>

      <div className={styles.content}>
        <h1 className={styles.mainHeading}>
          Unleashing <span>AI Automation</span> for the Next-Gen Businesses
        </h1>
        <p className={styles.subHeading}>
          At <strong>FlownestAI</strong>, we craft bleeding-edge AI workflows,
          automate chaos, and scale your digital empire with zero noise and maximum efficiency.
        </p>

        <div className={styles.buttonRow}>
          <a href="/services" className={styles.primaryBtn}>⚡ Explore Our Solutions</a>
          <a href="/contact" className={styles.secondaryBtn}>📞 Talk to Us</a>
          {user && (
            <button className={styles.dashboardBtn} onClick={goToDashboard}>
              <FaCogs /> Go to Dashboard
            </button>
          )}
        </div>
      </div>

      <div className={styles.hero3D}>
        <div className={styles.orbitalWrap}>
          <div className={styles.orbit}></div>
          <FaRocket className={styles.rocket} />
        </div>
      </div>
    </section>
  );
}