import React, { useState, useEffect } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PlusCircleIcon,
} from "@heroicons/react/24/outline";
// import '../../../src/index.css'; // Mantenemos el comentario

const RightSidebar = ({
  addNode,
  selectedNode,
  selectedEdge,
  editingData,
  editingEdge,
  handleInputChange,
  handleInputChangeEdge,
  handleArrayChange,
  updateNodeData,
  updateEdgeData,
}) => {
  const [activeTab, setActiveTab] = useState('node');
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Opciones de cardinalidad y tipos de relación
  const cardinalityOptions = ["0..1", "1", "0..*", "1..*", "*"];
  const relationshipTypes = [
    { value: "Association", label: "Asociación" },
    { value: "Aggregation", label: "Agregación" },
    { value: "Composition", label: "Composición" },
    { value: "Generalization", label: "Generalización" },
    { value: "Implementation", label: "Implementación" },
    { value: "Dependency", label: "Dependencia" },
  ];

  // --- DARK MODE STYLES ---
  const darkFieldClasses = "w-full p-3 rounded-lg border border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:ring-cyan-500 focus:border-cyan-500 transition shadow-inner";
  const cyanButtonClasses = "px-4 py-2 rounded-lg text-base font-semibold flex items-center justify-center gap-2 bg-cyan-600 text-white shadow-lg shadow-cyan-600/40 hover:bg-cyan-500 transition duration-200";
  const darkCardClasses = "bg-gray-800 shadow-xl p-5 rounded-xl border border-cyan-800/50";


  // Cuando se selecciona un nodo/edge, ajustamos la pestaña activa
  useEffect(() => {
    if (selectedNode) setActiveTab('node');
    if (selectedEdge) setActiveTab('edge');
  }, [selectedNode, selectedEdge]);

  // ==========================
  // LÓGICA DE VALIDACIONES EXTRA
  // ==========================

  // Evita que se guarde la clase si no tiene nombre
  const handleSaveNode = () => {
    if (!editingData?.className?.trim()) {
      // Usar console.error o un modal personalizado en lugar de alert()
      console.error('ERROR: El nombre de la clase no puede estar vacío.');
      // Aquí iría la lógica para mostrar un CustomModal de error
      return;
    }
    updateNodeData();
  };

  // Evita que se guarde la relación si no tiene "type"
  const handleSaveEdge = () => {
    if (!editingEdge?.type) {
      // Usar console.error o un modal personalizado en lugar de alert()
      console.error('ERROR: El tipo de relación no puede estar vacío.');
      // Aquí iría la lógica para mostrar un CustomModal de error
      return;
    }
    updateEdgeData();
  };

  // ==========================
  // EDITOR DE NODOS (CLASES)
  // ==========================
  const renderNodeEditor = () => (
    <div className={`${darkCardClasses} animate-fadeIn`}>
      <h3 className="text-2xl font-extrabold mb-4 text-cyan-400 text-center border-b border-gray-700 pb-2">
        {editingData?.className || 'Nueva Clase'}
      </h3>

      {/* Nombre de la clase */}
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-1 text-gray-300">
          Nombre de la clase
        </label>
        <input
          type="text"
          name="className"
          value={editingData?.className || ''}
          onChange={handleInputChange}
          className={darkFieldClasses}
          placeholder="Ej. Persona"
          autoFocus
        />
      </div>

      {/* Atributos */}
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-1 text-gray-300">
          Atributos
        </label>
        <textarea
          name="attributes"
          value={editingData?.attributes?.join("\n") || ''}
          onChange={(e) => handleArrayChange("attributes", e.target.value)}
          className={darkFieldClasses}
          rows="4"
          placeholder="+ nombre: string = ''"
        />
        <p className="text-xs text-gray-500 mt-1">
          Formato: <code className="text-cyan-400 bg-gray-700 p-0.5 rounded">acceso nombre: tipo = valor</code> (una línea por atributo)
        </p>
      </div>

      {/* Métodos */}
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-1 text-gray-300">
          Métodos
        </label>
        <textarea
          name="methods"
          value={editingData?.methods?.join("\n") || ''}
          onChange={(e) => handleArrayChange("methods", e.target.value)}
          className={darkFieldClasses}
          rows="4"
          placeholder="+ metodo(param): tipo"
        />
        <p className="text-xs text-gray-500 mt-1">
          Formato: <code className="text-cyan-400 bg-gray-700 p-0.5 rounded">acceso metodo(params): tipo</code> (una línea por método)
        </p>
      </div>

      <button
        onClick={handleSaveNode}
        className={cyanButtonClasses + " w-full mt-4"}
      >
        Guardar Clase
      </button>
    </div>
  );

  // ==========================
  // EDITOR DE ARISTAS (RELACIONES)
  // ==========================
  const renderEdgeEditor = () => (
    <div className={`${darkCardClasses} animate-fadeIn`}>
      <h3 className="text-2xl font-extrabold mb-4 text-cyan-400 text-center border-b border-gray-700 pb-2">
        Editar Relación
      </h3>

      <div className="mb-4">
        <label className="block text-sm font-semibold mb-1 text-gray-300">
          Tipo de Relación
        </label>
        <select
          name="type"
          value={editingEdge?.type || "Association"}
          onChange={handleInputChangeEdge}
          className={darkFieldClasses} // Usamos la misma clase de estilo
        >
          {relationshipTypes.map(({ value, label }) => (
            <option key={value} value={value} className="bg-gray-700">{label}</option>
          ))}
        </select>
      </div>

      {/* Cardinalidad (sólo si es Association) */}
      {editingEdge?.type === "Association" && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1 text-gray-300">
              Cardinalidad Inicial (Source)
            </label>
            <select
              name="startLabel"
              value={editingEdge?.startLabel || ""}
              onChange={handleInputChangeEdge}
              className={darkFieldClasses}
            >
              <option value="" className="bg-gray-700">Ninguna</option>
              {cardinalityOptions.map(option => (
                <option key={option} value={option} className="bg-gray-700">{option}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1 text-gray-300">
              Cardinalidad Final (Target)
            </label>
            <select
              name="endLabel"
              value={editingEdge?.endLabel || ""}
              onChange={handleInputChangeEdge}
              className={darkFieldClasses}
            >
              <option value="" className="bg-gray-700">Ninguna</option>
              {cardinalityOptions.map(option => (
                <option key={option} value={option} className="bg-gray-700">{option}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      <button
        onClick={handleSaveEdge}
        className={cyanButtonClasses + " w-full mt-6"}
      >
        Guardar Relación
      </button>
    </div>
  );

  // ==========================
  // RENDER PRINCIPAL DEL SIDEBAR
  // ==========================
  return (
    <div
      className={`
        bg-gray-900 
        border-l border-gray-700
        relative transition-all duration-300
        flex flex-col shadow-2xl shadow-gray-900/50
        ${isCollapsed ? 'w-16' : 'w-80'}
      `}
      style={{ minHeight: 'calc(100vh - 4rem)' }}
    >
      {/* Botón para colapsar/expandir */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className={`
          absolute -left-4 top-5 z-10 p-1
          rounded-full shadow-lg bg-gray-800 border border-gray-700
          flex items-center justify-center
          transition-transform hover:scale-105 hover:bg-gray-700
        `}
      >
        {isCollapsed ? (
          <ChevronLeftIcon className="w-5 h-5 text-cyan-400" />
        ) : (
          <ChevronRightIcon className="w-5 h-5 text-cyan-400" />
        )}
      </button>

      {/* Contenido visible si NO está colapsado */}
      {!isCollapsed && (
        <div className="p-4 space-y-6">
          
          {/* Botón "Nueva Clase" */}
          <button
            onClick={addNode}
            className={cyanButtonClasses + " w-full text-base"}
          >
            <PlusCircleIcon className="w-5 h-5" />
            Nueva Clase
          </button>

          {/* Si hay un nodo o arista seleccionado, mostramos el editor */}
          {(selectedNode || selectedEdge) && (
            <div>
              {/* Tabs "Clase" / "Relación" */}
              <div className="flex justify-center space-x-2 mb-4 p-1 bg-gray-700 rounded-xl shadow-inner">
                <button
                  onClick={() => setActiveTab('node')}
                  className={`
                    flex-1 py-2 rounded-lg font-semibold text-sm transition-colors
                    ${activeTab === 'node'
                      ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }
                  `}
                  disabled={!selectedNode && activeTab !== 'node'}
                >
                  Clase
                </button>
                <button
                  onClick={() => setActiveTab('edge')}
                  className={`
                    flex-1 py-2 rounded-lg font-semibold text-sm transition-colors
                    ${activeTab === 'edge'
                      ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }
                  `}
                  disabled={!selectedEdge && activeTab !== 'edge'}
                >
                  Relación
                </button>
              </div>

              {/* Renderizado condicional según la pestaña activa */}
              {activeTab === 'node' && selectedNode && renderNodeEditor()}
              {activeTab === 'edge' && selectedEdge && renderEdgeEditor()}
            </div>
          )}
          
          {/* Mensaje cuando no hay nada seleccionado */}
          {!(selectedNode || selectedEdge) && (
             <div className="text-center py-8 px-4 bg-gray-800 rounded-xl border border-gray-700 shadow-inner">
                <p className="text-gray-400 text-sm">Selecciona una clase o una relación en el diagrama para editar sus propiedades aquí.</p>
             </div>
          )}
        </div>
      )}
      
      {/* Contenido visible si SÍ está colapsado (Solo el botón de nueva clase) */}
      {isCollapsed && (
        <div className="p-3 flex flex-col items-center gap-4">
          <button
            onClick={addNode}
            className="p-3 rounded-full bg-cyan-600 text-white shadow-lg shadow-cyan-600/40 hover:bg-cyan-500 transition duration-200"
            title="Nueva Clase"
          >
            <PlusCircleIcon className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
};

export default React.memo(RightSidebar);
