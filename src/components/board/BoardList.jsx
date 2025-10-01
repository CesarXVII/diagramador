import React from 'react';
import { useNavigate } from 'react-router-dom';

const BoardList = ({ boards, user, onInvite, onEdit, onDelete }) => {
  const navigate = useNavigate();

  // --- Dark Mode Styles ---
  // Estilos de la tarjeta de tablero
  const boardItemClasses = "flex p-4 rounded-xl items-center border border-gray-700 bg-gray-800 transition-all duration-300 shadow-xl hover:shadow-cyan-500/20 flex-col sm:flex-row";
  
  // Estilos personalizados para botones en Dark Mode
  // 'Ver' es la acción principal (Cyan)
  const viewButtonClasses = "px-3 py-2 text-sm rounded-lg font-semibold flex items-center gap-1 bg-cyan-600 text-white shadow-md hover:bg-cyan-500 transition duration-200 whitespace-nowrap";
  // 'Invitar' usa un color secundario (Emerald)
  const inviteButtonClasses = "px-3 py-2 text-sm rounded-lg font-semibold flex items-center gap-1 bg-emerald-600 text-white shadow-md hover:bg-emerald-500 transition duration-200 whitespace-nowrap";
  // 'Editar' usa un color neutral (Gray)
  const editButtonClasses = "px-3 py-2 text-sm rounded-lg font-semibold flex items-center gap-1 bg-gray-600 text-white shadow-md hover:bg-gray-500 transition duration-200 whitespace-nowrap";
  // 'Eliminar' mantiene el color de peligro (Red)
  const deleteButtonClasses = "px-3 py-2 text-sm rounded-lg font-semibold flex items-center gap-1 bg-red-600 text-white shadow-md hover:bg-red-500 transition duration-200 whitespace-nowrap";


  // Si no hay tableros, mostramos un mensaje "vacío"
  if (boards.length === 0) {
    return (
      <div className="text-center py-12 px-6 bg-gray-700 rounded-xl shadow-inner border border-gray-600">
        <p className="text-gray-300 text-xl font-medium mb-2">No hay tableros disponibles</p>
        <p className="text-sm text-gray-400">
          Crea un nuevo tablero usando el botón de arriba para comenzar tu gestión.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {boards.map((board) => {
        const isHost = board.host === user?.email;

        return (
          <div
            key={board.id}
            className={boardItemClasses}
          >
            {/* Información del tablero */}
            <div className="flex-1 mb-3 sm:mb-0">
              <h3 className="text-xl font-bold text-white mb-1 leading-tight">
                {board.description}
              </h3>
              <p className="text-sm text-gray-400 mt-1">
                Creado por: <span className="font-medium text-gray-300">{board.host}</span>
              </p>
            </div>

            {/* Botones de acción */}
            <div className="flex items-center gap-2 mt-2 sm:mt-0 flex-wrap justify-end sm:justify-start">
              
              {/* Botón Ver Tablero (Primary Action - Cyan) */}
              <button
                onClick={() => navigate(`/board/${board.id}`)}
                className={viewButtonClasses}
                title="Ver Tablero"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2" 
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" 
                  />
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5
                        c4.478 0 8.268 2.943 9.542 7
                        -1.274 4.057-5.064 7-9.542 7
                        -4.477 0-8.268-2.943-9.542-7z" 
                  />
                </svg>
                Ver
              </button>
              
              {/* Botón Invitar Usuarios (Secondary Action - Emerald) */}
              <button
                onClick={() => onInvite(board.id)}
                className={inviteButtonClasses}
                title="Invitar usuarios"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2" 
                    d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" 
                  />
                </svg>
                Invitar
              </button>

              {/* Editar y Eliminar: Solo si el usuario es el host */}
              {isHost && (
                <>
                  {/* Botón Editar (Secondary Action - Gray) */}
                  <button
                    onClick={() => onEdit(board)}
                    className={editButtonClasses}
                    title="Editar tablero"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth="2" 
                        d="M11 5H6a2 2 0 00-2 2v11a2 
                          2 0 002 2h11a2 2 0 002-2v-5
                          m-1.414-9.414a2 2 0 112.828 2.828L11.828 15
                          H9v-2.828l8.586-8.586z" 
                      />
                    </svg>
                    Editar
                  </button>

                  {/* Botón Eliminar (Destructive Action - Red) */}
                  <button
                    onClick={() => onDelete(board.id)}
                    className={deleteButtonClasses}
                    title="Eliminar tablero"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth="2" 
                        d="M19 7l-.867 12.142A2 2 0 
                          0116.138 21H7.862a2 2 0 
                          01-1.995-1.858L5 7
                          m5 4v6m4-6v6
                          m1-10V4a1 1 0 00-1-1h-4
                          a1 1 0 00-1 1v3M4 7h16" 
                      />
                    </svg>
                    Eliminar
                  </button>
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default BoardList;
