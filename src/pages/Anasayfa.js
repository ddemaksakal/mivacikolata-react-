import React from 'react';
import Slider from 'react-slick';
import { Link } from 'react-router-dom';
import './Anasayfa.css';

import slider1 from '../images/slider1.jpg';
import tablet from '../images/tablet1.jpg';
import damla from '../images/damla1.jpg';
import sos from '../images/sos1.jpg';

const Anasayfa = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    fade: true,
  };

  return (
    <div className="anasayfa">
      <Slider {...settings}>
        <div>
          <img src={slider1} alt="Miva Çikolata" className="slider-image" />
        </div>
      </Slider>

      <section className="product-categories">
        <div className="category-item">
          <Link to="/urunlerimiz">
            <img src={tablet} alt="Tablet Çikolata" />
            <h3>TABLET ÇİKOLATA</h3>
          </Link>
        </div>
        <div className="category-item">
          <Link to="/urunlerimiz">
            <img src={damla} alt="Damla Çikolata" />
            <h3>DAMLA ÇİKOLATA</h3>
          </Link>
        </div>
        <div className="category-item">
          <Link to="/urunlerimiz">
            <img src={sos} alt="Sos Çikolata" />
            <h3>SOS ÇİKOLATA</h3>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Anasayfa;
