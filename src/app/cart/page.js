/* src/app/cart/page.js */
'use client';
import { useCart } from '../../context/CartContext'; // Import Global Cart State
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import Link from 'next/link';
import styles from './cart.module.css';

export default function Cart() {
  
  // Get cart data and functions from the Global Context
  const { cart, removeFromCart, updateQuantity } = useCart(); 

  // Helper function to convert price string (e.g., "1,499") to number (1499)
  const parsePrice = (price) => {
    return Number(String(price).replace(/[^0-9.]/g, ''));
  };

  // Calculate Totals
  const subtotal = cart.reduce((acc, item) => acc + (parsePrice(item.price) * item.quantity), 0);
  const shipping = cart.length > 0 ? 50 : 0; // Flat rate shipping if cart has items
  const total = subtotal + shipping;

  return (
    <main>
      <Header />
      
      {/* Page Banner */}
      <div className={styles.pageBanner}>
        <h1>Shopping Cart</h1>
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link> <span> &gt; </span> Cart
        </div>
      </div>

      <div className={styles.container}>
        {cart.length === 0 ? (
          /* Empty State */
          <div className={styles.emptyState}>
            <h3>Your cart is empty</h3>
            <p>Looks like you haven't added anything to your cart yet.</p>
            <Link href="/" className={styles.continueBtn}>Return to Shop</Link>
          </div>
        ) : (
          /* Cart Content */
          <div className={styles.cartLayout}>
            
            {/* LEFT: Cart Table */}
            <div className={styles.tableSection}>
              <table className={styles.cartTable}>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Subtotal</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item, index) => (
                    // Use composite key because ID isn't unique (variants exist)
                    <tr key={`${item.id}-${item.color}-${item.size}-${index}`}>
                      <td>
                        <div className={styles.productCell}>
                          {/* Handle Image: Check if it's an array (Product Page) or string (Flash Sale) */}
                          <img 
                            src={Array.isArray(item.images) ? item.images[0] : item.image} 
                            alt={item.title || item.name} 
                          />
                          <div>
                            <h4>{item.title || item.name}</h4>
                            <p>Color: {item.color}, Size: {item.size}</p>
                          </div>
                        </div>
                      </td>
                      
                      <td>₹{item.price}</td>
                      
                      <td>
                        <div className={styles.qtyBox}>
                          <button onClick={() => updateQuantity(item.id, item.color, item.size, -1)}>-</button>
                          <span>{item.quantity < 10 ? `0${item.quantity}` : item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.color, item.size, 1)}>+</button>
                        </div>
                      </td>
                      
                      <td className={styles.subtotalCell}>
                        ₹{(parsePrice(item.price) * item.quantity).toLocaleString()}
                      </td>
                      
                      <td>
                        <button 
                          className={styles.removeBtn} 
                          onClick={() => removeFromCart(item.id, item.color, item.size)}
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className={styles.couponRow}>
                <input type="text" placeholder="Coupon Code" />
                <button>Apply Coupon</button>
              </div>
            </div>

            {/* RIGHT: Cart Totals */}
            <div className={styles.totalSection}>
              <h3>Cart Totals</h3>
              <div className={styles.totalRow}>
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className={styles.totalRow}>
                <span>Shipping</span>
                <span>₹{shipping}</span>
              </div>
              <div className={`${styles.totalRow} ${styles.grandTotal}`}>
                <span>Total</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
              
              {/* CONNECTED CHECKOUT BUTTON */}
              <Link href="/checkout">
                <button className={styles.checkoutBtn}>Proceed To Checkout</button>
              </Link>
            </div>

          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}