
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="container mx-auto px-6 py-8 text-center text-slate-500">
        <p>
          &copy; {new Date().getFullYear()} Felipe Mateos. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
