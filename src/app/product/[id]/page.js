/* src/app/product/[id]/page.js */
'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useCart } from '../../../context/CartContext'; // <--- Import Cart Context
import Header from '../../../components/Header/Header';
import Footer from '../../../components/Footer/Footer';
import ProductTabs from '../../../components/ProductTabs/ProductTabs';
import styles from './product.module.css';

export default function ProductPage() {
  
  const { addToCart } = useCart(); // <--- Get addToCart function
  const params = useParams();
  const [resolvedId, setResolvedId] = useState(null);

  // Ensure params are ready
  useEffect(() => {
    if (params && params.id) {
      setResolvedId(params.id);
    }
  }, [params]);

  // Dummy Data
  const product = {
    id: resolvedId || '1',
    title: "Men's Premium Full Sleeve Hoodie",
    price: "1,499",
    oldPrice: "2,999",
    sku: "ODM-HD-001",
    rating: 4.5,
    reviews: 93,
    description: "Upgrade your winter wardrobe with this premium cotton-blend hoodie. Perfect for Indian winters, featuring a soft fleece lining and durable stitching.",
    images: [
      "https://placehold.co/600x600/png?text=Hoodie+Front",
      "https://placehold.co/600x600/png?text=Hoodie+Back",
      "https://placehold.co/600x600/png?text=Hoodie+Side",
      "https://placehold.co/600x600/png?text=Detail+Shot"
    ],
    colors: ["#3b82f6", "#ef4444", "#10b981", "#1f2937"],
    sizes: ["S", "M", "L", "XL", "XXL"]
  };

  // State for interactivity
  const [mainImage, setMainImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  return (
    <main>
      <Header />
      
      <div className={styles.pageContainer}>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          Home / Shop / Men's Fashion / <span className={styles.active}>{product.title}</span>
        </div>

        <div className={styles.gridContainer}>
          
          {/* 1. IMAGE GALLERY */}
          <div className={styles.gallerySection}>
            <div className={styles.thumbnailList}>
              {product.images.map((img, index) => (
                <div 
                  key={index} 
                  className={`${styles.thumb} ${mainImage === img ? styles.thumbActive : ''}`}
                  onClick={() => setMainImage(img)}
                >
                  <img src={img} alt="thumb" />
                </div>
              ))}
            </div>
            <div className={styles.mainImageWrapper}>
              <img src={mainImage} alt="Main Product" className={styles.mainImage} />
            </div>
          </div>

          {/* 2. PRODUCT DETAILS */}
          <div className={styles.detailsSection}>
            <span className={styles.stockBadge}>In Stock</span>
            <h1 className={styles.title}>{product.title}</h1>
            
            <div className={styles.ratingRow}>
              <span className={styles.stars}>★★★★☆</span>
              <span className={styles.reviewCount}>({product.reviews} Reviews)</span>
            </div>

            <div className={styles.priceRow}>
              <span className={styles.currentPrice}>₹{product.price}</span>
              <span className={styles.oldPrice}>₹{product.oldPrice}</span>
            </div>

            <p className={styles.description}>{product.description}</p>

            {/* Select Color */}
            <div className={styles.optionRow}>
              <span className={styles.optionLabel}>Color:</span>
              <div className={styles.colors}>
                {product.colors.map((color, idx) => (
                  <div 
                    key={idx} 
                    className={`${styles.colorCircle} ${selectedColor === color ? styles.activeColor : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => setSelectedColor(color)}
                  >
                    {selectedColor === color && <span>✓</span>}
                  </div>
                ))}
              </div>
            </div>

            {/* Select Size */}
            <div className={styles.optionRow}>
              <span className={styles.optionLabel}>Size:</span>
              <div className={styles.sizes}>
                {product.sizes.map((size) => (
                  <button 
                    key={size}
                    className={`${styles.sizeBtn} ${selectedSize === size ? styles.activeSize : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className={styles.actionRow}>
              <div className={styles.quantityBox}>
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
                <span>{quantity < 10 ? `0${quantity}` : quantity}</span>
                <button onClick={() => setQuantity(q => q + 1)}>+</button>
              </div>
              
              <button className={styles.buyBtn}>Buy Now</button>
              
              {/* CONNECTED ADD TO CART BUTTON */}
              <button 
                className={styles.cartBtn}
                onClick={() => addToCart(product, quantity, selectedColor, selectedSize)}
              >
                Add To Cart
              </button>
            </div>

            <div className={styles.metaInfo}>
              <p><strong>SKU:</strong> {product.sku}</p>
              <p><strong>Category:</strong> Fashion</p>
            </div>
          </div>

          {/* 3. RIGHT SIDEBAR (Trust Badges) */}
          <div className={styles.sidebarSection}>
            <div className={styles.trustBox}>
              <ul className={styles.trustList}>
                <li>
                  <span className={styles.icon}>🌍</span>
                  <div>
                    <strong>Shipping Worldwide</strong>
                    <p>Reliable shipping across India</p>
                  </div>
                </li>
                <li>
                  <span className={styles.icon}>🛡️</span>
                  <div>
                    <strong>Always Authentic</strong>
                    <p>100% Original Products</p>
                  </div>
                </li>
                <li>
                  <span className={styles.icon}>💳</span>
                  <div>
                    <strong>Secure Payment</strong>
                    <p>Encrypted UPI & Cards</p>
                  </div>
                </li>
                <li>
                  <span className={styles.icon}>↩️</span>
                  <div>
                    <strong>14 Days Return</strong>
                    <p>Easy returns & refunds</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className={styles.sellerBox}>
              <p>Sold By:</p>
              <h4>Odmart Official</h4>
              <button className={styles.chatBtn}>💬 Chat Now</button>
            </div>
          </div>

        </div>

        {/* TABS SECTION */}
        <ProductTabs />

      </div>
      <Footer />
    </main>
  );
}