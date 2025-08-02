import { useState } from 'react';
import styles from '../styles/ContactForm.module.css';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true); // ✅ Show thank you
    setForm({ name: '', email: '', message: '' });

    // Optional: Auto-hide after 5s
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <section className={styles.contactSection}>
      <div className={styles.glassCard}>
        <h2 className={styles.heading}>Let's Get In Touch</h2>

        {submitted && (
          <div className={styles.successMessage}>
            ✅ Thank you! Your message has been sent.
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={form.message}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit">🚀 Send Message</button>
        </form>
      </div>
    </section>
  );
}