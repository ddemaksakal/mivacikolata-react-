import React from 'react';
import './Iletisim.css';

const Iletisim = () => {
  return (
    <div className="iletisim-container">
      <h2>İLETİŞİM</h2>
      <div className="iletisim-content">
        <div className="iletisim-form">
          <form>
            <input type="text" placeholder="Adınız Soyadınız" required />
            <input type="email" placeholder="E-posta Adresiniz" required />
            <input type="text" placeholder="Konu" required />
            <textarea placeholder="Mesajınız" rows="6" required></textarea>
            <button type="submit">GÖNDER</button>
          </form>
        </div>
        <div className="iletisim-map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3010.852339033663!2d28.97479231538948!3d41.01358267929985!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab9e8a3a4b3c9%3A0x54e6f1c8c3e5b6c!2sSultanahmet%20Meydan%C4%B1!5e0!3m2!1str!2str!4v1665772919674!5m2!1str!2str"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Iletisim;
