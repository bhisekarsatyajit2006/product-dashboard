import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBagIcon } from './Icons';
import { useCart } from '../context/CartContext';

const Header = ({ onSearch }) => {
  const { getTotalItems } = useCart();
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 2rem',
      backgroundColor: '#2c3e50',
      color: 'white',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <Link to="/" style={{ textDecoration: 'none', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <ShoppingBagIcon size={28} color="white" />
        <h2 style={{ margin: 0 }}>ShopDash</h2>
      </Link>
      <div style={{ width: '300px' }}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={handleSearch}
          style={{
            width: '100%',
            padding: '0.5rem',
            borderRadius: '4px',
            border: 'none',
            fontSize: '1rem',
          }}
        />
      </div>
      <Link to="/cart" style={{ color: 'white', textDecoration: 'none', position: 'relative' }}>
        <span style={{ fontSize: '1.5rem' }}>🛒</span>
        {getTotalItems() > 0 && (
          <span style={{
            position: 'absolute',
            top: '-8px',
            right: '-12px',
            backgroundColor: '#e74c3c',
            borderRadius: '50%',
            padding: '2px 6px',
            fontSize: '12px',
            fontWeight: 'bold',
          }}>
            {getTotalItems()}
          </span>
        )}
      </Link>
    </header>
  );
};

export default Header;