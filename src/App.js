import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Anasayfa from './pages/Anasayfa';
import Kurumsal from './pages/Kurumsal';
import Urunlerimiz from './pages/Urunlerimiz';
import Sertifikalar from './pages/Sertifikalar';
import Iletisim from './pages/Iletisim';
import './App.css';

function App() {
  return (
    <Router>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Anasayfa />} />
          <Route path="/kurumsal" element={<Kurumsal />} />
          <Route path="/urunlerimiz" element={<Urunlerimiz />} />
          <Route path="/sertifikalar" element={<Sertifikalar />} />
          <Route path="/iletisim" element={<Iletisim />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
