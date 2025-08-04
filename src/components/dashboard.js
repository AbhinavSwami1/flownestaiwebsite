import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { FaRobot, FaRocket, FaSignOutAlt } from 'react-icons/fa';
import styles from '../styles/Dashboard.module.css';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);  // 👈 new state
  const router = useRouter();

  useEffect(() => {
  document.title = 'FlownestAI – Dashboard';
  const storedUser = localStorage.getItem('user');
  console.log('📦 Stored User:', storedUser); // 👈 Add this

  if (!storedUser || storedUser === 'undefined') {
    router.push('/login');
    return;
  }

  try {
    const parsedUser = JSON.parse(storedUser);
    console.log('✅ Parsed User:', parsedUser); // 👈 Add this
    if (parsedUser && parsedUser.name) {
      setUser(parsedUser);
    } else {
      throw new Error('Invalid user object');
    }
  } catch (err) {
    console.error('❌ Failed to parse user:', err);
    localStorage.removeItem('user');
    router.push('/login');
  } finally {
    setLoading(false);
  }
}, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/login');
  };

  if (loading) {
    return <div className={styles.loading}>Loading...</div>;  // 👈 simple loading UI
  }

  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <h2 className={styles.logo}>Flownest<span>AI</span></h2>
        <nav className={styles.navLinks}>
          <a href="/dashboard" className={styles.active}>Dashboard</a>
          <a href="/workflows">Workflows</a>
          <a href="/account">Account</a>
          <button onClick={handleLogout} className={styles.logout}>
            <FaSignOutAlt /> Logout
          </button>
        </nav>
      </aside>

      <main className={styles.main}>
        <motion.div 
          className={styles.welcomeCard}
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6 }}
        >
          <h1>👋 Welcome back, {user?.name || user?.email || 'User'}!</h1>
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
            <button onClick={() => router.push('/chat')}>Open Chat</button>
          </div>

          <div className={styles.card}>
            <FaRocket className={styles.cardIcon} />
            <h3>Run Automation</h3>
            <p>Launch intelligent workflows to automate business.</p>
            <button onClick={() => router.push('/workflows')}>Launch Now</button>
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