import Heading from "@theme/Heading";
import styles from "./styles.module.css";

const FeatureList = [
  {
    title: "Easy to Use",
    icon: "⚡",
    description:
      "Docusaurus is designed to help you get your documentation up and running quickly.",
  },
  {
    title: "Focus on What Matters",
    icon: "🎯",
    description:
      "Spend more time writing content while the system handles structure and tooling.",
  },
  {
    title: "Powered by React",
    icon: "⚛️",
    description:
      "Fully customizable because everything is built with React components.",
  },
];

function Feature({ icon, title, description }) {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>{icon}</div>

      <div className={styles.cardContent}>
        <Heading as="h3" className={styles.cardTitle}>
          {title}
        </Heading>

        <p className={styles.cardDescription}>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className={styles.fullWidth}>
        <div className={styles.grid}>
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
