import Link from "next/link";
import styles from "./page.module.css";

const recentPosts = [
  { id: 1, title: "Getting Started with Multi-Zone", date: "2024-01-15" },
  { id: 2, title: "Advanced Routing Techniques", date: "2024-01-10" },
  { id: 3, title: "Deploying Multi-Zone Apps", date: "2024-01-05" },
];

export default function BlogPage() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section>
          <h1>📝 Multi-zone Blog</h1>
          <p>
            This microfrontend publishes editorial content while delegating navigation and
            shared services to the home zone.
          </p>
        </section>

        <section className={styles.posts}>
          <h2>Recent Posts</h2>
          {recentPosts.map((post) => (
            <div key={post.id} className={styles.postCard}>
              <h3>{post.title}</h3>
              <p className={styles.date}>{post.date}</p>
            </div>
          ))}
        </section>

        <section className={styles.features}>
          <h2>Blog Zone Features</h2>
          <ol>
            <li>Served from its own Next.js deployment with <code>basePath</code> <code>/blog</code></li>
            <li>Assets resolve relative to <code>/blog</code> for standalone hosting</li>
            <li>Independent content management system</li>
            <li>Can be deployed separately from other zones</li>
          </ol>
        </section>

        <nav className={styles.ctas}>
          <Link className="primary" href="http://localhost:3000">
            Return to Home
          </Link>
          <Link className="secondary" href="http://localhost:3000/shop">
            Visit Shop
          </Link>
          <Link className="secondary" href="http://localhost:3000/docs">
            View Docs
          </Link>
        </nav>
      </main>
    </div>
  );
}
