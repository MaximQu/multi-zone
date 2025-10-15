import Link from "next/link";
import styles from "./page.module.css";

const products = [
  { id: 1, name: "Premium Headphones", price: "$299" },
  { id: 2, name: "Smart Watch", price: "$399" },
  { id: 3, name: "Wireless Keyboard", price: "$149" },
  { id: 4, name: "4K Monitor", price: "$599" },
];

export default function ShopPage() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section>
          <h1>🛍️ Multi-zone Shop</h1>
          <p>
            This zone demonstrates an independent e-commerce microfrontend
            running as part of a multi-zone architecture.
          </p>
        </section>

        <section className={styles.products}>
          <h2>Featured Products</h2>
          <div className={styles.productGrid}>
            {products.map((product) => (
              <div key={product.id} className={styles.productCard}>
                <h3>{product.name}</h3>
                <p className={styles.price}>{product.price}</p>
                <Link href={`/shop/products/${product.id}`} className={styles.viewButton}>
                  View Details
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.features}>
          <h2>Shop Zone Features</h2>
          <ol>
            <li>Independent deployment with basePath <code>/shop</code></li>
            <li>Product catalog with routing to detail pages</li>
            <li>Can maintain its own state and cart functionality</li>
            <li>Shares navigation context via home zone</li>
          </ol>
        </section>

        <nav className={styles.ctas}>
          <Link className="primary" href="http://localhost:3000">
            Return to Home
          </Link>
          <Link className="secondary" href="/shop/cart">
            View Cart
          </Link>
        </nav>
      </main>
    </div>
  );
}
