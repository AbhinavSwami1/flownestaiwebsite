import styles from '../styles/Footer.module.css';
import { FaTwitter, FaLinkedin, FaGithub } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.glowLayer}></div>

      <div className={styles.container}>
        <h2 className={styles.logo}>Flownest<span>AI</span></h2>

        <div className={styles.links}>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </div>

        <div className={styles.social}>
          <a href="https://twitter.com" target="_blank" rel="noreferrer"><FaTwitter /></a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FaLinkedin /></a>
          <a href="https://github.com" target="_blank" rel="noreferrer"><FaGithub /></a>
        </div>

        <p className={styles.tagline}>Crafted with ❤️ for AI-Powered Businesses</p>
        <p className={styles.copy}>© {new Date().getFullYear()} FlownestAI. All rights reserved.</p>
      </div>
    </footer>
  );
}