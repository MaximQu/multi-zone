import Link from "next/link";
import styles from "../page.module.css";

export default function CartPage() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section>
          <h1>🛒 Shopping Cart</h1>
          <p>Your cart is currently empty.</p>
        </section>

        <section className={styles.features}>
          <h2>Cart Features</h2>
          <ol>
            <li>Add/remove products from cart</li>
            <li>Persist cart state across navigation</li>
            <li>Integrate with checkout zone</li>
            <li>Real-time price calculation</li>
          </ol>
        </section>

        <nav className={styles.ctas}>
          <Link className="primary" href="/shop">
            Continue Shopping
          </Link>
          <Link className="secondary" href="http://localhost:3000">
            Return to Home
          </Link>
        </nav>
      </main>
    </div>
  );
}
