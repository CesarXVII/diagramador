// BoardPage.jsx
import React, { useCallback } from "react";
import {
  Background,
  Controls,
  ReactFlow,
  ReactFlowProvider,
  addEdge
} from "@xyflow/react";
import { useParams } from "react-router-dom";
import { db } from "../firebase-confing/Firebase";
import {
  nodeTypes,
  edgeTypes,
  defaultEdgeOptions,
} from '../config/flowConfig';
import { getAuth } from "firebase/auth";
import useFirebaseFlow from '../config/useFirebaseFlow';
import RightSidebar from "../components/control/Sidebar"; 
import Swal from 'sweetalert2';
import { buildExportXML } from '../utils/myCustomXmlFunctions';
import { generateCode } from '../utils/codeGenerator';
import JSZip from 'jszip'
import { saveAs } from 'file-saver';

const BoardPage = () => {
  const { id: boardId } = useParams();
  const auth = getAuth();
  const currentUser = auth.currentUser;

  const {
    nodes,
    edges,
    activeUsers,
    participantes,
    selectedNode,
    selectedEdge,
    editingData,
    editingEdge,
    onNodesChange,
    onEdgesChange,
    addNode,
    handleNodeSelection,
    handleEdgeSelection,
    updateNodeData,
    updateEdgeData,
    setEditingData,
    setEditingEdge,
    updateBoardData,
    setEdges
  } = useFirebaseFlow(boardId, db, currentUser);

  // Componente de usuarios activos rediseñado
  const ActiveUsers = ({ users }) => (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium text-gray-300">En línea:</span>
      <div className="flex flex-wrap gap-2">
        {users.map((user, index) => (
          <div
            key={index}
            className="px-3 py-1 bg-emerald-900/40 text-emerald-300 rounded-full text-xs font-medium flex items-center gap-2 border border-emerald-700/50 shadow-sm"
          >
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
            {user}
          </div>
        ))}
      </div>
    </div>
  );

  // Función para exportar a XMI
  const handleExportXMI = async () => {
  try {
    if (!nodes.length) {
      Swal.fire({
        icon: 'warning',
        title: 'Diagrama vacío',
        text: 'No hay clases en el diagrama para exportar.',
        background: '#1f2937',
        color: '#ffffff',
      });
      return;
    }

    Swal.fire({
      title: 'Generando XML...',
      text: 'Por favor, espera',
      allowOutsideClick: false,
      allowEscapeKey: false,
      showConfirmButton: false,
      background: '#1f2937', 
      color: '#ffffff',
      willOpen: () => Swal.showLoading()
    });

    const xmlContent = buildExportXML(nodes, edges);

    // SOLUCIÓN COMPATIBLE - Reemplazando showSaveFilePicker
    const blob = new Blob([xmlContent], { type: 'text/xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    link.href = url;
    link.download = `diagram_${boardId}_${new Date().getTime()}.xml`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    Swal.close();
    Swal.fire({
      icon: 'success',
      title: '¡Exportación exitosa!',
      text: 'Archivo XMI descargado correctamente.',
      timer: 2000,
      showConfirmButton: false,
      background: '#1f2937', 
      color: '#ffffff',
    });
  } catch (error) {
    console.error('Error exportando el XMI:', error);
    Swal.fire({
      icon: 'error',
      title: 'Error al exportar',
      text: error.message || 'No se pudo exportar el diagrama',
      background: '#1f2937', 
      color: '#ffffff',
    });
  }
};
  const handleGenerateCode = async (fullStack = false) => {
    try {
      const code = generateCode(nodes, edges, fullStack);
  
      if (!fullStack) {
        const allModelsCode = code.models.map(m => m.code).join('\n\n');
        const blob = new Blob([allModelsCode], { type: 'text/plain' });
        saveAs(blob, 'models.java');
        
        Swal.fire({
          icon: 'success',
          title: 'Código Generado',
          text: 'Modelos descargados en models.java',
          timer: 2000,
          showConfirmButton: false,
          background: '#1f2937', 
          color: '#ffffff',
        });
        return;
      }
  
      Swal.fire({
        title: 'Generando Full Stack...',
        text: 'Preparando la descarga ZIP.',
        allowOutsideClick: false,
        allowEscapeKey: false,
        showConfirmButton: false,
        background: '#1f2937', 
        color: '#ffffff',
        willOpen: () => Swal.showLoading()
      });

      const zip = new JSZip();
  
      const modelsFolder = zip.folder('models');
      code.models.forEach(({ className, code: fileCode }) => {
        const fileName = `${className}.java`;
        modelsFolder.file(fileName, fileCode);
      });
  
      const reposFolder = zip.folder('repositories');
      code.repositories.forEach(({ className, code: fileCode }) => {
        const fileName = `${className}Repository.java`;
        reposFolder.file(fileName, fileCode);
      });
  
      const servicesFolder = zip.folder('services');
      code.services.forEach(({ className, code: fileCode }) => {
        const fileName = `${className}Service.java`;
        servicesFolder.file(fileName, fileCode);
      });
  
      const controllersFolder = zip.folder('controllers');
      code.controllers.forEach(({ className, code: fileCode }) => {
        const fileName = `${className}Controller.java`;
        controllersFolder.file(fileName, fileCode);
      });
  
      const content = await zip.generateAsync({ type: 'blob' });
      saveAs(content, 'spring-boot-project.zip');

      Swal.close();
      Swal.fire({
        icon: 'success',
        title: '¡Full Stack Generado!',
        text: 'Proyecto Spring Boot descargado en ZIP.',
        timer: 2000,
        showConfirmButton: false,
        background: '#1f2937', 
        color: '#ffffff',
      });
  
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error generando código',
        text: error.message,
        background: '#1f2937', 
        color: '#ffffff',
      });
    }
  };
  
  const onConnect = useCallback(
    (params) => {
      if (!params.source || !params.target) return;

      const newEdge = {
        ...params,
        type: 'umlEdge',
        data: {
          type: 'Association',
          startLabel: '',
          endLabel: '',
          label: '',
          sourceRole: '',
          targetRole: ''
        }
      };

      const updatedEdges = addEdge(newEdge, edges);
      setEdges(updatedEdges);
      updateBoardData(updatedEdges, "edges");
    },
    [edges, setEdges, updateBoardData]
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditingData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleInputChangeEdge = useCallback((event) => {
    const { name, value } = event.target;
    setEditingEdge((prev) => ({
      ...prev,
      [name]: value
    }));
  }, [setEditingEdge]);

  const handleArrayChange = (name, value) => {
    setEditingData((prev) => ({
      ...prev,
      [name]: value.split("\n"),
    }));
  };

  // Custom Controls con botones negros
  const CustomControls = () => (
    <div className="bg-gray-900 border border-gray-700 rounded-xl shadow-2xl overflow-hidden">
      <button 
        className="flex items-center justify-center w-10 h-10 bg-black text-white hover:bg-gray-800 border-b border-gray-700 transition-colors duration-200"
        onClick={() => document.querySelector('.react-flow__controls-zoomIn')?.click()}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      </button>
      <button 
        className="flex items-center justify-center w-10 h-10 bg-black text-white hover:bg-gray-800 border-b border-gray-700 transition-colors duration-200"
        onClick={() => document.querySelector('.react-flow__controls-zoomOut')?.click()}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" />
        </svg>
      </button>
      <button 
        className="flex items-center justify-center w-10 h-10 bg-black text-white hover:bg-gray-800 transition-colors duration-200"
        onClick={() => document.querySelector('.react-flow__controls-fitView')?.click()}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
        </svg>
      </button>
    </div>
  );

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-gradient-to-br from-slate-900 via-blue-900 to-gray-900">
      {/* Contenido principal */}
      <div className="flex-1 flex flex-col">
        {/* Barra superior rediseñada */}
        <div className="flex items-center justify-between p-6 bg-gray-800/80 backdrop-blur-lg border-b border-gray-700/50 shadow-2xl">
          <div className="flex items-center space-x-6">
            
            {/* Botón de exportación XMI */}
            <button
              onClick={handleExportXMI}
              className="group px-6 py-3 rounded-xl text-lg font-semibold flex items-center gap-3 
                         bg-gradient-to-r from-blue-600 to-cyan-500 text-white 
                         shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-cyan-500/40 
                         transform hover:scale-105 transition-all duration-300 
                         border border-cyan-400/20"
            >
              <div className="p-1 rounded-lg bg-white/20">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </div>
              Exportar XMI
            </button>

            {/* Botón de generación Full Stack */}
            <button
              onClick={() => handleGenerateCode(true)}
              className="group px-6 py-3 rounded-xl text-lg font-semibold flex items-center gap-3 
                         bg-gradient-to-r from-cyan-500 to-emerald-500 text-white 
                         shadow-lg shadow-cyan-500/30 hover:shadow-xl hover:shadow-emerald-500/40 
                         transform hover:scale-105 transition-all duration-300 
                         border border-emerald-400/20"
            >
              <div className="p-1 rounded-lg bg-white/20">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              CodigoSpringBoot
            </button>
            
            {/* Usuarios activos */}
            <ActiveUsers users={activeUsers} />
          </div>

          {/* Lista de participantes */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-300">Colaboradores:</span>
            <div className="flex gap-2">
              {participantes.map((p, idx) => (
                <span
                  key={`participante-${idx}`}
                  className="px-3 py-1 bg-indigo-900/40 text-indigo-300 rounded-full text-xs font-medium border border-indigo-700/50 shadow-sm"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Área del diagrama */}
        <div className="flex-1 relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={(_, node) => handleNodeSelection(node)}
            onEdgeClick={(_, edge) => handleEdgeSelection(edge)}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            defaultEdgeOptions={defaultEdgeOptions}
            fitView
            className="bg-gradient-to-br from-gray-900 to-slate-800"
          >
            {/* Background con grid sutil */}
            <Background 
              color="#374151" 
              gap={25} 
              className="opacity-30"
            />
            {/* Controles personalizados con botones negros */}
            <Controls 
              className="[&>button]:bg-black [&>button]:text-white [&>button]:border-none [&>button]:rounded-none [&>button]:hover:bg-gray-800"
            />
          </ReactFlow>

          {/* Indicador de estado en esquina inferior izquierda */}
          <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-2 bg-gray-800/80 backdrop-blur-lg rounded-lg border border-gray-700/50">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-300 font-medium">
              {nodes.length} nodo{nodes.length !== 1 ? 's' : ''} • {edges.length} relación{edges.length !== 1 ? 'es' : ''}
            </span>
          </div>
        </div>
      </div>

      {/* Sidebar derecho */}
      <RightSidebar
        addNode={addNode}
        selectedNode={selectedNode}
        selectedEdge={selectedEdge}
        editingData={editingData}
        editingEdge={editingEdge}
        handleInputChange={handleInputChange}
        handleArrayChange={handleArrayChange}
        handleInputChangeEdge={handleInputChangeEdge}
        updateNodeData={updateNodeData}
        updateEdgeData={updateEdgeData}
      />
    </div>
  );
};

// Wrapper con provider
export default function BoardPageWrapper() {
  return (
    <ReactFlowProvider>
      <BoardPage />
    </ReactFlowProvider>
  );
}