import React from 'react';
import { SERVICES } from '../constants';
import { Scissors, Zap, User, Smile } from 'lucide-react';

const iconMap: Record<string, React.FC<any>> = {
  scissors: Scissors,
  zap: Zap,
  user: User,
  smile: Smile
};

const Services: React.FC = () => {
  return (
    <section id="servicios" className="py-20 bg-[#111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Nuestros <span className="text-whatsapp">Precios</span>
          </h2>
          <div className="h-1 w-20 bg-whatsapp mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <div 
                key={service.id}
                className="group relative bg-zinc-900 border border-zinc-800 p-8 rounded-2xl hover:border-whatsapp/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(37,211,102,0.1)]"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Icon className="w-24 h-24 text-whatsapp" />
                </div>
                
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-zinc-800 rounded-xl flex items-center justify-center mb-6 group-hover:bg-whatsapp group-hover:text-white transition-colors duration-300">
                    <Icon className="w-7 h-7 text-whatsapp group-hover:text-white transition-colors" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-gray-400 mb-6 text-sm min-h-[40px]">{service.description}</p>
                  
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-bold text-whatsapp tracking-tight">{service.price}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;