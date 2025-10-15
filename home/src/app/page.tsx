import Link from "next/link";
import styles from "./page.module.css";

const zones = [
  {
    name: "Blog",
    href: "/blog",
    icon: "📝",
    description: "Content publishing and articles",
    color: "#0070f3",
  },
  {
    name: "Shop",
    href: "/shop",
    icon: "🛍️",
    description: "E-commerce and products",
    color: "#7928ca",
  },
  {
    name: "Docs",
    href: "/docs",
    icon: "📚",
    description: "Technical documentation",
    color: "#ff0080",
  },
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: "📊",
    description: "Admin panel and analytics",
    color: "#f5a623",
  },
];

export default function HomePage() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero}>
          <h1>🏠 Next.js Multi-Zone</h1>
          <p className={styles.subtitle}>
            A comprehensive example of multi-zone architecture with 5 independent
            Next.js applications working as one.
          </p>
        </section>

        <section className={styles.zonesSection}>
          <h2>Available Zones</h2>
          <div className={styles.zoneGrid}>
            {zones.map((zone) => (
              <Link
                key={zone.name}
                href={zone.href}
                className={styles.zoneCard}
                style={{ borderColor: zone.color }}
              >
                <span className={styles.zoneIcon}>{zone.icon}</span>
                <h3>{zone.name}</h3>
                <p>{zone.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.features}>
          <h2>Architecture Features</h2>
          <ol>
            <li>
              <strong>Home Zone</strong> - Primary routing hub with middleware for
              authentication and analytics
            </li>
            <li>
              <strong>Independent Deployments</strong> - Each zone can be deployed
              and scaled separately
            </li>
            <li>
              <strong>Seamless Navigation</strong> - Rewrites make all zones appear as
              one application
            </li>
            <li>
              <strong>Monorepo Setup</strong> - Unified dependency management with npm
              workspaces
            </li>
            <li>
              <strong>TypeScript</strong> - Full type safety across all zones
            </li>
          </ol>
        </section>

        <section className={styles.quickStart}>
          <h2>Quick Start</h2>
          <pre>
            <code>
              npm install{"\n"}
              npm run dev
            </code>
          </pre>
          <p>Access all zones through http://localhost:3000</p>
        </section>
      </main>
    </div>
  );
}
