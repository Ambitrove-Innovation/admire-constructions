import React, { useState, useEffect } from 'react';
import { Navbar, Footer, FloatingWhatsApp, MobileStickyCTA } from './components/Layout';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { Gallery } from './pages/Gallery';
import { Support } from './pages/Support';
import { Contact } from './pages/Contact';

export default function App() {
  const [activePage, setActivePage] = useState('home');

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home setActivePage={setActivePage} />;
      case 'services':
        return <Services />;
      case 'gallery':
        return <Gallery />;
      case 'support':
        return <Support />;
      case 'contact':
        return <Contact />;
      default:
        return <Home setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      
      <div className="grow">
        {renderPage()}
      </div>

      <Footer />
      
      <FloatingWhatsApp />
    </div>
  );
}
