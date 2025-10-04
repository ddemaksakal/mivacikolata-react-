import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import './Footer.css';
import logo from '../images/logo.png';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-column about">
            <img src={logo} alt="Miva Çikolata" className="footer-logo" />
            <p>Kaliteli kakao çekirdeklerinden üretilen eşsiz lezzetler. Miva Çikolata, bir tutkunun eseridir.</p>
            <div className="social-media">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FaLinkedinIn /></a>
            </div>
          </div>
          <div className="footer-column links">
            <h4>Hızlı Menü</h4>
            <ul>
              <li><Link to="/">Anasayfa</Link></li>
              <li><Link to="/kurumsal">Kurumsal</Link></li>
              <li><Link to="/urunlerimiz">Ürünlerimiz</Link></li>
              <li><Link to="/sertifikalar">Sertifikalarımız</Link></li>
              <li><Link to="/iletisim">İletişim</Link></li>
            </ul>
          </div>
          <div className="footer-column contact">
            <h4>İletişim</h4>
            <p>Adres: Örnek Mah. Örnek Cad. No:123, İstanbul</p>
            <p>Telefon: +90 212 123 45 67</p>
            <p>Email: info@mivacikolata.com</p>
          </div>
          <div className="footer-column newsletter">
            <h4>E-Bülten</h4>
            <p>Yeniliklerden ve kampanyalardan haberdar olmak için abone olun.</p>
            <form>
              <input type="email" placeholder="E-posta adresiniz" />
              <button type="submit">Abone Ol</button>
            </form>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 Miva Çikolata. Tüm Hakları Saklıdır.</p>
      </div>
    </footer>
  );
};

export default Footer;
