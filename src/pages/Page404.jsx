import React from 'react';
import { Link } from 'react-router-dom';
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline'; // Icono moderno para errores

const Page404 = () => {
  return (
    // Contenedor principal: Fondo oscuro coherente con el resto de la app
    <section className="min-h-screen flex items-center justify-center bg-gray-900 text-white p-4">
      <div className="mx-auto max-w-lg text-center p-8 bg-gray-800 rounded-xl shadow-2xl border border-gray-700/50">
        
        {/* Icono de error */}
        <ExclamationTriangleIcon className="w-20 h-20 mx-auto text-red-500 mb-6" />

        {/* Número 404 Estilizado */}
        <h1 className="mb-4 text-8xl md:text-9xl font-extrabold tracking-tight text-cyan-400 opacity-70">
          404
        </h1>
        
        {/* Título Principal */}
        <p className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
          Página no encontrada.
        </p>
        
        {/* Mensaje Descriptivo */}
        <p className="mb-8 text-lg font-light text-gray-400">
          Lo sentimos, no pudimos encontrar la página que buscas. El enlace podría estar roto o la página eliminada.
        </p>
        
        {/* Botón de Retorno al Inicio (Estilo Cian) */}
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-lg font-bold rounded-lg 
                     text-gray-900 bg-cyan-500 hover:bg-cyan-400 
                     shadow-md shadow-cyan-500/40 hover:shadow-lg hover:shadow-cyan-400/40
                     focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 transition duration-300 ease-in-out"
        >
          Volver a la Página de Inicio
        </Link>
      </div>
    </section>
  );
};

export default Page404;