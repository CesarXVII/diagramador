import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";

const NavBar = () => {
  const [user, setUser] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Nota: Asume que Firebase ha sido inicializado.
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      const auth = getAuth();
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // --- DARK MODE STYLES with CYAN ACCENT ---
  const navBarClasses = "bg-gray-900 shadow-xl shadow-cyan-900/10 border-b border-gray-800";
  // Estilos para enlaces de navegación principales
  const linkClasses = "text-gray-300 hover:bg-cyan-600 hover:text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors";
  // Botón de Login (Acción primaria - Cyan)
  const loginButtonClasses = "px-4 py-2 text-sm font-medium bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg transition-colors shadow-lg shadow-cyan-600/30";
  // Botón de Logout (Acción destructiva - Red)
  const logoutButtonClasses = "px-4 py-2 text-sm font-medium bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors";
  // Fondo y borde del menú móvil
  const mobileMenuClasses = `md:hidden ${isMenuOpen ? "block" : "hidden"} bg-gray-800 border-t border-gray-700`;
  // Enlaces del menú móvil
  const mobileLinkClasses = "block px-3 py-2 rounded-lg text-base font-medium text-gray-200 hover:bg-cyan-600 hover:text-white transition-colors";
  // Botón de Login en móvil
  const mobileLoginClasses = "w-full text-left block px-3 py-2 rounded-lg text-base font-medium text-white bg-cyan-600 hover:bg-cyan-500 transition-colors";
  // Botón de Logout en móvil
  const mobileLogoutClasses = "w-full text-left block px-3 py-2 rounded-lg text-base font-medium text-white bg-red-600 hover:bg-red-500 transition-colors";


  return (
    <>
      {/* Navbar principal en modo oscuro */}
      <nav className={navBarClasses}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-16">
            {/* Brand / Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex items-center">
                {/* SVG Icono de Diagrama de Clase - Cian */}
                <svg className="w-7 h-7 text-cyan-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" strokeWidth="2" />
                    <circle cx="12" cy="12" r="1" fill="currentColor" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11V7M12 17v-4M7 12h4M17 12h-4" />
                </svg>
                {/* Nombre de la aplicación */}
                <span className="text-2xl font-extrabold text-white tracking-wider">
                  Diagramador 
                </span>
              </Link>
            </div>

            {/* Menú de escritorio */}
            <div className="hidden md:flex items-center space-x-3">
              <Link
                to="/"
                className={linkClasses}
              >
                Inicio
              </Link>
              {user && (
                <Link
                  to="/board"
                  className={linkClasses}
                >
                  Mis Diagramas
                </Link>
              )}
              {user ? (
                <button
                  onClick={handleLogout}
                  className={logoutButtonClasses}
                >
                  Cerrar Sesión
                </button>
              ) : (
                <Link
                  to="/login"
                  className={loginButtonClasses}
                >
                  Iniciar Sesión
                </Link>
              )}
            </div>

            {/* Botón móvil (hamburguesa) */}
            <div className="md:hidden flex items-center">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-cyan-400 hover:bg-gray-700"
              >
                {/* Icono hamburguesa */}
                <svg
                  className={`h-6 w-6 ${isMenuOpen ? "hidden" : "block"}`}
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
                {/* Icono cerrar (X) */}
                <svg
                  className={`h-6 w-6 ${isMenuOpen ? "block" : "hidden"}`}
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Menú móvil */}
        <div className={mobileMenuClasses}>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              to="/"
              className={mobileLinkClasses}
              onClick={() => setIsMenuOpen(false)}
            >
              Inicio
            </Link>
            {user && (
              <Link
                to="/board"
                className={mobileLinkClasses}
                onClick={() => setIsMenuOpen(false)}
              >
                Mis Diagramas
              </Link>
            )}
            {user ? (
              <button
                onClick={() => {
                  handleLogout();
                  setIsMenuOpen(false);
                }}
                className={mobileLogoutClasses}
              >
                Cerrar Sesión
              </button>
            ) : (
              <Link
                to="/login"
                className={mobileLoginClasses}
                onClick={() => setIsMenuOpen(false)}
              >
                Iniciar Sesión
              </Link>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};

export default NavBar;
