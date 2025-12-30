
import React from 'react';
import Countdown from './Countdown';

const Hero: React.FC = () => {
  // Target date: Saturday, Feb 14, 2026 (Carnival starts)
  const targetDate = new Date('2026-02-14T00:00:00').getTime();

  return (
    <div className="relative h-screen min-h-[700px] flex items-center justify-center bg-church overflow-hidden">
      <div className="absolute inset-0 bg-black/40"></div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p className="text-blue-400 font-semibold tracking-widest uppercase mb-4 animate-fade-in">
          Iglesia del Nazareno - Las Piedras
        </p>
        <h1 className="text-5xl md:text-7xl text-white font-bold mb-6 leading-tight">
          Llamados a la Santidad y al Servicio
        </h1>
        <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
          Somos una comunidad cristiana en Las Piedras, Uruguay, dedicada a vivir la gran comisión y transformar vidas en nuestra ciudad.
        </p>
        
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 inline-block w-full max-w-2xl">
          <h3 className="text-white text-lg font-medium mb-4 uppercase tracking-wider">
            Campamento de Carnaval 2026: <span className="text-blue-300">"Nuevos Comienzos"</span>
          </h3>
          <Countdown targetDate={targetDate} />
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#campamento"
            className="w-full sm:w-auto px-8 py-4 bg-blue-700 hover:bg-blue-800 text-white rounded-full font-semibold transition-all shadow-lg hover:shadow-blue-500/25"
          >
            Inscribirse al Campamento
          </a>
          <a
            href="#nosotros"
            className="w-full sm:w-auto px-8 py-4 bg-white/20 hover:bg-white/30 text-white border border-white/30 backdrop-blur-sm rounded-full font-semibold transition-all"
          >
            Nuestra Historia
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
