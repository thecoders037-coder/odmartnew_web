/* src/components/Header/Header.js */
'use client';
import Link from 'next/link';
import { useCart } from '../../context/CartContext'; // Import Global Cart Context
import styles from './Header.module.css';

export default function Header() {
  
  // Get cart data to calculate total items
  const { cart } = useCart();
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className={styles.headerContainer}>
      
      {/* 1. Top Bar */}
      <div className={styles.topBar}>
        <div className={styles.container}>
          <div className={styles.topLinks}>
            <span>About Us</span>
            <span>My Account</span>
            <Link href="/wishlist"><span>Wishlist</span></Link>
            <span>Order Tracking</span>
          </div>
          <div className={styles.topSettings}>
            <span>English ▼</span>
            <span>INR ₹ ▼</span>
          </div>
        </div>
      </div>

      {/* 2. Main Header (Logo & Search) */}
      <div className={styles.mainHeader}>
        <div className={styles.container}>
          {/* Logo */}
          <Link href="/">
            <div className={styles.logo}>
              <div className={styles.logoIcon}>//</div>
              <h1>Odmart</h1>
            </div>
          </Link>

          {/* Search Bar */}
          <div className={styles.searchBar}>
            <select className={styles.catSelect}>
              <option>All Categories</option>
            </select>
            <input type="text" placeholder="Search for products..." />
            <button className={styles.searchBtn}>🔍</button>
          </div>

          {/* User Actions */}
          <div className={styles.actions}>
            {/* Wishlist Icon */}
            <Link href="/wishlist">
              <div className={styles.actionItem}>
                <span className={styles.icon}>❤️</span>
                <span className={styles.badge}>0</span> {/* Can be connected to Wishlist Context later */}
              </div>
            </Link>

            {/* Cart Icon - DYNAMIC COUNT */}
            <Link href="/cart">
              <div className={styles.actionItem}>
                <span className={styles.icon}>🛍️</span>
                <span className={styles.badge}>{totalItems}</span>
              </div>
            </Link>

            {/* Sign In Link */}
            <div className={styles.userProfile}>
              <span>👤</span>
              <div className={styles.userInfo}>
                <small>Hello,</small>
                <Link href="/login">
                  <strong>Sign In</strong>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Navigation Bar */}
      <div className={styles.navBar}>
        <div className={styles.container}>
          
          {/* Category Dropdown Button */}
          <Link href="/categories">
  <div className={styles.categoryBtn}>
    <span>☰ Browse Categories</span>
    <span className={styles.arrow}>▼</span>
  </div>
</Link>

          {/* Navigation Menu */}
          <nav className={styles.navLinks}>
            <Link href="/">Home</Link>
            <Link href="/shop">Shop</Link>
            <Link href="/stores">Stores</Link>
            <Link href="/flash-deals">Flash Deals</Link>
            <Link href="/contact">Contact</Link>
          </nav>

          <div className={styles.hotline}>
             📞 +91 98765 43210
          </div>
        </div>
      </div>

    </header>
  );
}