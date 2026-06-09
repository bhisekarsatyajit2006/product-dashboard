// src/pages/Home.jsx (with Sorting, Dark Mode, Pagination, SVG Icons)
import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import GridView from '../components/GridView';
import ListView from '../components/ListView';
import { fetchAllProducts } from '../services/api';
import { SunIcon, MoonIcon, GridIcon, ListIcon } from '../components/Icons';
import { useTheme } from '../context/ThemeContext';

const Home = () => {
  const { darkMode, toggleDarkMode } = useTheme();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [sortOption, setSortOption] = useState('default');
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 10;

  const handleSearch = (term) => {
    setSearchText(term);
    setCurrentPage(1);
  };

  useEffect(() => {
    const getProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchAllProducts();
        setProducts(data);
      } catch (err) {
        setError('Something Went Wrong');
      } finally {
        setLoading(false);
      }
    };
    getProducts();
  }, []);

  // Filter by search
  let filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchText.toLowerCase())
  );

  // Sort
  const sortProducts = (productsArray, option) => {
    if (option === 'priceAsc') return [...productsArray].sort((a, b) => a.price - b.price);
    if (option === 'priceDesc') return [...productsArray].sort((a, b) => b.price - a.price);
    if (option === 'ratingDesc') return [...productsArray].sort((a, b) => b.rating - a.rating);
    return productsArray;
  };
  filteredProducts = sortProducts(filteredProducts, sortOption);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const themeStyles = darkMode ? styles.dark : styles.light;

  if (loading) return <LoadingLayout />;
  if (error) return <ErrorLayout error={error} />;

  return (
    <div style={{ ...styles.appContainer, backgroundColor: themeStyles.bg }}>
      <Header onSearch={handleSearch} />
      <div style={styles.mainArea}>
        <Sidebar />
        <div style={{ ...styles.content, backgroundColor: themeStyles.contentBg }}>
          {/* Controls Bar */}
          <div style={styles.controlsBar}>
            <div style={styles.stats}>
              <h2 style={{ color: themeStyles.text }}>Products Dashboard</h2>
              <p style={{ color: themeStyles.text }}><strong>Total:</strong> {filteredProducts.length} / {products.length}</p>
              {searchText && <p style={{ color: themeStyles.text }}>Search: "{searchText}"</p>}
            </div>
            <div style={styles.rightControls}>
              {/* Dark Mode Toggle with SVG icons */}
              <button onClick={toggleDarkMode} style={styles.iconBtn}>
                {darkMode ? <SunIcon size={18} /> : <MoonIcon size={18} />}
                <span style={{ marginLeft: '0.3rem' }}>{darkMode ? 'Light' : 'Dark'}</span>
              </button>
              {/* Sort Dropdown */}
              <select value={sortOption} onChange={(e) => setSortOption(e.target.value)} style={styles.select}>
                <option value="default">Sort by: Default</option>
                <option value="priceAsc">Price: Low → High</option>
                <option value="priceDesc">Price: High → Low</option>
                <option value="ratingDesc">Rating: High → Low</option>
              </select>
              {/* Grid/List Toggle with SVG icons */}
              <div style={styles.toggleButtons}>
                <button
                  onClick={() => setViewMode('grid')}
                  style={viewMode === 'grid' ? styles.activeBtn : styles.btn}
                >
                  <GridIcon size={18} />
                  <span style={{ marginLeft: '0.3rem' }}>Grid</span>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  style={viewMode === 'list' ? styles.activeBtn : styles.btn}
                >
                  <ListIcon size={18} />
                  <span style={{ marginLeft: '0.3rem' }}>List</span>
                </button>
              </div>
            </div>
          </div>

          {/* Products Display */}
          <div style={styles.productsArea}>
            {paginatedProducts.length === 0 ? (
              <p>No products match your search.</p>
            ) : (
              viewMode === 'grid' 
                ? <GridView products={paginatedProducts} /> 
                : <ListView products={paginatedProducts} />
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={styles.pagination}>
              <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1} style={styles.pageBtn}>
                Previous
              </button>
              {[...Array(totalPages)].map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goToPage(idx + 1)}
                  style={currentPage === idx + 1 ? styles.activePageBtn : styles.pageBtn}
                >
                  {idx + 1}
                </button>
              ))}
              <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages} style={styles.pageBtn}>
                Next
              </button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

// Separate layouts for loading/error (reuse dark mode)
const LoadingLayout = () => {
  const { darkMode } = useTheme();
  return (
    <div style={{ ...styles.appContainer, backgroundColor: darkMode ? '#1e1e1e' : '#ecf0f1' }}>
      <Header onSearch={() => {}} />
      <div style={styles.mainArea}>
        <Sidebar />
        <div style={{ ...styles.content, backgroundColor: darkMode ? '#2d2d2d' : '#ecf0f1' }}>
          <div className="loading-spinner"></div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

const ErrorLayout = ({ error }) => {
  const { darkMode } = useTheme();
  return (
    <div style={{ ...styles.appContainer, backgroundColor: darkMode ? '#1e1e1e' : '#ecf0f1' }}>
      <Header onSearch={() => {}} />
      <div style={styles.mainArea}>
        <Sidebar />
        <div style={{ ...styles.content, backgroundColor: darkMode ? '#2d2d2d' : '#ecf0f1' }}>
          <p style={styles.messageError}>{error}</p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

// Styles (base + light/dark themes)
const baseStyles = {
  appContainer: { display: 'flex', flexDirection: 'column', minHeight: '100vh' },
  mainArea: { display: 'flex', flex: 1 },
  content: { flex: 1, padding: '2rem', transition: 'background 0.3s, backdrop-filter 0.3s' },
  message: { fontSize: '1.3rem', textAlign: 'center', marginTop: '3rem', fontWeight: 500 },
  messageError: { fontSize: '1.3rem', textAlign: 'center', marginTop: '3rem', color: '#e74c3c', fontWeight: 500 },
  controlsBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    flexWrap: 'wrap',
    gap: '1.5rem',
    padding: '1.2rem 1.8rem',
    background: 'rgba(255, 255, 255, 0.6)',
    backdropFilter: 'blur(16px)',
    borderRadius: '28px',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)',
    border: '1px solid rgba(255, 255, 255, 0.8)',
  },
  rightControls: { display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' },
  stats: { flex: 1 },
  toggleButtons: { display: 'flex', gap: '0.75rem' },
  btn: {
    padding: '0.6rem 1.2rem',
    fontSize: '0.9rem',
    backgroundColor: '#ffffff',
    border: '1px solid #d0d7de',
    borderRadius: '40px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontWeight: 500,
    transition: 'all 0.2s',
  },
  activeBtn: {
    padding: '0.6rem 1.2rem',
    fontSize: '0.9rem',
    backgroundColor: '#2c3e50',
    color: 'white',
    border: 'none',
    borderRadius: '40px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontWeight: 500,
    boxShadow: '0 2px 8px rgba(44,62,80,0.3)',
  },
  select: {
    padding: '0.6rem 1rem',
    borderRadius: '40px',
    border: '1px solid #d0d7de',
    backgroundColor: 'white',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: 500,
    outline: 'none',
  },
  iconBtn: {
    padding: '0.6rem 1.3rem',
    fontSize: '0.9rem',
    background: 'linear-gradient(135deg, #f59e0b, #d97706)',
    border: 'none',
    borderRadius: '40px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
    fontWeight: 600,
    color: 'white',
    boxShadow: '0 4px 12px rgba(245,158,11,0.3)',
  },
  productsArea: { marginTop: '2rem' },
  pagination: {
    display: 'flex',
    justifyContent: 'center',
    gap: '0.5rem',
    marginTop: '3rem',
    flexWrap: 'wrap',
  },
  pageBtn: {
    padding: '0.5rem 1rem',
    backgroundColor: 'white',
    border: '1px solid #ddd',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 500,
    transition: 'all 0.2s',
  },
  activePageBtn: {
    padding: '0.5rem 1rem',
    backgroundColor: '#2c3e50',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 500,
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
  },
};

const light = {
  bg: '#f4f7f9',
  contentBg: '#f4f7f9',
  text: '#1e2a3a',
};

const dark = {
  bg: '#121212',
  contentBg: '#1e1e2f',
  text: '#eef2ff',
};

const styles = {
  ...baseStyles,
  light,
  dark,
};

export default Home;