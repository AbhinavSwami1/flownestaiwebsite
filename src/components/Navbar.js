import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from '../styles/Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const stored = typeof window !== 'undefined' && localStorage.getItem('user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        setUser(null);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <div className={styles.logo}>Flownest<span>AI</span></div>

        <ul className={styles.menu}>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/how-it-works">How it Works</Link></li>
          <li><Link href="/pricing">Pricing</Link></li>
          <li><Link href="/contact">Contact</Link></li>
          {user && (
            <li><Link href="/dashboard">Dashboard</Link></li>
          )}
        </ul>

        <div className={styles.auth}>
          {!user ? (
            <>
              <Link href="/login" className={styles.glassBtn}>Login</Link>
              <Link href="/signup" className={styles.neonBtn}>Get Started</Link>
            </>
          ) : (
            <button onClick={handleLogout} className={styles.logoutBtn}>Logout</button>
          )}
        </div>
      </div>
    </nav>
  );
}