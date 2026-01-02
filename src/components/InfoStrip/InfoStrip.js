/* src/components/InfoStrip/InfoStrip.js */
import styles from './InfoStrip.module.css';

export default function InfoStrip() {
  
  const features = [
    {
      id: 1,
      title: "Return & Refund",
      desc: "Money back guarantee",
      icon: "🚛", // Replace with SVG later if needed
      colorClass: styles.yellow // We will define these classes in CSS
    },
    {
      id: 2,
      title: "Quality Support",
      desc: "Always online 24/7",
      icon: "🎧", 
      colorClass: styles.blue
    },
    {
      id: 3,
      title: "Secure Payment",
      desc: "100% Secure payment",
      icon: "🛡️",
      colorClass: styles.green
    },
    {
      id: 4,
      title: "Daily Offers",
      desc: "Discount up to 70%",
      icon: "🏷️",
      colorClass: styles.cyan
    }
  ];

  return (
    <section className={styles.infoSection}>
      <div className={styles.container}>
        {features.map((feature) => (
          <div key={feature.id} className={`${styles.infoCard} ${feature.colorClass}`}>
            <div className={styles.iconBox}>
              {feature.icon}
            </div>
            <div className={styles.textBox}>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}