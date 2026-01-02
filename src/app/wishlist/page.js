/* src/app/wishlist/page.js */
'use client';
import { useState } from 'react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import Link from 'next/link';
import styles from './wishlist.module.css';

export default function Wishlist() {
  
  // Dummy Wishlist Data
  const [items, setItems] = useState([
    {
      id: 1,
      name: "Full Sleeve Hoodie Jacket",
      price: 1499,
      image: "https://placehold.co/150x150/png?text=Hoodie",
      color: "Orange",
      size: "M (Medium)",
      stock: true
    },
    {
      id: 2,
      name: "Denim 2 Quarter Pant",
      price: 999,
      image: "https://placehold.co/150x150/png?text=Denim",
      color: "Blue",
      size: "L (Large)",
      stock: true
    }
  ]);

  // Remove Item Function
  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <main>
      <Header />
      
      {/* 1. Page Banner */}
      <div className={styles.pageBanner}>
        <h1>Wishlist</h1>
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link> <span> &gt; </span> Wishlist
        </div>
      </div>

      {/* 2. Wishlist Table */}
      <div className={styles.container}>
        {items.length === 0 ? (
          <div className={styles.emptyState}>
            <h3>Your wishlist is empty!</h3>
            <Link href="/shop" className={styles.continueBtn}>Continue Shopping</Link>
          </div>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.wishlistTable}>
              <thead>
                <tr>
                  <th>Product Image</th>
                  <th>Product Details</th>
                  <th>Unit Price</th>
                  <th>Quantity</th>
                  <th>Add To Cart</th>
                  <th>Remove</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    {/* Image */}
                    <td>
                      <div className={styles.imgBox}>
                        <img src={item.image} alt={item.name} />
                      </div>
                    </td>

                    {/* Details */}
                    <td>
                      <div className={styles.details}>
                        <h4>{item.name}</h4>
                        <p>Color: <span>{item.color}</span></p>
                        <p>Size: <span>{item.size}</span></p>
                      </div>
                    </td>

                    {/* Price */}
                    <td>
                      <span className={styles.price}>₹{item.price}.00</span>
                    </td>

                    {/* Quantity (Matches Screenshot) */}
                    <td>
                      <div className={styles.qtyBox}>
                        <button>-</button>
                        <span>01</span>
                        <button>+</button>
                      </div>
                    </td>

                    {/* Add Button */}
                    <td>
                      <button className={styles.addBtn}>Add To Cart</button>
                    </td>

                    {/* Remove Button */}
                    <td>
                      <button 
                        className={styles.removeBtn}
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}