// src/components/Footer.jsx
import { useTheme } from '../context/ThemeContext';

const Footer = () => {
  const { darkMode } = useTheme();
  const footerStyle = {
    backgroundColor: darkMode ? '#1e1e1e' : '#2c3e50',
    color: 'white',
    textAlign: 'center',
    padding: '1rem',
    position: 'sticky',
    bottom: 0,
    width: '100%',
  };
  return (
    <footer style={footerStyle}>
      <p>© 2026 Internship Assignment</p>
    </footer>
  );
};

export default Footer;