
import React from 'react';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';

const Location: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-blue-700 font-semibold tracking-widest uppercase text-sm mb-2">Visítanos</h2>
        <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">¿Dónde estamos en Las Piedras?</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 h-full">
            <h4 className="text-xl font-bold mb-8 text-gray-900">Información de contacto</h4>
            
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <MapPin className="text-blue-700 mt-1" size={24} />
                <div>
                  <h5 className="font-bold text-gray-900">Dirección</h5>
                  <p className="text-gray-600 text-sm">Calle Elías Regules esq. Garibaldi, Las Piedras, Canelones, Uruguay</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="text-blue-700 mt-1" size={24} />
                <div>
                  <h5 className="font-bold text-gray-900">Horarios de Reunión</h5>
                  <p className="text-gray-600 text-sm">Domingos de Celebración: 10:30 AM</p>
                  <p className="text-gray-600 text-sm">Jueves de Oración: 19:30 PM</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="text-blue-700 mt-1" size={24} />
                <div>
                  <h5 className="font-bold text-gray-900">Teléfono</h5>
                  <p className="text-gray-600 text-sm">+598 2 364 0000</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Mail className="text-blue-700 mt-1" size={24} />
                <div>
                  <h5 className="font-bold text-gray-900">Email</h5>
                  <p className="text-gray-600 text-sm">laspiedras@nazareno.org.uy</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-gray-200 rounded-2xl h-full min-h-[400px] overflow-hidden relative border border-gray-200 shadow-inner">
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
               <img 
                 src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                 alt="Las Piedras Uruguay"
                 className="w-full h-full object-cover opacity-60"
               />
               <div className="absolute z-10 p-6 bg-white rounded-2xl shadow-xl flex items-center space-x-4">
                 <div className="w-12 h-12 bg-blue-700 rounded-full flex items-center justify-center text-white">
                   <MapPin size={24} />
                 </div>
                 <div>
                   <h5 className="font-bold text-gray-900">Nazareno Las Piedras</h5>
                   <p className="text-xs text-gray-500">Canelones, Uruguay</p>
                   <button className="text-blue-700 text-sm font-semibold hover:underline mt-1">Cómo llegar</button>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Location;
