// Header.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const navStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1rem 2rem',
  background: '#222',
  color: '#fff',
  position: 'relative',
};

const linkStyle = {
  color: '#fff',
  textDecoration: 'none',
  margin: '0 1rem',
  fontWeight: 'bold',
  fontSize: '1rem',
  display: 'block',
};

const menuStyle = {
  display: 'flex',
  flexDirection: 'row',
};

const hamburgerStyle = {
  display: 'none',
  flexDirection: 'column',
  cursor: 'pointer',
  marginLeft: '1rem',
};

const mobileMenuStyle = {
  position: 'absolute',
  top: '100%',
  right: 0,
  background: '#222',
  boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
  zIndex: 10,
  minWidth: '180px',
  padding: '1rem 0',
};

const links = [
  { to: '/drivers', label: 'Drivers' },
  { to: '/courses', label: 'Courses' },
  { to: '/vehicles', label: 'Vehicles' },
  { to: '/inspections', label: 'Inspections' },
  { to: '/users', label: 'Users' },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && menuOpen) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [menuOpen]);

  return (
    <nav style={navStyle}>
      <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>Fleet Manager</span>
      <div className="desktop-menu" style={{ ...menuStyle, display: window.innerWidth > 768 ? 'flex' : 'none' }}>
        {links.map(link => (
          <Link key={link.to} to={link.to} style={linkStyle}>{link.label}</Link>
        ))}
      </div>
      <div
        className="hamburger"
        style={{ ...hamburgerStyle, display: window.innerWidth <= 768 ? 'flex' : 'none' }}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        tabIndex={0}
        role="button"
      >
        <div style={{ width: 25, height: 3, background: '#fff', margin: '4px 0', borderRadius: 2 }} />
        <div style={{ width: 25, height: 3, background: '#fff', margin: '4px 0', borderRadius: 2 }} />
        <div style={{ width: 25, height: 3, background: '#fff', margin: '4px 0', borderRadius: 2 }} />
      </div>
      {menuOpen && (
        <div className="mobile-menu" style={mobileMenuStyle}>
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              style={{ ...linkStyle, margin: '1rem' }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Header;
