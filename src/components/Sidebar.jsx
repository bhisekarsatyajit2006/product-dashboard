// src/components/Sidebar.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftIcon, ArrowRightIcon, DashboardIcon, ProductsIcon } from './Icons';
import { useTheme } from '../context/ThemeContext';

const Sidebar = () => {
  const { darkMode } = useTheme();
  const [collapsed, setCollapsed] = useState(false);
  const toggleSidebar = () => setCollapsed(!collapsed);

  const sidebarStyle = {
    background: darkMode 
      ? 'rgba(15, 23, 42, 0.85)' 
      : 'rgba(52, 73, 94, 0.85)',
    backdropFilter: 'blur(16px)',
    color: 'white',
    height: 'calc(100vh - 130px)',
    transition: 'width 0.3s, background 0.2s',
    overflowX: 'hidden',
    paddingTop: '1.5rem',
    width: collapsed ? '80px' : '260px',
    boxShadow: '4px 0 20px rgba(0,0,0,0.08)',
    borderRight: darkMode ? '1px solid rgba(71,85,105,0.3)' : '1px solid rgba(255,255,255,0.1)',
  };

  return (
    <div style={sidebarStyle}>
      <button onClick={toggleSidebar} style={styles.toggleBtn}>
        {collapsed ? <ArrowRightIcon size={20} color="white" /> : <ArrowLeftIcon size={20} color="white" />}
      </button>
      <nav style={styles.nav}>
        <ul style={styles.navList}>
          <li style={styles.navItem}>
            <Link 
              to="/" 
              onClick={() => console.log('Dashboard clicked')} 
              style={styles.navLink}
              className="sidebar-link"
            >
              <DashboardIcon size={20} color="white" />
              {!collapsed && <span style={{ marginLeft: '0.5rem' }}>Dashboard</span>}
            </Link>
          </li>
          <li style={styles.navItem}>
            <Link 
              to="/" 
              onClick={() => console.log('Products clicked')} 
              style={styles.navLink}
              className="sidebar-link"
            >
              <ProductsIcon size={20} color="white" />
              {!collapsed && <span style={{ marginLeft: '0.5rem' }}>Products</span>}
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

const styles = {
  toggleBtn: {
    backgroundColor: '#1abc9c',
    border: 'none',
    color: 'white',
    padding: '0.5rem',
    cursor: 'pointer',
    width: '100%',
    marginBottom: '1rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nav: { paddingLeft: '1rem' },
  navList: { listStyle: 'none', padding: 0 },
  navItem: { marginBottom: '1.5rem' },
  navLink: {
  color: 'white',
  textDecoration: 'none',
  fontSize: '1.2rem',
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  position: 'relative',
  zIndex: 10,
},
};

export default Sidebar;