/* src/components/CategoryScroll/CategoryScroll.js */
import styles from './CategoryScroll.module.css';

export default function CategoryScroll() {
  
  const categories = [
    { name: "Men's Kurta", image: "https://placehold.co/150x150/png?text=Kurta" },
    { name: "Sarees", image: "https://placehold.co/150x150/png?text=Saree" },
    { name: "Kids Ethnic", image: "https://placehold.co/150x150/png?text=Kids" },
    { name: "Footwear", image: "https://placehold.co/150x150/png?text=Mojari" },
    { name: "Jewellery", image: "https://placehold.co/150x150/png?text=Bangles" },
    { name: "Watches", image: "https://placehold.co/150x150/png?text=Watch" },
    { name: "Handbags", image: "https://placehold.co/150x150/png?text=Bag" },
    { name: "Beauty", image: "https://placehold.co/150x150/png?text=Beauty" },
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {categories.map((cat, index) => (
          <div key={index} className={styles.item}>
            <div className={styles.imageWrapper}>
              {/* The organic blob shape background is handled in CSS */}
              <img src={cat.image} alt={cat.name} />
            </div>
            <span className={styles.name}>{cat.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}