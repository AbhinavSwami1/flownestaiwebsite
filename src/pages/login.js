import styles from '../styles/Auth.module.css';

export default function Login() {
  return (
    <div className={styles.container}>
      <div className={styles.glassBox}>
        <h2 className={styles.heading}>Login to <span>FlownestAI</span></h2>
        <form className={styles.form}>
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />

          <div className={styles.linkWrap}>
            <a href="/forgot-password">Forgot Password?</a>
          </div>

          <button>Login</button>

          <p>Don’t have an account? <a href="/signup">Sign up</a></p>
        </form>
      </div>
    </div>
  );
}