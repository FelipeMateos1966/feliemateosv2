import React from 'react';

const About: React.FC = () => {
  return (
    <section id="sobre-mi" className="py-20 sm:py-28">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-2">
            <img
              src="https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=600&h=600&auto=format&fit=crop&ixlib=rb-4.0.3"
              alt="Visualización de datos y automatización de procesos"
              className="rounded-lg shadow-xl w-full aspect-square object-cover"
            />
          </div>
          <div className="md:col-span-3">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Hola, soy Felipe Mateos
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Consultor especializado en Inteligencia de Negocios y Automatización de Procesos.
            </p>
            <div className="mt-6 space-y-4 text-slate-700">
              <p>
                Con más de 8 años de experiencia en el sector tecnológico, mi
                misión es ayudar a las organizaciones a aprovechar el poder de
                sus datos. Convierto información compleja en insights claros y
                accionables que no solo optimizan la operativa diaria, sino que
                también impulsan el crecimiento y la innovación.
              </p>
              <p>
                Mi enfoque es colaborativo y centrado en resultados. Trabajo de
                cerca con cada cliente para entender sus desafíos únicos y
                diseñar soluciones a medida que generan un impacto real y
                sostenible.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;