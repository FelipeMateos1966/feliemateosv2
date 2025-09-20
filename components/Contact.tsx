
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contacto" className="py-20 sm:py-28">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          ¿Listo para empezar?
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
          Estoy aquí para ayudarte a llevar tu negocio al siguiente nivel.
          Contáctame para una consulta inicial sin compromiso y descubramos
          cómo podemos trabajar juntos.
        </p>
        <div className="mt-10">
          <a
            href="mailto:contacto@felipemateos.com"
            className="inline-block rounded-md bg-sky-600 px-8 py-4 text-lg font-semibold text-white shadow-sm hover:bg-sky-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 transition-transform duration-300 hover:scale-105"
          >
            contacto@felipemateos.com
          </a>
        </div>
        <div className="mt-8 text-slate-600">
          <p>O encuéntrame en LinkedIn:</p>
          <a
            href="https://www.linkedin.com/in/felipe-mateos-placeholder"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-sky-600 hover:text-sky-500"
          >
            linkedin.com/in/felipemateos
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
