import styles from '../styles/HowItWorks.module.css';
import { FaBrain, FaCogs, FaChartLine, FaRocket } from 'react-icons/fa';

const steps = [
  {
    icon: <FaBrain />,
    title: "AI Discovery",
    desc: "We scan your workflows using cutting-edge AI pattern recognition to uncover bottlenecks."
  },
  {
    icon: <FaCogs />,
    title: "Smart Automation",
    desc: "We design intelligent automation flows tailored to your systems for maximum efficiency."
  },
  {
    icon: <FaChartLine />,
    title: "Real-time Optimization",
    desc: "Insights and tuning in real-time. Monitor performance, adjust dynamically, stay ahead."
  },
  {
    icon: <FaRocket />,
    title: "Effortless Scaling",
    desc: "Once optimized, we deploy and scale with zero manual effort using AI orchestration."
  },
];

export default function HowItWorks() {
  return (
    <section className={styles.section}>
      <div className={styles.headingWrapper}>
        <h2 className={styles.heading}>How It Works</h2>
        <p className={styles.subheading}>
          A streamlined journey from complexity to clarity — powered by AI.
        </p>
      </div>

      <div className={styles.grid}>
        {steps.map((step, index) => (
          <div className={styles.card} key={index}>
            <div className={styles.icon}>{step.icon}</div>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}