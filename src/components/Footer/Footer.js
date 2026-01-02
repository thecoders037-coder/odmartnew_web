/* src/components/Footer/Footer.js */
import Link from 'next/link'; // Import Link
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        
        {/* Column 1: Brand Info */}
        <div className={styles.col}>
          <div className={styles.logo}>
             <div className={styles.logoIcon}>//</div>
             <h2>Odmart</h2>
          </div>
          <p className={styles.desc}>
            Odmart is India's leading online shopping platform. 
            Quality products, fast delivery, and secure payments.
          </p>
          <div className={styles.socials}>
            <span>FB</span>
            <span>TW</span>
            <span>IG</span>
            <span>YT</span>
          </div>
        </div>

        {/* Column 2: Company */}
        <div className={styles.col}>
          <h3>Company</h3>
          <ul>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/careers">Careers</Link></li>
            <li><Link href="/stores">Store Locations</Link></li>
            <li><Link href="/blog">Our Blog</Link></li>
            <li><Link href="/reviews">Reviews</Link></li>
          </ul>
        </div>

        {/* Column 3: Shop */}
        <div className={styles.col}>
          <h3>Shop</h3>
          <ul>
            <li><Link href="/category/games">Game & Video</Link></li>
            <li><Link href="/category/phones">Phone & Tablets</Link></li>
            <li><Link href="/category/computers">Computers</Link></li>
            <li><Link href="/category/watches">Sport Watches</Link></li>
            <li><Link href="/flash-deals">Discounts</Link></li>
          </ul>
        </div>

        {/* Column 4: Support */}
        <div className={styles.col}>
          <h3>Support</h3>
          <ul>
            <li><Link href="/faq">FAQ</Link></li>
            <li><Link href="/reviews">Reviews</Link></li>
            <li><Link href="/contact">Contact Us</Link></li> {/* Linked */}
            <li><Link href="/shipping">Shipping</Link></li>
            <li><Link href="/returns">Returns</Link></li>
          </ul>
        </div>

        {/* Column 5: Contact Info */}
        <div className={styles.col}>
          <h3>Contact Us</h3>
          <ul className={styles.contactInfo}>
            <li>
              <span>📍</span>
              37, MG Road, Bengaluru, Karnataka, India - 560001
            </li>
            <li>
              <span>📞</span>
              +91 98765 43210
            </li>
            <li>
              <span>✉️</span>
              support@odmart.in
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Copyright Bar */}
      <div className={styles.bottomBar}>
        <p>© 2025 Odmart. All Rights Reserved.</p>
        <div className={styles.payments}>
          <span>Visa</span> • <span>MasterCard</span> • <span>UPI</span> • <span>RuPay</span>
        </div>
      </div>
    </footer>
  );
}