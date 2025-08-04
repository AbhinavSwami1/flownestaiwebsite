import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import styles from '../styles/Auth.module.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  // ✅ Auto redirect if already logged in
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        if (parsed && parsed.email) {
          router.push('/'); // ✅ Redirect to homepage if logged in
        }
      } catch {
        localStorage.removeItem('user');
      }
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5050/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && data.user) {
        console.log('✅ Login successful:', data);
        localStorage.setItem('user', JSON.stringify(data.user)); // ✅ Store user
        router.push('/'); // ✅ Go to homepage (dashboard button wahan dikhega)
      } else {
        alert(`❌ ${data.error || 'Login failed'}`);
      }
    } catch (err) {
      console.error('❌ Login error:', err);
      alert('❌ Something went wrong');
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.glassBox}>
        <h2 className={styles.heading}>Login to <span>FlownestAI</span></h2>
        <form className={styles.form} onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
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
          <div className={styles.linkWrap}>
            <a href="/forgot-password">Forgot Password?</a>
          </div>
          <button type="submit">Login</button>
          <p>Don’t have an account? <a href="/signup">Sign up</a></p>
        </form>
      </div>
    </div>
  );
}