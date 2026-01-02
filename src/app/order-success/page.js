/* src/app/order-success/page.js */
import Link from 'next/link';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import styles from './success.module.css';

export default function OrderSuccess() {
  // Generate a random Order ID for realism
  const orderId = Math.floor(100000 + Math.random() * 900000);

  return (
    <main>
      <Header />
      
      <div className={styles.container}>
        <div className={styles.card}>
          {/* Animated Checkmark Circle */}
          <div className={styles.iconCircle}>
            <span className={styles.checkmark}>✓</span>
          </div>
          
          <h1 className={styles.title}>Thank You!</h1>
          <h2 className={styles.subtitle}>Your Order Is Confirmed</h2>
          
          <p className={styles.text}>
            We have received your order <strong>#ODM-{orderId}</strong> and have sent a confirmation email to your inbox.
          </p>
          
          <div className={styles.orderInfo}>
            <p>Expected Delivery:</p>
            <strong>3 - 5 Business Days</strong>
          </div>

          <div className={styles.actions}>
            <Link href="/">
              <button className={styles.homeBtn}>Return to Home</button>
            </Link>
            <Link href="/shop">
              <button className={styles.shopBtn}>Continue Shopping</button>
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}