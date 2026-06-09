// src/pages/ProductDetails.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchProductById } from '../services/api';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
  const { darkMode } = useTheme();
  const { addToCart } = useCart();
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getProduct = async () => {
      try {
        setLoading(true);
        const data = await fetchProductById(id);
        setProduct(data);
        setError(null);
      } catch (err) {
        console.error('Error fetching product:', err);
        setError('Something Went Wrong');
      } finally {
        setLoading(false);
      }
    };
    getProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product && product.stock > 0) {
      addToCart(product, 1);
    }
  };

  const renderRatingStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    return (
      <span style={styles.ratingStars}>
        {'★'.repeat(fullStars)}
        {hasHalfStar && '½'}
        {'☆'.repeat(emptyStars)}
        <span style={styles.ratingValue}> ({rating.toFixed(1)})</span>
      </span>
    );
  };

  if (loading) {
    return (
      <div style={styles.appContainer}>
        <Header onSearch={() => {}} />
        <div style={styles.mainArea}>
          <Sidebar />
          <div style={{ ...styles.content, backgroundColor: darkMode ? '#1e1e2f' : '#ecf0f1' }}>
            <p style={styles.message}>Loading Product Details...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.appContainer}>
        <Header onSearch={() => {}} />
        <div style={styles.mainArea}>
          <Sidebar />
          <div style={{ ...styles.content, backgroundColor: darkMode ? '#1e1e2f' : '#ecf0f1' }}>
            <p style={styles.messageError}>{error}</p>
            <button onClick={() => navigate('/')} style={styles.backBtn}>Back to Home</button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) return null;

  const dynamicStyles = {
    detailsContainer: {
      display: 'flex',
      gap: '2.5rem',
      background: darkMode 
        ? 'linear-gradient(145deg, #1e293b, #0f172a)' 
        : 'linear-gradient(145deg, #ffffff, #f8fafc)',
      borderRadius: '32px',
      padding: '2rem',
      flexWrap: 'wrap',
      boxShadow: '0 25px 40px -12px rgba(0,0,0,0.15)',
      border: darkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.05)',
    },
    title: { fontSize: '1.8rem', marginBottom: '0.5rem', color: darkMode ? '#e2e8f0' : '#2c3e50' },
    brand: { fontSize: '1rem', color: darkMode ? '#cbd5e1' : '#7f8c8d', marginBottom: '0.5rem' },
    category: { 
      fontSize: '0.9rem', 
      backgroundColor: darkMode ? '#334155' : '#ecf0f1', 
      display: 'inline-block', 
      padding: '0.2rem 0.6rem', 
      borderRadius: '20px', 
      marginBottom: '1rem',
      color: darkMode ? '#e2e8f0' : '#34495e'
    },
    price: { fontSize: '2rem', fontWeight: 'bold', color: darkMode ? '#fbbf24' : '#2c3e50', margin: '1rem 0' },
    description: { lineHeight: '1.6', color: darkMode ? '#cbd5e1' : '#34495e', marginBottom: '1.5rem' },
    extraInfo: { borderTop: darkMode ? '1px solid #334155' : '1px solid #ddd', paddingTop: '1rem', fontSize: '0.9rem', color: darkMode ? '#cbd5e1' : '#555' },
    addToCartBtn: {
      marginTop: '1.5rem',
      padding: '0.75rem 1.5rem',
      backgroundColor: product.stock > 0 ? '#3b82f6' : '#94a3b8',
      color: 'white',
      border: 'none',
      borderRadius: '40px',
      fontSize: '1rem',
      fontWeight: 600,
      cursor: product.stock > 0 ? 'pointer' : 'not-allowed',
      transition: 'all 0.2s ease',
      width: '100%',
      maxWidth: '250px',
    },
  };

  return (
    <div style={styles.appContainer}>
      <Header onSearch={() => {}} />
      <div style={styles.mainArea}>
        <Sidebar />
        <div style={{ ...styles.content, backgroundColor: darkMode ? '#1e1e2f' : '#ecf0f1' }}>
          <button onClick={() => navigate('/')} style={styles.backBtn}>
            ← Back to Products
          </button>
          <div style={dynamicStyles.detailsContainer} className="fade-in">
            <div style={styles.imageSection}>
              <img src={product.thumbnail} alt={product.title} style={styles.mainImage} />
              {product.images && product.images.length > 0 && (
                <div style={styles.thumbnailList}>
                  {product.images.slice(0, 3).map((img, idx) => (
                    <img key={idx} src={img} alt={`${product.title} ${idx}`} style={styles.smallImage} className="small-image" />
                  ))}
                </div>
              )}
            </div>
            <div style={styles.infoSection}>
              <h1 style={dynamicStyles.title}>{product.title}</h1>
              <p style={dynamicStyles.brand}>Brand: {product.brand || 'N/A'}</p>
              <p style={dynamicStyles.category}>Category: {product.category}</p>
              <p style={dynamicStyles.price}>${product.price.toFixed(2)}</p>
              <div style={styles.ratingRow}>{renderRatingStars(product.rating)}</div>
              <p style={dynamicStyles.description}>{product.description}</p>
              <div style={dynamicStyles.extraInfo}>
                <p><strong>Stock:</strong> {product.stock} units</p>
                <p><strong>Return Policy:</strong> {product.returnPolicy}</p>
                <p><strong>Shipping:</strong> {product.shippingInformation}</p>
              </div>
              <button
                onClick={handleAddToCart}
                style={dynamicStyles.addToCartBtn}
                disabled={product.stock === 0}
              >
                {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

const styles = {
  appContainer: { display: 'flex', flexDirection: 'column', minHeight: '100vh' },
  mainArea: { display: 'flex', flex: 1 },
  content: { flex: 1, padding: '2rem', transition: 'background 0.3s' },
  message: { fontSize: '1.2rem', textAlign: 'center', marginTop: '2rem' },
  messageError: { fontSize: '1.2rem', textAlign: 'center', marginTop: '2rem', color: 'red' },
  backBtn: {
    backgroundColor: '#2c3e50',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    cursor: 'pointer',
    marginBottom: '1.5rem',
    fontSize: '0.9rem',
  },
  imageSection: { flex: 1, minWidth: '250px' },
  mainImage: { width: '100%', borderRadius: '8px', marginBottom: '1rem' },
  thumbnailList: { display: 'flex', gap: '0.5rem', justifyContent: 'center' },
  smallImage: { width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px', cursor: 'pointer' },
  infoSection: { flex: 2, minWidth: '250px' },
  ratingRow: { marginBottom: '1rem' },
  ratingStars: { fontSize: '1.2rem', color: '#f39c12' },
  ratingValue: { fontSize: '1rem', color: '#555' },
};

export default ProductDetails;