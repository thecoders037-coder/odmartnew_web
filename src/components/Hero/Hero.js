/* src/components/Hero/Hero.js */
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
  
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "Super Value Deals",
      subtitle: "On all products",
      desc: "Save more with coupons & up to 70% off!",
      img: "https://placehold.co/1200x600/e2e8f0/ffffff?text=Fashion+Sale",
      bg: "#fca5a5"
    },
    {
      id: 2,
      title: "Latest Technology",
      subtitle: "Trending items",
      desc: "Get the best gadgets at the lowest prices.",
      img: "https://placehold.co/1200x600/e2e8f0/ffffff?text=Tech+Sale",
      bg: "#a5f3fc"
    },
    {
      id: 3,
      title: "Home Makeover",
      subtitle: "Furniture & Decor",
      desc: "Upgrade your living space today.",
      img: "https://placehold.co/1200x600/e2e8f0/ffffff?text=Home+Decor",
      bg: "#fde047"
    }
  ];

  // Auto-scroll slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        
        {/* 1. LEFT SIDEBAR - CATEGORIES */}
        <aside className={styles.sidebar}>
          <ul className={styles.categoryList}>
            {/* We map these to keep code clean */}
            {[
              { icon: "👕", name: "Men's Fashion" },
              { icon: "👗", name: "Women's Fashion" },
              { icon: "🧸", name: "Kid's Fashion" },
              { icon: "💻", name: "Electronics" },
              { icon: "🏠", name: "Home & Lifestyle" },
              { icon: "⚽", name: "Sports & Outdoor" },
              { icon: "⌚", name: "Watches & Bags" },
              { icon: "💍", name: "Jewellery" },
            ].map((cat, index) => (
              <li key={index}>
                <Link href="/shop" className={styles.catLink}>
                  <span className={styles.catIcon}>{cat.icon}</span>
                  <span className={styles.catName}>{cat.name}</span>
                  <span className={styles.arrow}>&gt;</span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        {/* 2. CENTER - SLIDER */}
        <div className={styles.sliderWrapper}>
          <div 
            className={styles.sliderTrack}
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {slides.map((slide) => (
              <div 
                key={slide.id} 
                className={styles.slide}
                style={{ backgroundColor: slide.bg }}
              >
                <div className={styles.slideContent}>
                  <h4>{slide.subtitle}</h4>
                  <h1>{slide.title}</h1>
                  <p>{slide.desc}</p>
                  <Link href="/shop">
                    <button className={styles.shopBtn}>Shop Now</button>
                  </Link>
                </div>
                <img src={slide.img} alt="Slide" className={styles.slideImg} />
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className={styles.dots}>
            {slides.map((_, idx) => (
              <div 
                key={idx} 
                className={`${styles.dot} ${currentSlide === idx ? styles.activeDot : ''}`}
                onClick={() => setCurrentSlide(idx)}
              ></div>
            ))}
          </div>
        </div>

        {/* 3. RIGHT - PROMO BANNERS */}
        <div className={styles.rightBanners}>
          <div className={styles.miniBanner} style={{background: '#dbeafe'}}>
            <div className={styles.miniText}>
              <h4>New Arrivals</h4>
              <p>Summer Collection</p>
              <Link href="/shop" className={styles.miniLink}>Shop Now &rarr;</Link>
            </div>
            <img src="https://placehold.co/150x150/png?text=New" alt="New" />
          </div>
          
          <div className={styles.miniBanner} style={{background: '#fae8ff'}}>
            <div className={styles.miniText}>
              <h4>Top Rated</h4>
              <p>Gadgets & Gears</p>
              <Link href="/shop" className={styles.miniLink}>Shop Now &rarr;</Link>
            </div>
            <img src="https://placehold.co/150x150/png?text=Top" alt="Top" />
          </div>
        </div>

      </div>
    </section>
  );
}