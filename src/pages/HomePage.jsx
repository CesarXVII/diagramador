import { RocketLaunchIcon } from '@heroicons/react/24/solid';
import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    // Contenedor principal: Fondo gradient masculino
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-gray-900 p-4">
      <div className="max-w-2xl w-full p-12 rounded-3xl bg-gray-800/90 backdrop-blur-lg shadow-2xl border border-gray-700/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20">
        
        {/* Header con elementos decorativos */}
        <div className="mb-12 flex flex-col items-center">
          {/* Elemento decorativo hexagonal */}
          <div className="relative mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg transform rotate-45">
              <div className="w-16 h-16 bg-gray-800 flex items-center justify-center transform -rotate-45">
                <svg className="w-8 h-8 text-cyan-400" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1h8v8H1V1zm2 2v4h4V3H3zm12-2h8v8h-8V1zm2 2v4h4V3h-4zM1 13h8v8H1v-8zm2 2v4h4v-4H3zm12-2h8v8h-8v-8zm2 2v4h4v-4h-4z"/>
                </svg>
              </div>
            </div>
            {/* Partículas decorativas */}
            <div className="absolute -top-2 -right-2 w-5 h-5 bg-amber-500 rounded-full animate-pulse"></div>
            <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-emerald-400 rounded-full animate-bounce"></div>
          </div>
        </div>

        {/* Título principal con gradiente */}
        <div className="text-center mb-8">
          <h1 className="text-5xl lg:text-6xl font-black mb-4 bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            DIAGRAMADOR
          </h1>
          
          {/* Subtítulo */}
          <p className="text-lg text-gray-300 font-medium mb-2">
          </p>
        </div>

        {/* Descripción */}
        <div className="mb-12 text-center">
          <p className="text-gray-400 text-lg leading-relaxed">
            <br className="hidden sm:block" />
          </p>
        </div>

        {/* Botón de acción con diseño masculino */}
        <div className="flex justify-center">
          <Link 
            to="/board"
            className="group relative overflow-hidden transition-all duration-500 ease-out inline-flex items-center justify-center gap-4 px-12 py-5 text-xl font-bold rounded-2xl 
                       bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white 
                       shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-cyan-500/40 
                       transform hover:scale-105 active:scale-95 border border-cyan-400/30"
          >
            {/* Efecto de brillo al hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
            
            {/* Icono animado */}
            <RocketLaunchIcon className="h-7 w-7 transition-transform duration-300 group-hover:translate-y-[-2px]" />
            
            {/* Texto del botón */}
            <span className="relative">Iniciar Proyecto</span>
          </Link>
        </div>

        {/* Badge de características */}
        <div className="mt-12 flex justify-center gap-6 text-sm">
          <span className="bg-gray-700/50 text-cyan-400 px-4 py-2 rounded-full border border-cyan-400/20">
            ✓ Profesional
          </span>
          <span className="bg-gray-700/50 text-blue-400 px-4 py-2 rounded-full border border-blue-400/20">
            ✓ Preciso
          </span>
          <span className="bg-gray-700/50 text-emerald-400 px-4 py-2 rounded-full border border-emerald-400/20">
            ✓ Eficiente
          </span>
        </div>

        {/* Elementos decorativos adicionales */}
        <div className="absolute top-10 left-10 w-4 h-4 bg-blue-500 rounded-full opacity-40 animate-pulse"></div>
        <div className="absolute bottom-20 right-16 w-6 h-6 bg-cyan-500 rounded-full opacity-30 animate-bounce delay-300"></div>
        <div className="absolute top-32 right-20 w-3 h-3 bg-emerald-500 rounded-full opacity-50 animate-pulse delay-700"></div>

      </div>
    </div>
  );
};

export default HomePage;