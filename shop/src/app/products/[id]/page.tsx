import Link from "next/link";
import styles from "../../page.module.css";

const productDetails: Record<string, { name: string; price: string; description: string }> = {
  "1": {
    name: "Premium Headphones",
    price: "$299",
    description: "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
  },
  "2": {
    name: "Smart Watch",
    price: "$399",
    description: "Advanced fitness tracking, heart rate monitoring, and smartphone notifications.",
  },
  "3": {
    name: "Wireless Keyboard",
    price: "$149",
    description: "Mechanical keyboard with RGB lighting and ultra-low latency wireless connection.",
  },
  "4": {
    name: "4K Monitor",
    price: "$599",
    description: "27-inch 4K display with HDR support and 144Hz refresh rate for gaming and productivity.",
  },
};

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = productDetails[id];

  if (!product) {
    return (
      <div className={styles.page}>
        <main className={styles.main}>
          <h1>Product Not Found</h1>
          <Link href="/shop">Back to Shop</Link>
        </main>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section>
          <h1>{product.name}</h1>
          <p className={styles.price}>{product.price}</p>
          <p>{product.description}</p>
        </section>

        <nav className={styles.ctas}>
          <Link className="primary" href="/shop">
            Back to Shop
          </Link>
          <button className="secondary">Add to Cart</button>
        </nav>
      </main>
    </div>
  );
}

export async function generateStaticParams() {
  return Object.keys(productDetails).map((id) => ({
    id,
  }));
}
