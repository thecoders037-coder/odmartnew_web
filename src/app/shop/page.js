/* src/app/shop/page.js */
'use client';
import { useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import styles from './shop.module.css';

export default function Shop() {
  
  // Dummy Product Database
  const allProducts = [
    { id: 1, name: "Men's Premium Hoodie", price: 1499, category: "Men", image: "https://placehold.co/300x300/png?text=Hoodie" },
    { id: 2, name: "Women's Western Dress", price: 2999, category: "Women", image: "https://placehold.co/300x300/png?text=Dress" },
    { id: 3, name: "Kids Cotton Combo", price: 999, category: "Kids", image: "https://placehold.co/300x300/png?text=Kids+Set" },
    { id: 4, name: "Noise Smartwatch", price: 2499, category: "Electronics", image: "https://placehold.co/300x300/png?text=Watch" },
    { id: 5, name: "Formal Office Shirt", price: 1299, category: "Men", image: "https://placehold.co/300x300/png?text=Shirt" },
    { id: 6, name: "Running Sneakers", price: 899, category: "Footwear", image: "https://placehold.co/300x300/png?text=Shoes" },
    { id: 7, name: "Leather Handbag", price: 3500, category: "Accessories", image: "https://placehold.co/300x300/png?text=Bag" },
    { id: 8, name: "Denim Jeans", price: 1800, category: "Men", image: "https://placehold.co/300x300/png?text=Jeans" },
  ];

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(5000);

  // Filter Logic
  const filteredProducts = allProducts.filter(product => {
    const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory;
    const priceMatch = product.price <= priceRange;
    return categoryMatch && priceMatch;
  });

  return (
    <main>
      <Header />
      
      {/* Banner */}
      <div className={styles.pageBanner}>
        <h1>Shop All Products</h1>
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link> <span> &gt; </span> Shop
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.layout}>
          
          {/* LEFT SIDEBAR: FILTERS */}
          <aside className={styles.sidebar}>
            
            {/* Category Filter */}
            <div className={styles.filterGroup}>
              <h3>Categories</h3>
              <ul>
                {['All', 'Men', 'Women', 'Kids', 'Electronics', 'Footwear'].map(cat => (
                  <li 
                    key={cat} 
                    className={selectedCategory === cat ? styles.activeCat : ''}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </li>
                ))}
              </ul>
            </div>

            {/* Price Filter */}
            <div className={styles.filterGroup}>
              <h3>Filter by Price</h3>
              <input 
                type="range" 
                min="0" 
                max="5000" 
                value={priceRange} 
                onChange={(e) => setPriceRange(e.target.value)} 
              />
              <p>Max Price: <strong>₹{priceRange}</strong></p>
            </div>

            {/* Banner Ad */}
            <div className={styles.sidebarAd}>
              <img src="https://placehold.co/250x350/png?text=Big+Sale" alt="Ad" />
            </div>
          </aside>

          {/* RIGHT SIDE: PRODUCT GRID */}
          <section className={styles.productArea}>
            
            {/* Toolbar */}
            <div className={styles.toolbar}>
              <p>Showing {filteredProducts.length} results</p>
              <select>
                <option>Default Sorting</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>

            {/* Grid */}
            <div className={styles.grid}>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <Link href={`/product/${product.id}`} key={product.id}>
                    <div className={styles.card}>
                      <div className={styles.imageWrapper}>
                        <img src={product.image} alt={product.name} />
                        <span className={styles.quickView}>View Details</span>
                      </div>
                      <div className={styles.details}>
                        <small>{product.category}</small>
                        <h4>{product.name}</h4>
                        <div className={styles.price}>₹{product.price}</div>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className={styles.noResults}>
                  <h3>No products found under ₹{priceRange}</h3>
                </div>
              )}
            </div>

          </section>

        </div>
      </div>

      <Footer />
    </main>
  );
}