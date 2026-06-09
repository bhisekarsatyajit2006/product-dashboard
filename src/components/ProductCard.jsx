// src/components/ProductCard.jsx
import { useNavigate } from 'react-router-dom';
import { CheckIcon, XIcon } from './Icons';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  // Navigate only when clicking the card, not the button
  const handleCardClick = (e) => {
    // If click originated from or inside a button, do nothing
    if (e.target.tagName === 'BUTTON' || e.target.closest('button')) return;
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  // Helper to render stars based on rating (0-5)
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

  return (
    <div style={styles.card} onClick={handleCardClick} className="product-card grid-item">
      <img src={product.thumbnail} alt={product.title} style={styles.image} className="product-image" />
      <div style={styles.details}>
        <h3 style={styles.title}>{product.title}</h3>
        <p style={styles.brand}>{product.brand}</p>
        <p style={styles.price}>${product.price.toFixed(2)}</p>
        <div style={styles.rating}>{renderRatingStars(product.rating)}</div>
        <p style={styles.stock}>
          {product.stock > 0 ? (
            <>
              <CheckIcon size={14} color="#27ae60" /> In Stock ({product.stock})
            </>
          ) : (
            <>
              <XIcon size={14} color="#e74c3c" /> Out of Stock
            </>
          )}
        </p>
        <button
          onClick={handleAddToCart}
          style={styles.addToCartBtn}
          disabled={product.stock === 0}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    background: 'white',
    borderRadius: '24px',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05), 0 8px 10px -6px rgba(0,0,0,0.02)',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    border: '1px solid rgba(0,0,0,0.03)',
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    transition: 'transform 0.5s ease',
  },
  details: {
    padding: '1rem',
  },
  title: {
    fontSize: '1rem',
    margin: '0 0 0.5rem 0',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  brand: {
    fontSize: '0.85rem',
    color: '#7f8c8d',
    margin: '0 0 0.5rem 0',
  },
  price: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#2c3e50',
    margin: '0 0 0.5rem 0',
  },
  rating: {
    marginBottom: '0.5rem',
  },
  ratingStars: {
    fontSize: '0.9rem',
    color: '#f39c12',
  },
  ratingValue: {
    color: '#555',
    marginLeft: '4px',
  },
  stock: {
    fontSize: '0.8rem',
    margin: 0,
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    color: '#27ae60',
  },
  addToCartBtn: {
    marginTop: '0.75rem',
    padding: '0.5rem 1rem',
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    borderRadius: '40px',
    cursor: 'pointer',
    fontWeight: 600,
    transition: 'all 0.2s',
    width: '100%',
  },
};

export default ProductCard;