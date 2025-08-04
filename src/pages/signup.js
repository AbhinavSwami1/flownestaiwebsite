import { useState } from 'react';
import { useRouter } from 'next/router';
import styles from '../styles/Auth.module.css';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5050/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        alert('✅ Registered successfully!');
        router.push('/login');
      } else {
        alert(`❌ ${data.error || 'Registration failed'}`);
      }
    } catch (err) {
      alert('❌ Something went wrong');
      console.error(err);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.glassBox}>
        <h2 className={styles.heading}>Create Account on <span>FlownestAI</span></h2>
        <form className={styles.form} onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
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

          <button>Sign Up</button>

          <p>Already have an account? <a href="/login">Login</a></p>
        </form>
      </div>
    </div>
  );
}