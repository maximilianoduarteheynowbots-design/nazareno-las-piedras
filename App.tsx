
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InfoSection from './components/InfoSection';
import CampDetails from './components/CampDetails';
import Location from './components/Location';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatAssistant from './components/ChatAssistant';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar isScrolled={isScrolled} />
      
      <main className="flex-grow">
        <section id="inicio">
          <Hero />
        </section>

        <section id="nosotros" className="py-20 bg-gray-50">
          <InfoSection />
        </section>

        <section id="campamento" className="py-20 bg-white">
          <CampDetails />
        </section>

        <section id="ubicacion" className="py-20 bg-gray-50">
          <Location />
        </section>

        <section id="contacto" className="py-20 bg-white">
          <Contact />
        </section>
      </main>

      <Footer />
      
      {/* AI assistant for church related questions */}
      <ChatAssistant />
    </div>
  );
};

export default App;
