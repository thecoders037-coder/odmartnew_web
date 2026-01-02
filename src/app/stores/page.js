/* src/app/stores/page.js */
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import Link from 'next/link';
import styles from './stores.module.css';

export default function Stores() {
  
  const stores = [
    { id: 1, name: "Odmart Flagship Store", location: "Bengaluru, MG Road", phone: "+91 98765 43210", image: "https://placehold.co/400x250/png?text=Bengaluru+Store" },
    { id: 2, name: "Odmart Mumbai Hub", location: "Mumbai, Bandra West", phone: "+91 98222 33445", image: "https://placehold.co/400x250/png?text=Mumbai+Store" },
    { id: 3, name: "Odmart Delhi Center", location: "New Delhi, Connaught Place", phone: "+91 99887 76655", image: "https://placehold.co/400x250/png?text=Delhi+Store" },
    { id: 4, name: "Odmart Chennai Express", location: "Chennai, T. Nagar", phone: "+91 99444 55666", image: "https://placehold.co/400x250/png?text=Chennai+Store" },
  ];

  return (
    <main>
      <Header />
      
      <div className={styles.pageBanner}>
        <h1>Our Store Locations</h1>
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link> <span> &gt; </span> Stores
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.grid}>
          {stores.map((store) => (
            <div key={store.id} className={styles.card}>
              <div className={styles.imageBox}>
                <img src={store.image} alt={store.name} />
              </div>
              <div className={styles.info}>
                <h3>{store.name}</h3>
                <p className={styles.location}>📍 {store.location}</p>
                <p className={styles.phone}>📞 {store.phone}</p>
                <button className={styles.visitBtn}>Get Directions</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}