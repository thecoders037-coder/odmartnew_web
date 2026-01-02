/* src/components/ProductTabs/ProductTabs.js */
'use client';
import { useState } from 'react';
import styles from './ProductTabs.module.css';

export default function ProductTabs() {
  const [activeTab, setActiveTab] = useState('desc');

  return (
    <section className={styles.tabsSection}>
      {/* Tab Headers */}
      <div className={styles.tabHeader}>
        <button 
          className={activeTab === 'desc' ? styles.active : ''} 
          onClick={() => setActiveTab('desc')}
        >
          Description
        </button>
        <button 
          className={activeTab === 'info' ? styles.active : ''} 
          onClick={() => setActiveTab('info')}
        >
          Additional Info
        </button>
        <button 
          className={activeTab === 'reviews' ? styles.active : ''} 
          onClick={() => setActiveTab('reviews')}
        >
          Reviews (93)
        </button>
      </div>

      {/* Tab Content */}
      <div className={styles.tabContent}>
        
        {/* Description Tab */}
        {activeTab === 'desc' && (
          <div className={styles.contentBox}>
            <h3>Product Description</h3>
            <p>
              Uninhibited carnally hired played in whimpered dear gorilla koala depending and much yikes off far quetzal goodness and from for grimaced goodness unaccountably and meadowlark near unblushingly crucial scallop tightly neurotic hungrily some and dear furiously this apart.
            </p>
            <ul className={styles.featureList}>
              <li>Organic raw pecans, organic raw cashews.</li>
              <li>This butter was produced using a LTG (Low Temperature Grinding) process.</li>
              <li>Made in machinery that processes tree nuts but does not process peanuts, gluten, dairy or soy.</li>
            </ul>
            
            <h3>Packaging & Delivery</h3>
            <p>
              Less lion goodness that euphemistically robin expeditiously bluebird smugly scratched far while thus cackled sheepishly rigid after due one assenting regarding censorious while occasional or this more crane went more as this less much amid overhung anathematic.
            </p>
          </div>
        )}

        {/* Additional Info Tab */}
        {activeTab === 'info' && (
          <div className={styles.contentBox}>
            <table className={styles.specsTable}>
              <tbody>
                <tr>
                  <th>Weight</th>
                  <td>0.5 kg</td>
                </tr>
                <tr>
                  <th>Dimensions</th>
                  <td>12 x 10 x 5 cm</td>
                </tr>
                <tr>
                  <th>Materials</th>
                  <td>100% Cotton, Fleece Lining</td>
                </tr>
                <tr>
                  <th>Color</th>
                  <td>Blue, Red, Green, Black</td>
                </tr>
                <tr>
                  <th>Size</th>
                  <td>S, M, L, XL, XXL</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === 'reviews' && (
          <div className={styles.contentBox}>
            <h3>Customer Reviews</h3>
            
            <div className={styles.reviewItem}>
              <div className={styles.userIcon}>SJ</div>
              <div className={styles.reviewText}>
                <div className={styles.reviewHeader}>
                  <strong>Smith Jhon</strong>
                  <span className={styles.stars}>★★★★★</span>
                </div>
                <p>Excellent quality hoodie! Fits perfectly and very warm for winter.</p>
                <small>Posted on Dec 28, 2025</small>
              </div>
            </div>

            <div className={styles.reviewItem}>
              <div className={styles.userIcon}>AK</div>
              <div className={styles.reviewText}>
                <div className={styles.reviewHeader}>
                  <strong>Ankit Kumar</strong>
                  <span className={styles.stars}>★★★★☆</span>
                </div>
                <p>Nice fabric, but delivery took one extra day. Overall good product.</p>
                <small>Posted on Dec 25, 2025</small>
              </div>
            </div>

            {/* Write Review Form */}
            <div className={styles.writeReview}>
              <h4>Write a Review</h4>
              <textarea placeholder="Write your experience..." rows="3"></textarea>
              <button>Submit Review</button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}