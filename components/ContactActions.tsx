import React from 'react';
import { MessageCircle, Phone, Instagram, MapPin, QrCode, Video } from 'lucide-react';
import { WHATSAPP_LINK, WHATSAPP_NUMBER } from '../constants';

const ContactActions: React.FC = () => {
  const actions = [
    { 
      label: "WhatsApp", 
      icon: MessageCircle, 
      color: "bg-[#25D366] hover:bg-[#1DA851]", 
      href: WHATSAPP_LINK,
      text: "text-white"
    },
    { 
      label: "Llamar", 
      icon: Phone, 
      color: "bg-blue-600 hover:bg-blue-700", 
      href: `tel:+${WHATSAPP_NUMBER}`,
      text: "text-white"
    },
    { 
      label: "Instagram", 
      icon: Instagram, 
      color: "bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] hover:opacity-90", 
      href: "#",
      text: "text-white"
    },
    { 
      label: "TikTok", 
      icon: Video, 
      color: "bg-black border border-zinc-700 hover:bg-zinc-900", 
      href: "#",
      text: "text-white"
    },
    { 
      label: "Yape / Plin", 
      icon: QrCode, 
      color: "bg-[#742384] hover:bg-[#5a1b66]", 
      href: "#",
      text: "text-white"
    },
    { 
      label: "Cómo llegar", 
      icon: MapPin, 
      color: "bg-gray-700 hover:bg-gray-600", 
      href: "https://maps.google.com",
      text: "text-white"
    }
  ];

  return (
    <section id="contacto" className="py-20 bg-zinc-900 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Contacto Directo</h2>
          <p className="text-gray-400">Elige tu forma de contactarnos</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {actions.map((action, index) => (
            <a
              key={index}
              href={action.href}
              target="_blank"
              rel="noreferrer"
              className={`${action.color} ${action.text} p-6 rounded-2xl flex flex-col items-center justify-center gap-3 transition-transform hover:scale-105 active:scale-95 group shadow-lg`}
            >
              <action.icon className="w-8 h-8 group-hover:animate-bounce" />
              <span className="font-semibold text-sm md:text-base">{action.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactActions;