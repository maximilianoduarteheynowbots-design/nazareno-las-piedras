
import React from 'react';
import { Heart, Users, ShieldCheck, Globe } from 'lucide-react';

const InfoSection: React.FC = () => {
  const values = [
    {
      icon: <Heart className="text-red-500" />,
      title: "Santidad de Corazón",
      description: "Buscamos ser como Jesús, permitiendo que el Espíritu Santo transforme nuestras vidas."
    },
    {
      icon: <Users className="text-blue-500" />,
      title: "Cuerpo de Cristo",
      description: "Somos una familia de fe en Las Piedras que crece unida y se apoya en toda circunstancia."
    },
    {
      icon: <Globe className="text-green-500" />,
      title: "Misión Global",
      description: "Formamos parte de una iglesia internacional comprometida con llevar el evangelio a todo el mundo."
    },
    {
      icon: <ShieldCheck className="text-blue-700" />,
      title: "Verdad Doctrina",
      description: "Fieles a la Palabra de Dios y a nuestras raíces de santidad wesleyana."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-blue-700 font-semibold tracking-widest uppercase text-sm mb-2">Nuestra Identidad</h2>
        <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Misión Nazarena</h3>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Nuestra misión es "hacer discípulos semejantes a Cristo en las naciones", comenzando aquí mismo en nuestra querida ciudad de Las Piedras.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {values.map((val, idx) => (
          <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="mb-6 p-3 bg-gray-50 rounded-xl w-fit">
              {React.cloneElement(val.icon as React.ReactElement, { size: 32 })}
            </div>
            <h4 className="text-xl font-bold text-gray-900 mb-3">{val.title}</h4>
            <p className="text-gray-600 leading-relaxed">
              {val.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-20 bg-blue-700 rounded-3xl overflow-hidden shadow-2xl">
        <div className="flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-12 lg:p-20 text-white">
            <h3 className="text-3xl font-bold mb-6">Nuestro Compromiso</h3>
            <p className="text-blue-100 text-lg mb-8 leading-relaxed">
              "Trabajar activamente en Las Piedras para que cada persona tenga un encuentro personal con Dios y encuentre en nuestra iglesia un lugar de pertenencia y propósito."
            </p>
            <div className="flex items-center space-x-6">
              <div>
                <p className="text-3xl font-bold">Uruguay</p>
                <p className="text-blue-200 text-sm">Distrito Norte</p>
              </div>
              <div className="w-px h-10 bg-blue-400/50"></div>
              <div>
                <p className="text-3xl font-bold">100%</p>
                <p className="text-blue-200 text-sm">Compromiso local</p>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 relative h-80 lg:h-auto">
            <img 
              src="https://images.unsplash.com/photo-1544427920-c49ccfb85579?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Adoración"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoSection;
