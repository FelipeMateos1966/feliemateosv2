
import React from 'react';

const Hero: React.FC = () => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const href = e.currentTarget.getAttribute('href');
    if (!href) return;

    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section id="inicio" className="bg-white py-24 sm:py-32">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight tracking-tighter">
          Transformando Datos en{' '}
          <span className="text-sky-600">Decisiones Estratégicas</span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-slate-600">
          Ayudo a las empresas a optimizar sus procesos y a descubrir insights
          valiosos a través de la inteligencia de negocios y la automatización.
        </p>
        <div className="mt-10 flex justify-center gap-x-6">
          <a
            href="#contacto"
            onClick={handleLinkClick}
            className="rounded-md bg-sky-600 px-4 py-3 text-base font-semibold text-white shadow-sm hover:bg-sky-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 transition-colors duration-300"
          >
            Hablemos de tu proyecto
          </a>
          <a
            href="#servicios"
            onClick={handleLinkClick}
            className="rounded-md px-4 py-3 text-base font-semibold leading-6 text-slate-700 hover:bg-slate-100 transition-colors duration-300"
          >
            Mis servicios <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
