import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaRobot, FaRocket, FaSignOutAlt } from 'react-icons/fa';
import styles from '../styles/Dashboard.module.css';

export default function Dashboard() {
  useEffect(() => {
    document.title = 'FlownestAI – Dashboard';
  }, []);

  return (
    <div className={styles.container}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <h2 className={styles.logo}>Flownest<span>AI</span></h2>
        <nav className={styles.navLinks}>
          <a href="/dashboard" className={styles.active}>Dashboard</a>
          <a href="/workflows">Workflows</a>
          <a href="/account">Account</a>
          <a href="/login" className={styles.logout}><FaSignOutAlt /> Logout</a>
        </nav>
      </aside>

      {/* Main Dashboard Content */}
      <main className={styles.main}>
        <motion.div 
          className={styles.welcomeCard}
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6 }}
        >
          <h1>👋 Welcome back, Abhinav!</h1>
          <p>Your AI workspace is ready. Let’s build something legendary.</p>
        </motion.div>

        <motion.div 
          className={styles.cardsRow}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className={styles.card}>
            <FaRobot className={styles.cardIcon} />
            <h3>AI Assistant</h3>
            <p>Talk to FlownestAI and get instant suggestions.</p>
            <button>Open Chat</button>
          </div>

          <div className={styles.card}>
            <FaRocket className={styles.cardIcon} />
            <h3>Run Automation</h3>
            <p>Launch intelligent workflows to automate business.</p>
            <button>Launch Now</button>
          </div>
        </motion.div>

        <motion.div 
          className={styles.savedSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2>📁 Saved AI Recommendations</h2>
          <ul>
            <li>📌 Optimize Lead Conversion – Jul 30</li>
            <li>📌 Smart Campaign Plan – Jul 28</li>
            <li>📌 Support Chatbot Flow – Jul 25</li>
          </ul>
        </motion.div>
      </main>
    </div>
  );
}