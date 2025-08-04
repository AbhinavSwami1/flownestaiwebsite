// src/pages/service/[slug].js

import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import styles from '../../styles/ServiceDetail.module.css';

export default function ServiceSlugPage() {
  const { slug } = useRouter().query;
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      fetch(`http://localhost:5050/api/services/${slug}`)
        .then((res) => res.json())
        .then((data) => {
          console.log('📦 Fetched service data:', data); // Debug line
          setService(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error('❌ Error fetching service:', err);
          setLoading(false);
        });
    }
  }, [slug]);

  if (loading) return <p className={styles.container}>⏳ Loading...</p>;
  if (!service) return <p className={styles.container}>❌ Service not found</p>;
  if (!service?.description) {
  return (
    <main className={styles.container}>
      <h1>{service?.title}</h1>
      <p>🚧 This service is launching soon. Stay tuned!</p>
    </main>
  );
}
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>{service.title}</h1>
      <p className={styles.description}>{service.description}</p>
      <p className={styles.type}><strong>Type:</strong> {service.type}</p>
    </main>
  );
}