import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

const Hero: React.FC = () => {
  return (
    <div id="inicio" className="relative h-screen min-h-[600px] flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1578639519519-834d916aa335?q=80&w=2070&auto=format&fit=crop')" 
        }}
      >
        <div className="absolute inset-0 bg-black/70 bg-gradient-to-b from-black/80 via-black/50 to-[#111]"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <div className="inline-block px-3 py-1 mb-4 border border-whatsapp/50 rounded-full bg-whatsapp/10 backdrop-blur-md">
          <span className="text-whatsapp font-semibold tracking-wider text-sm">BARBERÍA PREMIUM</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight tracking-tight">
          <span className="text-whatsapp">🪒</span> Cortes profesionales <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-400">
            Cusco Centro
          </span>
        </h1>
        
        <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light">
          Especialistas en Fade, Barba y Estilo Urbano. La mejor experiencia de barbería en el corazón de la ciudad.
        </p>
        
        <a 
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center gap-3 bg-whatsapp hover:bg-whatsapp-dark text-white text-xl md:text-2xl font-bold py-5 px-10 rounded-full transition-all duration-300 hover:scale-105 shadow-[0_0_40px_-10px_rgba(37,211,102,0.5)]"
        >
          <MessageCircle className="w-8 h-8 fill-current" />
          <span>RESERVAR AHORA</span>
          <div className="absolute inset-0 rounded-full ring-2 ring-white/20 group-hover:ring-white/40 transition-all"></div>
        </a>
      </div>
    </div>
  );
};

export default Hero;