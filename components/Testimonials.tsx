import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonios" className="py-20 bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Clientes <span className="text-whatsapp">Satisfechos</span>
          </h2>
          <p className="text-gray-400">Lo que dicen de nosotros en Google Maps</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <div 
              key={item.id} 
              className="bg-black p-8 rounded-2xl border border-zinc-800 relative"
            >
              <div className="absolute -top-4 left-8 bg-whatsapp p-2 rounded-lg">
                <Quote className="w-5 h-5 text-white fill-current" />
              </div>
              
              <div className="flex gap-1 mb-4 text-accent mt-2">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              
              <p className="text-gray-300 mb-6 text-lg italic leading-relaxed">"{item.text}"</p>
              
              <div className="flex items-center justify-between border-t border-zinc-800 pt-4">
                <span className="font-bold text-white">{item.name}</span>
                <span className="text-xs text-gray-500">{item.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;