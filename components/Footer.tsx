
import React from 'react';
import { Cross, Facebook, Instagram, Youtube, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-20 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 text-white mb-6">
              <div className="p-1 rounded-full bg-blue-700 text-white">
                <Cross size={20} />
              </div>
              <span className="text-xl font-bold tracking-tight uppercase">
                Nazareno <span className="text-blue-500 font-light">LP</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Iglesia del Nazareno de Las Piedras. Formamos parte de la familia nazarena en Uruguay, llevando esperanza a nuestra comunidad.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-500 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-pink-500 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-red-500 transition-colors"><Youtube size={20} /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Menú</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#inicio" className="hover:text-white transition-colors">Inicio</a></li>
              <li><a href="#nosotros" className="hover:text-white transition-colors">Nosotros</a></li>
              <li><a href="#campamento" className="hover:text-white transition-colors">Campamento Carnaval</a></li>
              <li><a href="#contacto" className="hover:text-white transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Áreas de Servicio</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">JNI (Jóvenes)</a></li>
              <li><a href="#" className="hover:text-white transition-colors">DNI (Discipulado)</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Misiones Nazarenas</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Compasión</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Ubicación</h4>
            <p className="text-sm mb-4">Las Piedras, Canelones, Uruguay.</p>
            <div className="flex flex-col space-y-2">
               <p className="text-xs italic">"Una iglesia de santidad en el corazón de la ciudad."</p>
               <button className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-3 rounded-xl font-bold text-sm transition-all mt-4">
                Visítanos
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs space-y-4 md:space-y-0">
          <p>© 2024 Iglesia del Nazareno Las Piedras - Uruguay. Todos los derechos reservados.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white">Avisos Legales</a>
            <a href="#" className="hover:text-white">Nazareno Global</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
