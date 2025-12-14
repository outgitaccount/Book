import clsx from "clsx";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import HomepageFeatures from "@site/src/components/HomepageFeatures";

import styles from "./index.module.css";

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <header className={styles.heroSection}>
      <div className={styles.heroInner}>
        <h1 className={styles.heroTitle}>{siteConfig.title}</h1>
        <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>

        <div className={styles.buttonRow}>
          <Link className={styles.primaryBtn} to="/docs/intro">
            Start Learning →
          </Link>

          <Link className={styles.secondaryBtn} to="https://github.com">
            GitHub
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout title={siteConfig.title} description="AI & Robotics Education">
      <HomepageHeader />

      <main className={styles.mainSection}>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
