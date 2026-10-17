import React from 'react';
import { Link } from 'react-router-dom';
import "../style/Header.css"; 


const navItems = [
  {
    label: "Inicio",
    to: "/inicio",
    iconClass: "header-nav-icon--default",
    path: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  },
  {
    label: "Estado del mar",
    to: "/",
    iconClass: "header-nav-icon--cyan",
    path: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z",
  },
  {
    label: "Clima",
    to: "/",
    iconClass: "header-nav-icon--sky",
    path: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z",
  },
  {
    label: "Temporada",
    to: "/",
    iconClass: "header-nav-icon--emerald",
    path: "M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3",
  },
  {
    label: "Alertas",
    to: "",
    iconClass: "header-nav-icon--amber",
    hasBadge: true,
    path: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9",
  },
];


function Header() {
  return (
    <header className="header">
      {/* Logo y nombre */}
     <Link to="/home" className="header-brand hover:opacity-90 transition-opacity">
  <div className="header-logo">
    <div className="header-logo-inner">
      <svg className="header-logo-icon" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12c0 3.84 2.16 7.18 5.34 8.87.6.32 1.35-.12 1.35-.8v-1.63c-3.13-.2-3.83-2.17-3.83-2.17-.43-1.09-1.05-1.38-1.05-1.38-.86-.59.07-.58.07-.58.96.07 1.46.99 1.46.99.85 1.45 2.23 1.03 2.77.79.09-.62.33-1.04.6-1.28-2.5-.28-5.12-1.25-5.12-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .94-.3 3.09 1.15.9-.25 1.86-.38 2.81-.38.95 0 1.91.13 2.81.38 2.15-1.45 3.09-1.15 3.09-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.34.3.65.88.65 1.77v2.63c0 .69.75 1.13 1.36.8A10.01 10.01 0 0022 12c0-5.52-4.48-10-10-10z" />
      </svg>
    </div>
  </div>
  <div>
    <h1 className="header-title">MarViva Chimbote</h1>
    <p className="header-subtitle">Mar · Clima · Pesca</p>
  </div>
</Link>
    
{/* Navegación central */}
<nav className="header-nav">
  {navItems.map((item) => (
    <Link
      key={item.label}
      className="header-nav-link"
      to={item.to}
    >
      <svg
        className={`header-nav-icon ${item.iconClass}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          d={item.path}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <span>{item.label}</span>

      {item.hasBadge && (
        <span className="header-nav-badge" />
      )}
    </Link>
  ))}
</nav>


      {/* Acciones de sesión */}
      <div className="header-actions">

          <Link
      className=".header-btn--segundary" to="/login" type="button">
      Iniciar sesión
    </Link>
          
        <Link className="header-btn header-btn--primary" to="/home" type="button">
          Salir
        </Link>
      </div>
    </header>
  );
}

export default Header; 