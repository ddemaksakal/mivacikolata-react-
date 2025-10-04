import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhone, FaEnvelope, FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import './Header.css';
import logo from '../images/logo.png';

const Header = () => {
  return (
    <header className="site-header">
      <div className="header-top">
        <div className="container">
          <div className="header-top-left">
            <a href="tel:02121234567"><FaPhone /> +90 212 123 45 67</a>
            <a href="mailto:info@mivacikolata.com"><FaEnvelope /> info@mivacikolata.com</a>
          </div>
          <div className="header-top-right">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
          </div>
        </div>
      </div>
      <div className="header-main">
        <div className="container">
          <nav className="main-nav">
            <ul className="nav-left">
              <li><Link to="/">Anasayfa</Link></li>
              <li><Link to="/kurumsal">Kurumsal</Link></li>
              <li><Link to="/urunlerimiz">Ürünlerimiz</Link></li>
            </ul>
            <div className="logo-container">
              <Link to="/"><img src={logo} alt="Miva Çikolata" className="logo" /></Link>
            </div>
            <ul className="nav-right">
              <li><Link to="/sertifikalar">Sertifikalarımız</Link></li>
              <li><Link to="/iletisim">İletişim</Link></li>
              {/* Add other links like blog, etc. if needed */}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
