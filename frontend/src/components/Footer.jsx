import React from 'react';
import "../style/Footer.css"; 

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <svg className="footer-logo-icon" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12c0 3.84 2.16 7.18 5.34 8.87.6.32 1.35-.12 1.35-.8v-1.63c-3.13-.2-3.83-2.17-3.83-2.17-.43-1.09-1.05-1.38-1.05-1.38-.86-.59.07-.58.07-.58.96.07 1.46.99 1.46.99.85 1.45 2.23 1.03 2.77.79.09-.62.33-1.04.6-1.28-2.5-.28-5.12-1.25-5.12-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .94-.3 3.09 1.15.9-.25 1.86-.38 2.81-.38.95 0 1.91.13 2.81.38 2.15-1.45 3.09-1.15 3.09-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.34.3.65.88.65 1.77v2.63c0 .69.75 1.13 1.36.8A10.01 10.01 0 0022 12c0-5.52-4.48-10-10-10z" />
            </svg>
          </div>
          <div>
            <span className="footer-name">MarViva Chimbote</span> © 2024. Todos los
            derechos reservados.
          </div>
        </div>

        <nav className="footer-links">
          <a href="#">Términos de servicio</a>
          <a href="#">Política de privacidad</a>
          <a href="#">Contacto y Soporte</a>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;