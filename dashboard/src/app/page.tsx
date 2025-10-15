import Link from "next/link";
import styles from "./page.module.css";

const stats = [
  { label: "Total Users", value: "12,453", change: "+12%" },
  { label: "Revenue", value: "$45,231", change: "+8%" },
  { label: "Active Sessions", value: "3,210", change: "+23%" },
  { label: "Conversion Rate", value: "3.24%", change: "-2%" },
];

const dashboardSections = [
  { id: "analytics", title: "Analytics", icon: "📊" },
  { id: "users", title: "User Management", icon: "👥" },
  { id: "settings", title: "Settings", icon: "⚙️" },
  { id: "reports", title: "Reports", icon: "📈" },
];

export default function DashboardPage() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section>
          <h1>📊 Admin Dashboard</h1>
          <p>
            Centralized management interface for the multi-zone application.
            This zone demonstrates protected routes and administrative functionality.
          </p>
        </section>

        <section className={styles.statsSection}>
          <h2>Overview</h2>
          <div className={styles.statsGrid}>
            {stats.map((stat) => (
              <div key={stat.label} className={styles.statCard}>
                <p className={styles.statLabel}>{stat.label}</p>
                <p className={styles.statValue}>{stat.value}</p>
                <p className={stat.change.startsWith('+') ? styles.statChangePositive : styles.statChangeNegative}>
                  {stat.change}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.sectionsArea}>
          <h2>Dashboard Sections</h2>
          <div className={styles.sectionGrid}>
            {dashboardSections.map((section) => (
              <Link
                key={section.id}
                href={`/${section.id}`}
                className={styles.sectionCard}
              >
                <span className={styles.sectionIcon}>{section.icon}</span>
                <h3>{section.title}</h3>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.features}>
          <h2>Dashboard Zone Features</h2>
          <ol>
            <li>Protected routes via middleware authentication</li>
            <li>Real-time analytics and metrics</li>
            <li>User and content management</li>
            <li>Independent deployment with <code>/dashboard</code> basePath</li>
            <li>Role-based access control (RBAC)</li>
          </ol>
        </section>

        <nav className={styles.ctas}>
          <Link className="primary" href="http://localhost:3000">
            Return to Home
          </Link>
          <Link className="secondary" href="/settings">
            Settings
          </Link>
        </nav>
      </main>
    </div>
  );
}
