import Link from "next/link";
import styles from "../page.module.css";

const sectionContent: Record<string, { title: string; description: string; content: string[] }> = {
  analytics: {
    title: "📊 Analytics",
    description: "View detailed analytics and insights about your application",
    content: [
      "Real-time visitor tracking",
      "Conversion funnel analysis",
      "Custom event tracking",
      "A/B test results",
    ],
  },
  users: {
    title: "👥 User Management",
    description: "Manage users, roles, and permissions",
    content: [
      "View all registered users",
      "Manage user roles and permissions",
      "User activity logs",
      "Ban or suspend users",
    ],
  },
  settings: {
    title: "⚙️ Settings",
    description: "Configure application settings and preferences",
    content: [
      "General application settings",
      "API configuration",
      "Email templates",
      "Security settings",
    ],
  },
  reports: {
    title: "📈 Reports",
    description: "Generate and view comprehensive reports",
    content: [
      "Monthly revenue reports",
      "User engagement reports",
      "Performance metrics",
      "Export data to CSV/PDF",
    ],
  },
};

export default async function DashboardSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const content = sectionContent[section];

  if (!content) {
    return (
      <div className={styles.page}>
        <main className={styles.main}>
          <h1>Section Not Found</h1>
          <Link href="/">Back to Dashboard</Link>
        </main>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section>
          <h1>{content.title}</h1>
          <p>{content.description}</p>
        </section>

        <section className={styles.contentList}>
          <h2>Available Features</h2>
          <ul>
            {content.content.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>

        <nav className={styles.ctas}>
          <Link className="primary" href="/">
            Back to Dashboard
          </Link>
          <Link className="secondary" href="http://localhost:3000">
            Home
          </Link>
        </nav>
      </main>
    </div>
  );
}

export async function generateStaticParams() {
  return Object.keys(sectionContent).map((section) => ({
    section,
  }));
}
