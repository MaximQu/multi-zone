import Link from "next/link";
import styles from "../page.module.css";

const docContent: Record<string, { title: string; content: string[] }> = {
  "getting-started": {
    title: "Getting Started",
    content: [
      "Welcome to the multi-zone Next.js documentation!",
      "Multi-zone allows you to split your Next.js application into multiple independent apps that work together seamlessly.",
      "Each zone can be developed, deployed, and scaled independently while appearing as a single application to users.",
    ],
  },
  "architecture": {
    title: "Architecture Overview",
    content: [
      "The multi-zone architecture consists of a primary zone (home) that acts as the routing hub.",
      "Sub-zones like blog, shop, docs, and dashboard are configured with basePath and integrated via rewrites.",
      "This enables independent teams to work on different parts of the application without conflicts.",
    ],
  },
  "deployment": {
    title: "Deployment Guide",
    content: [
      "Each zone can be deployed independently to Vercel, AWS, or any hosting platform.",
      "Configure environment variables for each zone's URLs in production.",
      "Use rewrites in the home zone to proxy requests to the correct zone.",
    ],
  },
  "api-reference": {
    title: "API Reference",
    content: [
      "This section would contain complete API documentation.",
      "Document all endpoints, types, and interfaces used across zones.",
      "Include examples and best practices for API integration.",
    ],
  },
};

export default async function DocPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = docContent[slug];

  if (!doc) {
    return (
      <div className={styles.page}>
        <main className={styles.main}>
          <h1>Documentation Not Found</h1>
          <Link href="/">Back to Docs</Link>
        </main>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section>
          <h1>{doc.title}</h1>
          {doc.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </section>

        <nav className={styles.ctas}>
          <Link className="primary" href="/">
            Back to Docs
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
  return Object.keys(docContent).map((slug) => ({
    slug,
  }));
}
