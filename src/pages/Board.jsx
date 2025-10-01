import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { collection, addDoc, getDocs, getDoc, deleteDoc, doc, updateDoc, query, where } from "firebase/firestore";
import { db } from "../firebase-confing/Firebase";
import { getAuth } from "firebase/auth";
import Swal from "sweetalert2";
import BoardList from "../components/board/BoardList";
import BoardModals from "../components/board/BoardModals";

// 🔥 NUEVO: Componente del Asistente IA
const AIAssistant = ({ isOpen, onClose, onAIAction }) => {
  const [prompt, setPrompt] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsProcessing(true);
    
    try {
      await onAIAction(prompt);
      setPrompt("");
      onClose();
    } catch (error) {
      console.error("Error en asistente IA:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo procesar tu solicitud",
        background: '#1f2937',
        color: 'white'
      });
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-2xl border border-gray-700/50 shadow-2xl max-w-md w-full p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white">Asistente IA</h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              ¿Qué quieres que haga?
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ej: Crear un diagrama de clases para un sistema de ventas con Cliente, Producto y Pedido..."
              className="w-full h-32 px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 resize-none"
              disabled={isProcessing}
            />
          </div>

          {/* Ejemplos rápidos */}
          <div className="space-y-2">
            <p className="text-xs text-gray-400">Ejemplos rápidos:</p>
            <div className="flex flex-wrap gap-2">
              {[
                "Sistema de usuarios",
                "E-commerce básico",
                "Red social simple",
                "Sistema de reservas"
              ].map((example) => (
                <button
                  key={example}
                  type="button"
                  onClick={() => setPrompt(`Crear un diagrama de clases para ${example}`)}
                  className="px-3 py-1 text-xs bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-full border border-gray-600 transition-colors"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>

          {/* Botones */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors"
              disabled={isProcessing}
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={!prompt.trim() || isProcessing}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Procesando...
                </div>
              ) : (
                "Generar"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const useBoardState = () => {
  const [description, setDescription] = useState("");
  const [boardList, setBoardList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentBoardId, setCurrentBoardId] = useState(null);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [editModalIsOpen, setEditModalIsOpen] = useState(false);
  const [inviteModalIsOpen, setInviteModalIsOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [xmlContent, setXmlContent] = useState("");
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false);

  return {
    description,
    setDescription,
    boardList,
    setBoardList,
    loading,
    setLoading,
    currentBoardId,
    setCurrentBoardId,
    modalIsOpen,
    setModalIsOpen,
    editModalIsOpen,
    setEditModalIsOpen,
    inviteModalIsOpen,
    setInviteModalIsOpen,
    inviteEmail,
    setInviteEmail,
    xmlContent,
    setXmlContent,
    aiAssistantOpen,
    setAiAssistantOpen
  };
};

const Board = () => {
  const navigate = useNavigate();
  const auth = getAuth();
  const boardCollection = collection(db, "board");

  const [user, setUser] = useState(null);
  const boardState = useBoardState();
  const {
    description,
    setDescription,
    boardList,
    setBoardList,
    loading,
    setLoading,
    currentBoardId,
    setCurrentBoardId,
    modalIsOpen,
    setModalIsOpen,
    editModalIsOpen,
    setEditModalIsOpen,
    inviteModalIsOpen,
    setInviteModalIsOpen,
    inviteEmail,
    setInviteEmail,
    xmlContent,
    setXmlContent,
    aiAssistantOpen,
    setAiAssistantOpen
  } = boardState;

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setUser(user);
        setLoading(false);
      } else {
        navigate('/login');
      }
    });
    return () => unsubscribe();
  }, [auth, navigate]);

  const getBoardList = useCallback(async () => {
    if (!user) return;
    try {
      setLoading(true);
      const q = query(
        collection(db, "board"),
        where("participantes", "array-contains", user.email)
      );
      const data = await getDocs(q);
      setBoardList(data.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    } catch (error) {
      console.error("Error al obtener tableros:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudieron cargar los tableros",
        background: '#1f2937',
        color: 'white'
      });
    } finally {
      setLoading(false);
    }
  }, [user, setBoardList]);

  useEffect(() => {
    if (user) {
      getBoardList();
    }
  }, [getBoardList, user]);

  const closeAllModals = useCallback(() => {
    setModalIsOpen(false);
    setEditModalIsOpen(false);
    setInviteModalIsOpen(false);
    setDescription("");
    setInviteEmail("");
  }, [setModalIsOpen, setEditModalIsOpen, setInviteModalIsOpen, setDescription, setInviteEmail]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!description.trim()) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "El nombre del tablero es obligatorio",
        background: '#1f2937',
        color: 'white'
      });
      return;
    }

    try {
      await addDoc(boardCollection, {
        description,
        host: user.email,
        participantes: [user.email],
        createdAt: new Date(),
      });

      await getBoardList();
      closeAllModals();

      Swal.fire({
        icon: "success",
        title: "¡Tablero creado!",
        text: "Tu tablero ha sido agregado exitosamente",
        background: '#1f2937',
        color: 'white'
      });
    } catch (error) {
      console.error("Error al crear tablero:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo crear el tablero",
        background: '#1f2937',
        color: 'white'
      });
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!description.trim()) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "El nombre del tablero es obligatorio",
        background: '#1f2937',
        color: 'white'
      });
      return;
    }

    try {
      const boardRef = doc(db, "board", currentBoardId);
      await updateDoc(boardRef, {
        description,
        updatedAt: new Date(),
      });

      await getBoardList();
      closeAllModals();

      Swal.fire({
        icon: "success",
        title: "¡Tablero actualizado!",
        text: "Tu tablero ha sido editado exitosamente",
        background: '#1f2937',
        color: 'white'
      });
    } catch (error) {
      console.error("Error al editar tablero:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo editar el tablero",
        background: '#1f2937',
        color: 'white'
      });
    }
  };

  const handleInviteUser = async (email) => {
    if (!email || !currentBoardId) return;

    try {
      const boardRef = doc(db, "board", currentBoardId);
      const boardDoc = await getDoc(boardRef);

      if (!boardDoc.exists()) {
        throw new Error("El tablero no existe");
      }

      const currentParticipants = boardDoc.data().participantes || [];

      if (currentParticipants.includes(email)) {
        Swal.fire({
          icon: "warning",
          title: "Usuario ya invitado",
          text: "Este usuario ya tiene acceso al tablero",
          background: '#1f2937',
          color: 'white'
        });
        return;
      }

      await updateDoc(boardRef, {
        participantes: [...currentParticipants, email]
      });

      Swal.fire({
        icon: "success",
        title: "¡Usuario invitado!",
        text: "El usuario ha sido invitado exitosamente",
        background: '#1f2937',
        color: 'white'
      });

      closeAllModals();
    } catch (error) {
      console.error("Error al invitar usuario:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo invitar al usuario",
        background: '#1f2937',
        color: 'white'
      });
    }
  };

  const handleDeleteBoard = async (boardId) => {
    try {
      const result = await Swal.fire({
        title: "¿Estás seguro?",
        text: "No podrás revertir esta acción",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#dc2626",
        cancelButtonColor: "#4b5563",
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar",
        background: '#1f2937',
        color: 'white'
      });

      if (result.isConfirmed) {
        await deleteDoc(doc(db, "board", boardId));
        await getBoardList();

        Swal.fire(
          "¡Eliminado!",
          "El tablero ha sido eliminado.",
          "success"
        );
      }
    } catch (error) {
      console.error("Error al eliminar tablero:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo eliminar el tablero",
        background: '#1f2937',
        color: 'white'
      });
    }
  };

  const handleCopyLink = (boardId) => {
    const link = `${window.location.origin}/board/${boardId}`;
    navigator.clipboard.writeText(link);
    Swal.fire({
      icon: "success",
      title: "¡Enlace copiado!",
      text: "El enlace ha sido copiado al portapapeles",
      timer: 2000,
      showConfirmButton: false,
      background: '#1f2937',
      color: 'white'
    });
  };

  // 🔥 NUEVO: Función para procesar comandos de IA
  const handleAIAction = async (prompt) => {
    Swal.fire({
      title: 'Procesando con IA...',
      text: 'Analizando tu solicitud',
      allowOutsideClick: false,
      showConfirmButton: false,
      background: '#1f2937',
      color: 'white',
      willOpen: () => Swal.showLoading()
    });

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      let response = await processAIPrompt(prompt);
      
      Swal.close();
      await createBoardFromAI(response);
      
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error en IA",
        text: "No se pudo procesar tu solicitud",
        background: '#1f2937',
        color: 'white'
      });
    }
  };

  // 🔥 NUEVO: Procesador de prompts de IA
  const processAIPrompt = async (prompt) => {
    const lowerPrompt = prompt.toLowerCase();
    
    if (lowerPrompt.includes('usuario') || lowerPrompt.includes('user')) {
      return {
        description: `Sistema de Usuarios - ${new Date().toLocaleDateString()}`,
        nodes: [
          {
            id: '1',
            type: 'classNode',
            position: { x: 100, y: 100 },
            data: {
              className: 'Usuario',
              attributes: ['id: Long', 'nombre: String', 'email: String', 'password: String'],
              methods: ['login(): Boolean', 'logout(): void', 'actualizarPerfil(): void']
            }
          },
          {
            id: '2',
            type: 'classNode',
            position: { x: 400, y: 100 },
            data: {
              className: 'Perfil',
              attributes: ['id: Long', 'biografia: String', 'avatar: String'],
              methods: ['cambiarAvatar(): void', 'actualizarBiografia(): void']
            }
          }
        ],
        edges: [
          {
            id: 'e1-2',
            source: '1',
            target: '2',
            type: 'umlEdge',
            data: { type: 'Association', label: 'tiene' }
          }
        ]
      };
    }
    
    if (lowerPrompt.includes('e-commerce') || lowerPrompt.includes('tienda') || lowerPrompt.includes('venta')) {
      return {
        description: `Sistema E-Commerce - ${new Date().toLocaleDateString()}`,
        nodes: [
          {
            id: '1',
            type: 'classNode',
            position: { x: 100, y: 100 },
            data: {
              className: 'Cliente',
              attributes: ['id: Long', 'nombre: String', 'email: String', 'direccion: String'],
              methods: ['realizarPedido(): Pedido', 'verHistorial(): List<Pedido>']
            }
          },
          {
            id: '2',
            type: 'classNode',
            position: { x: 400, y: 100 },
            data: {
              className: 'Producto',
              attributes: ['id: Long', 'nombre: String', 'precio: Double', 'stock: Integer'],
              methods: ['actualizarStock(): void', 'aplicarDescuento(): void']
            }
          },
          {
            id: '3',
            type: 'classNode',
            position: { x: 700, y: 100 },
            data: {
              className: 'Pedido',
              attributes: ['id: Long', 'fecha: Date', 'total: Double', 'estado: String'],
              methods: ['calcularTotal(): Double', 'cambiarEstado(): void']
            }
          }
        ],
        edges: [
          {
            id: 'e1-3',
            source: '1',
            target: '3',
            type: 'umlEdge',
            data: { type: 'Association', label: 'realiza' }
          },
          {
            id: 'e2-3',
            source: '2',
            target: '3',
            type: 'umlEdge',
            data: { type: 'Association', label: 'incluye' }
          }
        ]
      };
    }

    if (lowerPrompt.includes('red social') || lowerPrompt.includes('social')) {
      return {
        description: `Red Social - ${new Date().toLocaleDateString()}`,
        nodes: [
          {
            id: '1',
            type: 'classNode',
            position: { x: 100, y: 100 },
            data: {
              className: 'Usuario',
              attributes: ['id: Long', 'username: String', 'email: String', 'fechaRegistro: Date'],
              methods: ['publicarPost(): void', 'seguirUsuario(): void', 'darLike(): void']
            }
          },
          {
            id: '2',
            type: 'classNode',
            position: { x: 400, y: 100 },
            data: {
              className: 'Post',
              attributes: ['id: Long', 'contenido: String', 'fechaPublicacion: Date', 'likes: Integer'],
              methods: ['editarContenido(): void', 'eliminarPost(): void']
            }
          },
          {
            id: '3',
            type: 'classNode',
            position: { x: 700, y: 100 },
            data: {
              className: 'Comentario',
              attributes: ['id: Long', 'texto: String', 'fecha: Date'],
              methods: ['editarComentario(): void', 'eliminarComentario(): void']
            }
          }
        ],
        edges: [
          {
            id: 'e1-2',
            source: '1',
            target: '2',
            type: 'umlEdge',
            data: { type: 'Association', label: 'publica' }
          },
          {
            id: 'e2-3',
            source: '2',
            target: '3',
            type: 'umlEdge',
            data: { type: 'Association', label: 'tiene' }
          }
        ]
      };
    }

    // Respuesta por defecto
    return {
      description: `Diagrama Generado por IA - ${new Date().toLocaleDateString()}`,
      nodes: [
        {
          id: '1',
          type: 'classNode',
          position: { x: 100, y: 100 },
          data: {
            className: 'EntidadPrincipal',
            attributes: ['id: Long', 'nombre: String', 'fechaCreacion: Date'],
            methods: ['crear(): void', 'actualizar(): void', 'eliminar(): void']
          }
        }
      ],
      edges: []
    };
  };

  // 🔥 NUEVO: Crear tablero desde IA
  const createBoardFromAI = async (aiResponse) => {
    try {
      await addDoc(boardCollection, {
        description: aiResponse.description,
        nodes: aiResponse.nodes,
        edges: aiResponse.edges,
        host: user.email,
        participantes: [user.email],
        createdAt: new Date(),
        updatedAt: new Date(),
        generatedByAI: true
      });

      await getBoardList();

      Swal.fire({
        icon: "success",
        title: "¡Diagrama creado por IA!",
        html: `
          <div class="text-left">
            <p>El diagrama "<strong>${aiResponse.description}</strong>" ha sido generado automáticamente.</p>
            <p class="mt-2 text-sm text-cyan-300">${aiResponse.nodes.length} clases creadas • ${aiResponse.edges.length} relaciones</p>
          </div>
        `,
        background: '#1f2937',
        color: 'white',
        confirmButtonText: 'Abrir Diagrama'
      });
    } catch (error) {
      console.error("Error al crear tablero desde IA:", error);
      throw error;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-gray-900">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-cyan-500"></div>
          <p className="text-gray-400 font-medium">Cargando tableros...</p>
        </div>
      </div>
    );
  }

  const handleXmlUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target.result;
      processXml(content);
    };
    reader.readAsText(file);
  };

  const processXml = (xmlText) => {
    try {
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(xmlText, "text/xml");
  
      const parserError = xmlDoc.querySelector("parsererror");
      if (parserError) {
        throw new Error("Error al parsear el XML: " + parserError.textContent);
      }
  
      console.log("XML parseado:", xmlDoc);
  
      const allPackaged = xmlDoc.getElementsByTagName("packagedElement");
      let classes = [];
  
      for (let el of allPackaged) {
        if (el.getAttribute("xmi:type") === "uml:Package") {
          const pkgElements = el.getElementsByTagName("packagedElement");
          for (let child of pkgElements) {
            if (child.getAttribute("xmi:type") === "uml:Class") {
              classes.push(child);
            }
          }
        }
      }
  
      if (classes.length === 0) {
        for (let el of allPackaged) {
          if (el.getAttribute("xmi:type") === "uml:Class") {
            classes.push(el);
          }
        }
      }
  
      console.log("Clases encontradas:", classes.length);
  
      if (classes.length === 0) {
        throw new Error("No se encontraron clases en el XML");
      }
  
      const parsedNodes = classes.map((cls, index) => {
        const id = cls.getAttribute("xmi:id");
        const name = cls.getAttribute("name");
      
        const position = {
          x: 250 + (index * 300),
          y: 150 + (Math.floor(index / 2) * 250)
        };
      
        return {
          id: `node-${id}`,
          type: "classNode",
          position,
          data: {
            className: name,
            attributes: ["nuevoAtributo: string"],
            methods: ["nuevoMetodo(): void"]
          },
          dragging: false,
          selected: false,
          measured: {
            height: 186,
            width: 220
          }
        };
      });
      
      const edges = [];
      const associations = Array.from(allPackaged).filter(el => {
        return el.getAttribute("xmi:type") === "uml:Association";
      });
      
      associations.forEach((assoc, index) => {
        const memberEnds = assoc.getElementsByTagName("ownedEnd");
        
        if (memberEnds.length === 2) {
          const source = memberEnds[0].getAttribute("type");
          const target = memberEnds[1].getAttribute("type");
          
          if (source && target) {
            // Lógica de edges
          }
        }
      });
            
      console.log("Relaciones encontradas:", edges.length);
      
      const newBoardDescription = `Diagrama UML - ${parsedNodes[0].data.className} (${new Date().toLocaleDateString()})`;
      
      createBoardFromXml(newBoardDescription, parsedNodes, edges);
  
    } catch (error) {
      console.error("Error procesando XML:", error);
      Swal.fire({
        icon: "error",
        title: "Error al procesar el XML",
        text: error.message,
        showConfirmButton: true,
        background: '#1f2937',
        color: 'white'
      });
    }
  };

  const createBoardFromXml = async (description, nodes, edges) => {
    try {
      await addDoc(boardCollection, {
        description,
        nodes,
        edges,
        host: user.email,
        participantes: [user.email],
        createdAt: new Date(),
        updatedAt: new Date()
      });
  
      Swal.fire({
        icon: "success",
        title: "¡Tablero creado!",
        text: `El tablero "${description}" ha sido importado correctamente`,
        showConfirmButton: false,
        timer: 2000,
        background: '#1f2937',
        color: 'white'
      });
  
      await getBoardList();
    } catch (error) {
      console.error("Error al crear el tablero:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo crear el tablero",
        background: '#1f2937',
        color: 'white'
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-gray-900 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header rediseñado con botón de IA */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 p-8 rounded-2xl bg-gray-800/50 backdrop-blur-lg border border-gray-700/50 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 shadow-lg">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Mis Diagramas
              </h1>
              <p className="text-gray-400 mt-1">Crea diagramas con ayuda de IA</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            {/* 🔥 NUEVO: Botón de Asistente IA */}
            <button
              onClick={() => setAiAssistantOpen(true)}
              className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-pink-500/40 transform hover:scale-105"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Asistente IA
            </button>

            {/* Botón importar XML */}
            <label
              htmlFor="fileInput"
              className="flex items-center gap-3 px-6 py-3 bg-gray-700 hover:bg-gray-600 text-gray-200 rounded-xl font-semibold transition-all duration-300 cursor-pointer border border-gray-600 hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/20"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
              </svg>
              Importar XML
            </label>
            <input
              type="file"
              id="fileInput"
              accept=".xml"
              onChange={handleXmlUpload}
              className="hidden"
            />

            {/* Botón nuevo diagrama */}
            <button
              onClick={() => setModalIsOpen(true)}
              className="flex items-center gap-3 px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-cyan-500/40 transform hover:scale-105"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M12 4v16m8-8H4" />
              </svg>
              Nuevo Diagrama
            </button>
          </div>
        </div>

        {/* Contenedor de tableros */}
        <div className="p-8 rounded-2xl bg-gray-800/30 backdrop-blur-lg border border-gray-700/30 shadow-xl">
          <BoardList
            boards={boardList}
            user={user}
            onInvite={(id) => {
              setCurrentBoardId(id);
              setInviteModalIsOpen(true);
            }}
            onEdit={(board) => {
              setDescription(board.description);
              setCurrentBoardId(board.id);
              setEditModalIsOpen(true);
            }}
            onDelete={handleDeleteBoard}
          />
        </div>

        {/* 🔥 NUEVO: Modal del Asistente IA */}
        <AIAssistant
          isOpen={aiAssistantOpen}
          onClose={() => setAiAssistantOpen(false)}
          onAIAction={handleAIAction}
        />

        {/* Modales existentes */}
        <BoardModals
          modalStates={{ modalIsOpen, editModalIsOpen, inviteModalIsOpen }}
          modalActions={{
            closeModal: () => setModalIsOpen(false),
            closeEditModal: () => setEditModalIsOpen(false),
            closeInviteModal: () => setInviteModalIsOpen(false)
          }}
          description={description}
          setDescription={setDescription}
          inviteEmail={inviteEmail}
          setInviteEmail={setInviteEmail}
          handleSubmit={handleSubmit}
          handleEditSubmit={handleEditSubmit}
          handleInviteUser={handleInviteUser}
          handleCopyLink={handleCopyLink}
          currentBoardId={currentBoardId}
        />
      </div>
    </div>
  );
};

export default Board;