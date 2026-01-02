/* src/components/PromoGrid/PromoGrid.js */
import styles from './PromoGrid.module.css';

export default function PromoGrid() {
  
  const products = [
    {
      id: 1,
      name: "Raymond Formal Shirt",
      price: "1,499",
      oldPrice: "2,299",
      save: "Save ₹800",
      image: "https://placehold.co/150x150/png?text=Shirt"
    },
    {
      id: 2,
      name: "FabIndia Cotton Kurta",
      price: "999",
      oldPrice: "1,499",
      save: "Save ₹500",
      image: "https://placehold.co/150x150/png?text=Kurta"
    },
    {
      id: 3,
      name: "Titan Workwear Watch",
      price: "3,495",
      oldPrice: "4,995",
      save: "Save ₹1500",
      image: "https://placehold.co/150x150/png?text=Watch"
    },
    {
      id: 4,
      name: "Bata Formal Shoes",
      price: "1,299",
      oldPrice: "1,999",
      save: "Save ₹700",
      image: "https://placehold.co/150x150/png?text=Shoes"
    },
    {
      id: 5,
      name: "Safari Cabin Bag",
      price: "2,199",
      oldPrice: "4,500",
      save: "Save ₹2300",
      image: "https://placehold.co/150x150/png?text=Bag"
    },
    {
      id: 6,
      name: "Boat Airdopes",
      price: "1,299",
      oldPrice: "2,990",
      save: "Save ₹1700",
      image: "https://placehold.co/150x150/png?text=Airdopes"
    }
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        
        {/* Section Title */}
        <div className={styles.header}>
          <h2>
            Exclusive <span className="highlight-text">Brand</span> Deals
          </h2>
          <a href="/deals" className={styles.viewAll}>View All &rarr;</a>
        </div>

        <div className={styles.contentWrapper}>
          
          {/* LEFT: Big Banner */}
          <div className={styles.bigBanner}>
            <div className={styles.bannerText}>
              <h3>Elevate Your <br/> Ethnic Style</h3>
              <p>Get 50% Off on Selected Wedding Collection</p>
              <button className={styles.shopBtn}>Shop Now ↗</button>
            </div>
            {/* Background image is handled in CSS or add an img tag here */}
             <img 
               src="https://placehold.co/400x600/png?text=Model" 
               className={styles.bannerImg} 
               alt="Model" 
             />
          </div>

          {/* RIGHT: Product Grid */}
          <div className={styles.productGrid}>
            {products.map((item) => (
              <div key={item.id} className={styles.miniCard}>
                <div className={styles.imageBox}>
                  <img src={item.image} alt={item.name} />
                </div>
                <div className={styles.infoBox}>
                  <span className={styles.saveBadge}>{item.save}</span>
                  <h4>{item.name}</h4>
                  <div className={styles.stars}>★★★★☆</div>
                  <div className={styles.pricing}>
                    <span className={styles.price}>₹{item.price}</span>
                    <span className={styles.oldPrice}>₹{item.oldPrice}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}