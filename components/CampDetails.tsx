
import React from 'react';
import { Calendar, MapPin, Coffee, Zap, Music, Utensils } from 'lucide-react';

const CampDetails: React.FC = () => {
  const activities = [
    { icon: <Music size={20} />, text: "Noches de Adoración" },
    { icon: <Zap size={20} />, text: "Talleres Creativos" },
    { icon: <Coffee size={20} />, text: "Tiempo de Convivencia" },
    { icon: <Utensils size={20} />, text: "Buffet Completo" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row gap-16 items-center">
        <div className="lg:w-1/2">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Campamento 2026"
              className="rounded-3xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hidden sm:block">
              <p className="text-blue-600 font-bold text-2xl">¡Quedan 50 cupos!</p>
              <p className="text-gray-500 text-sm">Reserva tu lugar hoy mismo</p>
            </div>
          </div>
        </div>

        <div className="lg:w-1/2">
          <h2 className="text-blue-600 font-semibold tracking-widest uppercase text-sm mb-2">Lo que se viene</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Campamento Carnaval 2026: "Renacer"</h3>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Prepárate para 4 días inolvidables de desconexión del mundo y conexión con Dios. Un espacio diseñado para jóvenes, adultos y familias que buscan renovar sus fuerzas.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
                <Calendar size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Fecha</h4>
                <p className="text-gray-600">14 al 17 de Febrero, 2026</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Ubicación</h4>
                <p className="text-gray-600">Centro de Retiros "Santuario Verde"</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-2xl mb-8">
            <h4 className="font-bold text-gray-900 mb-4">¿Qué incluye?</h4>
            <div className="grid grid-cols-2 gap-4">
              {activities.map((item, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-gray-700">
                  <span className="text-blue-600">{item.icon}</span>
                  <span className="text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full sm:w-auto px-10 py-5 bg-gray-900 hover:bg-black text-white rounded-xl font-bold transition-all shadow-lg text-lg flex items-center justify-center space-x-3">
            <span>Quiero inscribirme ahora</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CampDetails;
