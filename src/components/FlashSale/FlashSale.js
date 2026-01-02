/* src/components/FlashSale/FlashSale.js */
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link'; // Make sure this is imported
import styles from './FlashSale.module.css';

export default function FlashSale() {
  // ... (Keep the existing Timer Logic & Data exactly as it was) ...
  // Re-pasting the Timer logic for clarity if you need it, otherwise keep your existing code up to the 'return'

  // --- Timer Logic (Keep existing) ---
  const calculateTimeLeft = () => {
     const difference = +new Date("2025-12-31") - +new Date();
     let timeLeft = {};
     if (difference > 0) {
       timeLeft = {
         days: Math.floor(difference / (1000 * 60 * 60 * 24)),
         hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
         minutes: Math.floor((difference / 1000 / 60) % 60),
         seconds: Math.floor((difference / 1000) % 60),
       };
     }
     return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const products = [
     // ... (Keep your existing products array) ...
     {
      id: 1,
      name: "Men's Ethnic Kurta Set",
      price: "1,299",
      oldPrice: "2,499",
      discount: "-48%",
      image: "https://placehold.co/400x400/png?text=Kurta+Set",
      badge: "Hot"
    },
    {
      id: 2,
      name: "Noise ColorFit Pulse 3",
      price: "1,499",
      oldPrice: "4,999",
      discount: "-70%",
      image: "https://placehold.co/400x400/png?text=Smartwatch",
      badge: "Best Seller"
    },
    {
      id: 3,
      name: "Kanjivaram Silk Saree",
      price: "2,450",
      oldPrice: "5,999",
      discount: "-59%",
      image: "https://placehold.co/400x400/png?text=Silk+Saree",
      badge: "New"
    },
    {
      id: 4,
      name: "Asian Running Shoes",
      price: "699",
      oldPrice: "999",
      discount: "-30%",
      image: "https://placehold.co/400x400/png?text=Running+Shoes",
      badge: ""
    }
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        
        {/* Header (Keep existing) */}
        <div className={styles.header}>
          <h2 className={styles.title}>
            Flash <span className="highlight-text">Sale</span>
          </h2>
          {/* ... Timer code ... */}
          <div className={styles.timerWrapper}>
             {/* ... (Keep timer boxes) ... */}
             <div className={styles.timerBox}><span className={styles.timeVal}>{timeLeft.days}</span>Days</div>
             <div className={styles.timerBox}><span className={styles.timeVal}>{timeLeft.hours}</span>Hours</div>
             <div className={styles.timerBox}><span className={styles.timeVal}>{timeLeft.minutes}</span>Mins</div>
             <div className={styles.timerBox}><span className={styles.timeVal}>{timeLeft.seconds}</span>Secs</div>
          </div>
          <Link href="/flash-deals" className={styles.viewAll}>View All Offers &rarr;</Link>
        </div>

        {/* Product Grid - UPDATED WITH LINKS */}
        <div className={styles.grid}>
          {products.map((product) => (
            <div key={product.id} className={styles.card}>
              
              {/* Badges */}
              <span className={styles.discountBadge}>{product.discount}</span>
              {product.badge && <span className={styles.statusBadge}>{product.badge}</span>}
              
              {/* LINK ADDED HERE: Wraps Image and Name */}
              <Link href={`/product/${product.id}`}>
                <div className={styles.imageContainer}>
                  <img src={product.image} alt={product.name} />
                </div>
              </Link>

              <div className={styles.details}>
                <Link href={`/product/${product.id}`}>
                   <h3 className={styles.productName}>{product.name}</h3>
                </Link>
                
                <div className={styles.rating}>★★★★☆ <span className={styles.reviews}>(45)</span></div>
                
                <div className={styles.priceRow}>
                  <span className={styles.price}>₹{product.price}</span>
                  <span className={styles.oldPrice}>₹{product.oldPrice}</span>
                </div>
                
                <button className={styles.addBtn}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}