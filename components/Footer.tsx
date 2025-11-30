import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-8 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Barbería El Corte Cusco. Todos los derechos reservados.
        </p>
        <p className="text-zinc-700 text-xs mt-2">
          Diseñado para Demo
        </p>
      </div>
    </footer>
  );
};

export default Footer;