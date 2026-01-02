/* src/app/categories/page.js */
import Link from 'next/link';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import styles from './categories.module.css';

export default function Categories() {
  
  const categories = [
    { id: 1, name: "Men's Fashion", items: "250+ Products", image: "https://placehold.co/300x300/png?text=Men" },
    { id: 2, name: "Women's Fashion", items: "350+ Products", image: "https://placehold.co/300x300/png?text=Women" },
    { id: 3, name: "Electronics", items: "120+ Products", image: "https://placehold.co/300x300/png?text=Electronics" },
    { id: 4, name: "Home & Living", items: "80+ Products", image: "https://placehold.co/300x300/png?text=Home" },
    { id: 5, name: "Beauty & Health", items: "150+ Products", image: "https://placehold.co/300x300/png?text=Beauty" },
    { id: 6, name: "Sports & Outdoors", items: "90+ Products", image: "https://placehold.co/300x300/png?text=Sports" },
    { id: 7, name: "Kids & Toys", items: "200+ Products", image: "https://placehold.co/300x300/png?text=Kids" },
    { id: 8, name: "Accessories", items: "300+ Products", image: "https://placehold.co/300x300/png?text=Accessories" },
  ];

  return (
    <main>
      <Header />
      
      {/* Banner */}
      <div className={styles.pageBanner}>
        <h1>All Categories</h1>
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link> <span> &gt; </span> Categories
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.grid}>
          {categories.map((cat) => (
            <Link href="/shop" key={cat.id}>
              <div className={styles.card}>
                <div className={styles.imageWrapper}>
                  <img src={cat.image} alt={cat.name} />
                </div>
                <div className={styles.info}>
                  <h3>{cat.name}</h3>
                  <p>{cat.items}</p>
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