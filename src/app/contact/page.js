/* src/app/contact/page.js */
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import Link from 'next/link';
import styles from './contact.module.css';

export default function Contact() {
  return (
    <main>
      <Header />

      {/* 1. Page Banner */}
      <div className={styles.pageBanner}>
        <h1>Contact Us</h1>
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link> <span> &gt; </span> Contact Us
        </div>
      </div>

      <div className={styles.container}>
        
        {/* 2. Info Cards */}
        <div className={styles.infoGrid}>
          {/* Card 1: Call */}
          <div className={styles.infoCard}>
            <div className={styles.iconBox}>📞</div>
            <h3>Call Us</h3>
            <p>+91 98765 43210</p>
            <p>+91 11223 34455</p>
          </div>

          {/* Card 2: Email */}
          <div className={styles.infoCard}>
            <div className={styles.iconBox}>✉️</div>
            <h3>Email Us</h3>
            <p>support@odmart.in</p>
            <p>sales@odmart.in</p>
          </div>

          {/* Card 3: Location */}
          <div className={styles.infoCard}>
            <div className={styles.iconBox}>📍</div>
            <h3>Our Location</h3>
            <p>37, MG Road, Bengaluru,</p>
            <p>Karnataka, India - 560001</p>
          </div>
        </div>

        {/* 3. Contact Form Section */}
        <div className={styles.formSection}>
          
          {/* Left Side: Image */}
          <div className={styles.imageColumn}>
            <img 
              src="https://placehold.co/600x700/png?text=Support+Agent" 
              alt="Support Team" 
            />
            <div className={styles.hotlineOverlay}>
              <small>Hotline</small>
              <strong>+91 98765 43210</strong>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className={styles.formColumn}>
            <h2>Get In Touch 👋</h2>
            <form className={styles.contactForm}>
              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label>Name</label>
                  <input type="text" placeholder="John Doe" />
                </div>
                <div className={styles.inputGroup}>
                  <label>Email</label>
                  <input type="email" placeholder="example@gmail.com" />
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label>Phone</label>
                  <input type="text" placeholder="+91..." />
                </div>
                <div className={styles.inputGroup}>
                  <label>Subject</label>
                  <input type="text" placeholder="Subject" />
                </div>
              </div>

              <div className={styles.inputGroup}>
                <label>Message</label>
                <textarea rows="5" placeholder="Write your message here..."></textarea>
              </div>

              <button type="button" className={styles.submitBtn}>
                Send Message ↗
              </button>
            </form>
          </div>

        </div>

      </div>

      <Footer />
    </main>
  );
}