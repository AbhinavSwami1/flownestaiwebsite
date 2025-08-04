import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import styles from '../../styles/AdminDashboard.module.css';
import { FaUser, FaEnvelope, FaSignOutAlt } from 'react-icons/fa';

export default function AdminDashboard() {
  const [admin, setAdmin] = useState(null);
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [services, setServices] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem('admin');
    if (!stored) {
      router.push('/admin/login');
      return;
    }

    try {
      const parsed = JSON.parse(stored);
      if (parsed?.email) {
        setAdmin(parsed);
        fetchUsers();
        fetchMessages();
        fetchServices(); // ✅ Fetch services
      } else throw new Error();
    } catch {
      localStorage.removeItem('admin');
      router.push('/admin/login');
    }
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await fetch('http://localhost:5050/api/admin/users');
      const data = await res.json();
      if (res.ok && Array.isArray(data.users)) {
        setUsers(data.users);
      } else {
        setUsers([]);
      }
    } catch (err) {
      setUsers([]);
    }
  };

  const fetchMessages = async () => {
    try {
      const res = await fetch('http://localhost:5050/api/admin/messages');
      const data = await res.json();
      if (res.ok && Array.isArray(data.messages)) {
        setMessages(data.messages);
      } else {
        setMessages([]);
      }
    } catch (err) {
      setMessages([]);
    }
  };

  const fetchServices = async () => {
    try {
      const res = await fetch('http://localhost:5050/api/admin/services');
      const data = await res.json();
      if (res.ok && Array.isArray(data.services)) {
        setServices(data.services);
      } else {
        setServices([]);
      }
    } catch (err) {
      setServices([]);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin');
    router.push('/admin/login');
  };

  return (
    <div className={styles.dashboardContainer}>
      <aside className={styles.sidebar}>
        <h2>🛠 Admin<span>Panel</span></h2>
        <nav>
          <a className={styles.active}><FaUser /> Users</a>
          <a><FaEnvelope /> Messages</a>
          <button onClick={handleLogout}><FaSignOutAlt /> Logout</button>
        </nav>
      </aside>

      <main className={styles.main}>
        <h1>👋 Welcome back, Admin!</h1>

        <div className={styles.cards}>
          <div className={styles.card}>
            <h3>📊 Total Users</h3>
            <p>{users?.length || 0}</p>
          </div>
          <div className={styles.card}>
            <h3>📥 Messages</h3>
            <p>{messages?.length || 0}</p>
          </div>
          <div className={styles.card}>
            <h3>🚀 Services Live</h3>
            <p>{services?.length || 0}</p>
          </div>
        </div>

        <div className={styles.userList}>
          <h2>📋 Registered Users</h2>
          <ul>
            {users.length ? (
              users.map((user, idx) => (
                <li key={idx}>{user.name || user.email}</li>
              ))
            ) : (
              <li>No users found</li>
            )}
          </ul>
        </div>

        <div className={styles.userList}>
          <h2>📨 Contact Messages</h2>
          <ul>
            {messages.length ? (
              messages.map((msg, idx) => (
                <li key={idx}>
                  <strong>{msg.name}</strong> ({msg.email}): {msg.message}
                </li>
              ))
            ) : (
              <li>No messages found</li>
            )}
          </ul>
        </div>

        <div className={styles.userList}>
          <h2>🧠 Available Services</h2>
          <ul>
            {services.length ? (
              services.map((srv, idx) => (
                <li key={idx}>
                  <strong>{srv.title}</strong> – {srv.description}
                </li>
              ))
            ) : (
              <li>No services found</li>
            )}
          </ul>
        </div>
      </main>
    </div>
  );
}