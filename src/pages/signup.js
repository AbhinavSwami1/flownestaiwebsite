import styles from '../styles/Auth.module.css';

export default function Signup() {
  return (
    <div className={styles.container}>
      <div className={styles.glassBox}>
        <h2 className={styles.heading}>Create Account on <span>FlownestAI</span></h2>
        <form className={styles.form}>
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />

          <button>Sign Up</button>

          <p>Already have an account? <a href="/login">Login</a></p>
        </form>
      </div>
    </div>
  );
}