/* src/app/flash-deals/page.js */
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import styles from './flash.module.css';

export default function FlashDeals() {
  // Timer Logic
  const calculateTimeLeft = () => {
    const difference = +new Date("2025-12-31") - +new Date();
    let timeLeft = {};
    if (difference > 0) {
      timeLeft = {
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const deals = [
    { id: 1, name: "Noise ColorFit Pro", price: 1499, oldPrice: 4999, discount: "-70%", image: "https://placehold.co/300x300/png?text=Watch" },
    { id: 2, name: "Wireless Earbuds", price: 899, oldPrice: 2999, discount: "-65%", image: "https://placehold.co/300x300/png?text=Earbuds" },
    { id: 3, name: "Running Shoes", price: 699, oldPrice: 1599, discount: "-50%", image: "https://placehold.co/300x300/png?text=Shoes" },
    { id: 4, name: "Travel Backpack", price: 999, oldPrice: 2499, discount: "-60%", image: "https://placehold.co/300x300/png?text=Bag" },
    { id: 5, name: "Gaming Mouse", price: 499, oldPrice: 1299, discount: "-62%", image: "https://placehold.co/300x300/png?text=Mouse" },
    { id: 6, name: "Cotton Kurta", price: 599, oldPrice: 1499, discount: "-58%", image: "https://placehold.co/300x300/png?text=Kurta" },
  ];

  return (
    <main>
      <Header />
      
      {/* Timer Banner */}
      <div className={styles.timerBanner}>
        <h2>Hurry! Deals End In:</h2>
        <div className={styles.timer}>
          <div className={styles.box}><span>{timeLeft.hours}</span>Hrs</div>
          <div className={styles.colon}>:</div>
          <div className={styles.box}><span>{timeLeft.minutes}</span>Mins</div>
          <div className={styles.colon}>:</div>
          <div className={styles.box}><span>{timeLeft.seconds}</span>Secs</div>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.grid}>
          {deals.map((item) => (
            <Link href={`/product/${item.id}`} key={item.id}>
              <div className={styles.card}>
                <span className={styles.badge}>{item.discount}</span>
                <div className={styles.imgBox}>
                  <img src={item.image} alt={item.name} />
                </div>
                <div className={styles.details}>
                  <h3>{item.name}</h3>
                  <div className={styles.prices}>
                    <span className={styles.price}>₹{item.price}</span>
                    <span className={styles.oldPrice}>₹{item.oldPrice}</span>
                  </div>
                  <div className={styles.bar}>
                    <div className={styles.fill} style={{width: '80%'}}></div>
                  </div>
                  <p className={styles.stock}>Available: <strong>20</strong> Sold: <strong>80</strong></p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}