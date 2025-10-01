import React, { useState } from 'react';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { Link, useNavigate } from 'react-router-dom';
import { LockClosedIcon, UserCircleIcon } from '@heroicons/react/24/solid'; // Nuevo icono para modernizar

const LoginPage = () => {
  // State para usuario y contraseña
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState(null); // Para manejar errores
  const navigate = useNavigate(); // Para redirigir después del login exitoso
  
  // Asumiendo que 'auth' está inicializado correctamente en el contexto o se pasa la app de Firebase
  // Para que esto funcione en un entorno de desarrollo, la app de Firebase debe estar inicializada antes.
  const auth = getAuth(); 

  // Función para manejar el login
  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null); // Limpiar errores anteriores
    try {
      // Autenticar al usuario con Firebase
      await signInWithEmailAndPassword(auth, user, pass);
      navigate('/'); // Redirigir al home o tablero después del login exitoso
    } catch (err) {
      // Manejar errores de Firebase y mostrar un mensaje amigable
      let errorMessage = 'Error al iniciar sesión. Por favor, verifica tus credenciales.';
      if (err.code === 'auth/user-not-found') {
        errorMessage = 'El usuario no está registrado.';
      } else if (err.code === 'auth/wrong-password') {
        errorMessage = 'Contraseña incorrecta.';
      }
      setError(errorMessage); 
    }
  };

  return (
    // Contenedor principal: Fondo oscuro coherente con el HomePage
    <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">
      
      {/* Tarjeta del Formulario (Dark Mode, Borde de Neón) */}
      <div className="w-full max-w-sm p-8 space-y-8 bg-gray-800 rounded-xl shadow-2xl border border-gray-700/50 
                    transition-all duration-300 hover:shadow-cyan-500/30">
        
        {/* Cabecera y Título */}
        <div className="text-center">
          <UserCircleIcon className="w-12 h-12 mx-auto text-cyan-400 mb-2" />
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Acceso Requerido
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            ¿Eres nuevo? 
            <Link 
              to="/register" 
              className="font-medium text-cyan-400 hover:text-cyan-300 ml-1 transition-colors duration-200"
            >
              Crea una cuenta aquí
            </Link>
          </p>
        </div>

        {/* Formulario de Login */}
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          
          {/* Campo de Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
              Dirección de Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="appearance-none relative block w-full px-3 py-3 border border-gray-600 placeholder-gray-500 text-white rounded-lg 
                         bg-gray-700 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 focus:z-10 sm:text-sm"
              placeholder="tu@correo.com"
              value={user}
              onChange={(e) => setUser(e.target.value)}
            />
          </div>

          {/* Campo de Contraseña */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">
              Contraseña
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="appearance-none relative block w-full px-3 py-3 border border-gray-600 placeholder-gray-500 text-white rounded-lg 
                         bg-gray-700 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 focus:z-10 sm:text-sm"
              placeholder="Contraseña"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
            />
          </div>

          {/* Opciones Adicionales */}
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-cyan-500 focus:ring-cyan-500 border-gray-600 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-400">
                Recordarme
              </label>
            </div>

            <div className="text-sm">
              <a href="#" className="font-medium text-cyan-400 hover:text-cyan-300">
                ¿Olvidaste tu contraseña?
              </a>
            </div>
          </div>

          {/* Mensaje de Error */}
          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded relative text-sm" role="alert">
              <p className='font-semibold'>Error:</p>
              {error}
            </div>
          )}
          
          {/* Botón de Submit */}
          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-lg font-bold rounded-lg 
                         text-gray-900 bg-cyan-500 hover:bg-cyan-400 
                         shadow-md shadow-cyan-500/40 hover:shadow-lg hover:shadow-cyan-400/40
                         focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 transition duration-300 ease-in-out"
            >
              <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                <LockClosedIcon className="h-5 w-5 text-gray-900 group-hover:text-gray-800" aria-hidden="true" />
              </span>
              Ingresar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
