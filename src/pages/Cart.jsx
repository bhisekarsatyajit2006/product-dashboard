// src/pages/Cart.jsx
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, getTotalPrice, placeOrder } = useCart();

  if (cartItems.length === 0) {
    return (
      <div style={styles.appContainer}>
        <Header onSearch={() => {}} />
        <div style={styles.mainArea}>
          <Sidebar />
          <div style={styles.content}>
            <h2>Your Cart is Empty</h2>
            <Link to="/" style={styles.continueBtn}>Continue Shopping</Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div style={styles.appContainer}>
      <Header onSearch={() => {}} />
      <div style={styles.mainArea}>
        <Sidebar />
        <div style={styles.content}>
          <h2>Shopping Cart</h2>
          <div style={styles.cartItems}>
            {cartItems.map(item => (
              <div key={item.id} style={styles.cartItem}>
                <img src={item.thumbnail} alt={item.title} style={styles.image} />
                <div style={styles.itemInfo}>
                  <h3>{item.title}</h3>
                  <p>${item.price.toFixed(2)} each</p>
                </div>
                <div style={styles.quantityControl}>
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                <p style={styles.itemTotal}>${(item.price * item.quantity).toFixed(2)}</p>
                <button onClick={() => removeFromCart(item.id)} style={styles.removeBtn}>Remove</button>
              </div>
            ))}
          </div>
          <div style={styles.summary}>
            <h3>Total: ${getTotalPrice().toFixed(2)}</h3>
            <button onClick={placeOrder} style={styles.orderBtn}>Place Order</button>
            <Link to="/" style={styles.continueBtn}>Continue Shopping</Link>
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
  content: { flex: 1, padding: '2rem', backgroundColor: '#ecf0f1' },
  cartItems: { marginBottom: '2rem' },
  cartItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    backgroundColor: 'white',
    padding: '1rem',
    borderRadius: '12px',
    marginBottom: '1rem',
    flexWrap: 'wrap',
  },
  image: { width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' },
  itemInfo: { flex: 2 },
  quantityControl: { display: 'flex', alignItems: 'center', gap: '0.5rem' },
  itemTotal: { fontWeight: 'bold', minWidth: '80px' },
  removeBtn: { backgroundColor: '#e74c3c', color: 'white', border: 'none', padding: '0.4rem 0.8rem', borderRadius: '6px', cursor: 'pointer' },
  summary: { textAlign: 'right', borderTop: '2px solid #ccc', paddingTop: '1rem' },
  orderBtn: { backgroundColor: '#27ae60', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '40px', fontSize: '1rem', cursor: 'pointer', marginLeft: '1rem' },
  continueBtn: { backgroundColor: '#2c3e50', color: 'white', padding: '0.5rem 1rem', borderRadius: '6px', textDecoration: 'none', display: 'inline-block', marginTop: '1rem' },
};

export default Cart;