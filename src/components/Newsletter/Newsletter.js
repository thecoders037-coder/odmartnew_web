/* src/components/Newsletter/Newsletter.js */
import styles from './Newsletter.module.css';

export default function Newsletter() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.text}>
            <h2>Get Upto <span className={styles.highlight}>70% Off</span> Discount Coupon</h2>
            <p>By Subscribing To Our Newsletter</p>
          </div>
          
          <div className={styles.form}>
            <input type="email" placeholder="Enter your email address..." />
            <button>Subscribe</button>
          </div>
        </div>
      </div>
    </section>
  );
}