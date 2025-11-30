import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Map from './components/Map';
import ContactActions from './components/ContactActions';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#111] text-white selection:bg-whatsapp selection:text-white">
      <Navbar />
      <Hero />
      <Services />
      <Testimonials />
      <Map />
      <ContactActions />
      <Footer />
      
      {/* Sticky Mobile CTA (Visible only on scroll if needed, but Hero has giant button) */}
      {/* Keeping it simple as requested without extra sticky elements covering content */}
    </div>
  );
};

export default App;