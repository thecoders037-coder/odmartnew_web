/* src/app/checkout/page.js */
'use client';
import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useRouter } from 'next/navigation'; // <--- Import Router
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import Link from 'next/link';
import styles from './checkout.module.css';

export default function Checkout() {
  
  const { cart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const router = useRouter(); // <--- Initialize Router

  // Calculate Totals
  const subtotal = cart.reduce((acc, item) => acc + (Number(String(item.price).replace(/,/g, '')) * item.quantity), 0);
  const shipping = 50;
  const total = subtotal + shipping;

  // Handle Order Placement
  const handlePlaceOrder = (e) => {
    e.preventDefault(); // Prevent page reload
    // In a real app, you would send data to backend here
    
    // Simulate processing delay, then redirect
    alert("Processing your order...");
    setTimeout(() => {
      router.push('/order-success'); // <--- Redirect to Success Page
    }, 1000);
  };

  return (
    <main>
      <Header />
      
      <div className={styles.pageBanner}>
        <h1>Checkout</h1>
        <div className={styles.breadcrumb}>
          <Link href="/cart">Cart</Link> <span> &gt; </span> Checkout
        </div>
      </div>

      <div className={styles.container}>
        {/* ADD onSubmit handler here */}
        <form className={styles.checkoutGrid} onSubmit={handlePlaceOrder}>
          
          {/* LEFT COLUMN: Billing Details */}
          <div className={styles.billingSection}>
            <h3>Billing Details</h3>
            
            {/* ... (Keep all inputs exactly the same as before) ... */}
            <div className={styles.row}>
              <div className={styles.inputGroup}>
                <label>First Name <span className={styles.red}>*</span></label>
                <input type="text" placeholder="John" required />
              </div>
              <div className={styles.inputGroup}>
                <label>Last Name <span className={styles.red}>*</span></label>
                <input type="text" placeholder="Doe" required />
              </div>
            </div>

            <div className={styles.inputGroup}>
                <label>Country / Region <span className={styles.red}>*</span></label>
                <select><option>India</option></select>
            </div>
             
             <div className={styles.inputGroup}>
              <label>Street Address <span className={styles.red}>*</span></label>
              <input type="text" placeholder="House number" required />
            </div>

            <div className={styles.inputGroup}>
              <label>Town / City <span className={styles.red}>*</span></label>
              <input type="text" required />
            </div>

            <div className={styles.inputGroup}>
              <label>Phone <span className={styles.red}>*</span></label>
              <input type="tel" placeholder="+91" required />
            </div>

             <div className={styles.inputGroup}>
              <label>Email Address <span className={styles.red}>*</span></label>
              <input type="email" required />
            </div>
            {/* ... (End inputs) ... */}

          </div>

          {/* RIGHT COLUMN: Order Summary */}
          <div className={styles.orderSection}>
            <div className={styles.orderBox}>
              <h3>Your Order</h3>
              
              <div className={styles.orderHeader}>
                <span>Product</span>
                <span>Subtotal</span>
              </div>

              <div className={styles.productList}>
                {cart.map((item, idx) => (
                  <div key={idx} className={styles.productRow}>
                    <span>{item.title || item.name} <strong>× {item.quantity}</strong></span>
                    <span>₹{(Number(String(item.price).replace(/,/g, '')) * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className={styles.summaryRow}>
                <span>Subtotal</span>
                <strong>₹{subtotal.toLocaleString()}</strong>
              </div>
              <div className={styles.summaryRow}>
                <span>Shipping</span>
                <strong>₹{shipping}</strong>
              </div>
              <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                <span>Total</span>
                <span className={styles.totalAmount}>₹{total.toLocaleString()}</span>
              </div>

              {/* Payment Methods */}
              <div className={styles.paymentMethods}>
                 <div className={styles.paymentOption}>
                  <input type="radio" name="payment" id="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                  <label htmlFor="cod">Cash on Delivery</label>
                </div>
                <div className={styles.paymentOption}>
                  <input type="radio" name="payment" id="upi" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} />
                  <label htmlFor="upi">UPI / PhonePe</label>
                </div>
              </div>

              <p className={styles.privacyText}>
                Your personal data will be used to process your order.
              </p>

              {/* CHANGE BUTTON TYPE TO SUBMIT */}
              <button type="submit" className={styles.placeOrderBtn}>Place Order</button>
            </div>
          </div>

        </form>
      </div>

      <Footer />
    </main>
  );
}