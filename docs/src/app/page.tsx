import Link from "next/link";
import styles from "./page.module.css";

const docSections = [
  { id: "getting-started", title: "Getting Started", description: "Learn the basics of multi-zone setup" },
  { id: "architecture", title: "Architecture", description: "Understand the multi-zone architecture" },
  { id: "deployment", title: "Deployment", description: "Deploy your multi-zone application" },
  { id: "api-reference", title: "API Reference", description: "Complete API documentation" },
];

export default function DocsPage() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section>
          <h1>📚 Documentation Zone</h1>
          <p>
            Comprehensive documentation for the multi-zone Next.js architecture.
            This zone demonstrates how to serve technical documentation independently.
          </p>
        </section>

        <section className={styles.docSections}>
          <h2>Documentation Sections</h2>
          <div className={styles.docGrid}>
            {docSections.map((section) => (
              <Link
                key={section.id}
                href={`/${section.id}`}
                className={styles.docCard}
              >
                <h3>{section.title}</h3>
                <p>{section.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.features}>
          <h2>Docs Zone Features</h2>
          <ol>
            <li>Independent documentation deployment with <code>/docs</code> basePath</li>
            <li>Versioned documentation support</li>
            <li>Search functionality (can be added)</li>
            <li>Markdown/MDX content rendering</li>
            <li>API reference generation</li>
          </ol>
        </section>

        <nav className={styles.ctas}>
          <Link className="primary" href="http://localhost:3000">
            Return to Home
          </Link>
          <Link className="secondary" href="/getting-started">
            Quick Start Guide
          </Link>
        </nav>
      </main>
    </div>
  );
}
