import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white text-center py-4">
      <div className="container">
        <p className="mb-2">© 2026 My Website</p>

        <div>
          <a href="#" className="text-white me-3">
            <i className="fab fa-facebook"></i>
          </a>
          <a href="#" className="text-white me-3">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="#" className="text-white">
            <i className="fab fa-linkedin"></i>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;