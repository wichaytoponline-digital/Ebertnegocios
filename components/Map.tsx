import React from 'react';
import { MapPin, Clock } from 'lucide-react';
import { MAP_EMBED_URL } from '../constants';

const Map: React.FC = () => {
  return (
    <section className="py-20 bg-[#111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl font-bold text-white mb-6">
              ¿Dónde <span className="text-whatsapp">Ubicarnos?</span>
            </h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-zinc-800 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-whatsapp" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Cusco Centro Histórico</h3>
                  <p className="text-gray-400">Calle Plateros 326, 2do Piso.<br/>A media cuadra de la Plaza de Armas.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-zinc-800 p-3 rounded-lg">
                  <Clock className="w-6 h-6 text-whatsapp" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Horario de Atención</h3>
                  <p className="text-gray-400">Lunes a Sábado: 9:00 AM - 9:00 PM</p>
                  <p className="text-gray-400">Domingos: Previa Cita</p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 h-[400px] bg-zinc-800 rounded-2xl overflow-hidden border border-zinc-700 shadow-2xl">
            <iframe
              src={MAP_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Barbería El Corte Cusco"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Map;