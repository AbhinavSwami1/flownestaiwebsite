import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import styles from '../../styles/AdminLogin.module.css';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  // 🚫 Prevent login page if already logged in
  useEffect(() => {
    const isAdmin = localStorage.getItem('admin');
    if (isAdmin) router.push('/admin/dashboard');
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'admin@flownest.ai' && password === 'admin123') {
      localStorage.setItem('admin', JSON.stringify({ email }));
      router.push('/admin/dashboard');
    } else {
      alert('❌ Invalid admin credentials');
    }
  };

  return (
    <div className={styles.adminContainer}>
      <div className={styles.glassCard}>
        <h2>🔐 Admin Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">🚀 Enter Admin Panel</button>
        </form>
      </div>
    </div>
  );
}