
import React from 'react';

const ServiceCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}> = ({ icon, title, description, features }) => (
  <div className="bg-white p-8 rounded-lg shadow-lg border border-slate-200 h-full flex flex-col">
    <div className="flex-shrink-0">{icon}</div>
    <h3 className="mt-4 text-xl font-semibold text-slate-900">{title}</h3>
    <p className="mt-2 text-slate-600 flex-grow">{description}</p>
    <ul className="mt-6 space-y-2">
      {features.map((feature, index) => (
        <li key={index} className="flex items-start">
          <svg
            className="w-5 h-5 text-sky-500 mr-2 flex-shrink-0 mt-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            ></path>
          </svg>
          <span className="text-slate-700">{feature}</span>
        </li>
      ))}
    </ul>
  </div>
);

const Services: React.FC = () => {
  return (
    <section id="servicios" className="bg-white py-20 sm:py-28">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Servicios a tu medida
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            Soluciones diseñadas para potenciar la eficiencia y la toma de
            decisiones en tu empresa.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <ServiceCard
            icon={
              <div className="bg-sky-100 text-sky-600 p-3 rounded-md inline-block">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
            }
            title="Inteligencia de Negocios (BI)"
            description="Transformo tus datos en visualizaciones interactivas y reportes claros que te permiten entender el rendimiento de tu negocio y tomar decisiones informadas."
            features={[
              'Diseño y desarrollo de Dashboards (Power BI, Tableau)',
              'Creación de procesos ETL para la integración de datos',
              'Análisis de datos y modelado',
              'Métricas y KPIs clave para tu negocio',
            ]}
          />
          <ServiceCard
            icon={
              <div className="bg-sky-100 text-sky-600 p-3 rounded-md inline-block">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
              </div>
            }
            title="Automatización de Procesos"
            description="Identifico y automatizo tareas manuales y repetitivas, liberando a tu equipo para que se enfoque en actividades de mayor valor estratégico."
            features={[
              'Automatización Robótica de Procesos (RPA)',
              'Optimización y digitalización de flujos de trabajo',
              'Integración de sistemas y aplicaciones',
              'Scripts personalizados para extracción de datos',
            ]}
          />
        </div>
      </div>
    </section>
  );
};

export default Services;
