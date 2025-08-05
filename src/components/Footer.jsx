import React from 'react';
import './footer.css';

function Footer() {
  return (
    <footer className="footer mt-auto">
      <div className="container py-4 d-flex flex-column flex-md-row justify-content-between align-items-center">
        <div className="text-center text-md-start mb-2 mb-md-0">
          <span className="footer-brand">Trendy LMS</span> &copy; {new Date().getFullYear()} All rights reserved.
        </div>
        <div className="footer-links text-center text-md-end">
          <a href="#privacy" className="footer-link">Privacy Policy</a>
          <a href="#terms" className="footer-link ms-3">Terms</a>
          <a href="#contact" className="footer-link ms-3">Contact</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
