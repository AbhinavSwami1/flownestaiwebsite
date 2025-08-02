import styles from '../styles/ServicesGrid.module.css';
import { FaCloud, FaDatabase, FaChartBar, FaRobot, FaShieldAlt, FaTools } from 'react-icons/fa';

const services = [
  {
    icon: FaDatabase,
    title: "SQL Performance Tuning",
    desc: "Boost database speed and query efficiency with expert tuning.",
  },
  {
    icon: FaCloud,
    title: "Cloud Migration",
    desc: "Seamlessly move your infra to AWS, Azure, or GCP with zero downtime.",
  },
  {
    icon: FaChartBar,
    title: "BI Dashboards",
    desc: "Get stunning Power BI & custom reports that drive smart decisions.",
  },
  {
    icon: FaRobot,
    title: "Automation Workflows",
    desc: "Automate boring repetitive tasks using AI-powered workflows.",
  },
  {
    icon: FaShieldAlt,
    title: "Security & Compliance",
    desc: "Secure your systems with audits, compliance checks and best practices.",
  },
  {
    icon: FaTools,
    title: "Managed DBA Services",
    desc: "24×7 DBA support, backup, recovery & monitoring with peace of mind.",
  },
];

export default function ServicesGrid() {
  return (
    <section className={styles.servicesSection}>
      <h2 className={styles.heading}>Our AI-Driven Services</h2>
      <div className={styles.grid}>
        {services.map((service, idx) => (
          <div className={styles.card} key={idx}>
            <div className={styles.icon}>
              <service.icon /> {/* ✅ This is the fix */}
            </div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
