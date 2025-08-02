import styles from '../styles/Testimonials.module.css';

const testimonials = [
  {
    name: "Aarav Sharma",
    title: "CTO, CloudZen",
    photo: "https://randomuser.me/api/portraits/men/75.jpg",
    review: "FlownestAI transformed our operations with zero downtime. The automation was seamless and the support unmatched."
  },
  {
    name: "Ishita Verma",
    title: "Founder, BotHive",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    review: "We saved 300+ hours/month using Flownest’s AI automation pipelines. Their AI integration is world-class."
  },
  {
    name: "Kabir Malhotra",
    title: "VP Tech, DataNest",
    photo: "https://randomuser.me/api/portraits/men/65.jpg",
    review: "Hands down the most scalable AI solution we’ve ever used. The results were instant, measurable, and delightful."
  },
];

export default function Testimonials() {
  return (
    <section className={styles.testimonialsSection}>
      <h2 className={styles.heading}>What Our Clients Say</h2>
      <div className={styles.grid}>
        {testimonials.map((client, i) => (
          <div className={styles.card} key={i}>
            <div className={styles.imageWrapper}>
              <img src={client.photo} alt={client.name} />
            </div>
            <h3>{client.name}</h3>
            <p className={styles.title}>{client.title}</p>
            <p className={styles.review}>"{client.review}"</p>
          </div>
        ))}
      </div>
    </section>
  );
}