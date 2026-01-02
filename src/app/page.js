/* src/app/page.js */
import Header from '../components/Header/Header';
import Hero from '../components/Hero/Hero';
import InfoStrip from '../components/InfoStrip/InfoStrip';
import FlashSale from '../components/FlashSale/FlashSale';
import CategoryScroll from '../components/CategoryScroll/CategoryScroll';
import PromoGrid from '../components/PromoGrid/PromoGrid';
import Newsletter from '../components/Newsletter/Newsletter'; // Import
import Footer from '../components/Footer/Footer'; // Import

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <InfoStrip />
      <FlashSale />
      <CategoryScroll />
      <PromoGrid />
      <Newsletter />
      <Footer />
    </main>
  );
}