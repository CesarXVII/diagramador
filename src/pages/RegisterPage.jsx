import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { UserPlusIcon } from '@heroicons/react/24/solid'; // Icono moderno para registro
// Asegúrate de que esta ruta de importación sea correcta para tu proyecto
// Si no estás usando Vite para la inicialización y necesitas las variables globales
// de Canvas, deberás adaptar la inicialización de Firebase aquí.
// Por ahora, mantendremos la importación original:
import { app } from '../firebase-confing/Firebase'; 

const RegisterPage = () => {
  // State para campos del formulario
  const [user, setUser] = useState(''); // Nombre de usuario (Aunque no se usa en Firebase Auth)
  const [correo, setCorreo] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Obtener la instancia de auth
  const auth = getAuth(app);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(null); // Limpiar errores anteriores
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, correo, pass);
      console.log("User registered:", userCredential.user);
      navigate('/');  // Navegar al home después del registro exitoso
    } catch (err) {
      console.error("Registration error:", err);
      
      // Mostrar errores de Firebase de forma amigable
      let errorMessage = 'Error al registrar el usuario. Por favor, inténtalo de nuevo.';
      if (err.code === 'auth/weak-password') {
        errorMessage = 'La contraseña debe tener al menos 6 caracteres.';
      } else if (err.code === 'auth/email-already-in-use') {
        errorMessage = 'Este correo electrónico ya está registrado.';
      } else if (err.code === 'auth/invalid-email') {
        errorMessage = 'El formato del correo electrónico no es válido.';
      }
      
      setError(errorMessage); 
    }
  };

  return (
    // Contenedor principal: Fondo oscuro coherente
    <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">
      
      {/* Tarjeta del Formulario (Dark Mode, Borde de Neón) */}
      <div className="w-full max-w-sm p-8 space-y-8 bg-gray-800 rounded-xl shadow-2xl border border-gray-700/50 
                    transition-all duration-300 hover:shadow-cyan-500/30">
        
        {/* Cabecera y Título */}
        <div className="text-center">
          <UserPlusIcon className="w-12 h-12 mx-auto text-cyan-400 mb-2" />
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Crear Nueva Cuenta
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            ¿Ya tienes una cuenta? 
            <Link 
              to="/login" 
              className="font-medium text-cyan-400 hover:text-cyan-300 ml-1 transition-colors duration-200"
            >
              Inicia sesión aquí
            </Link>
          </p>
        </div>

        {/* Formulario de Registro */}
        <form onSubmit={handleRegister} className="mt-8 space-y-6">
          
          {/* Campo Nombre Completo */}
          <div>
            <label htmlFor="user" className="block text-sm font-medium text-gray-300 mb-1">
              Nombre Completo
            </label>
            <input
              id="user"
              name="user"
              type="text"
              required
              className="appearance-none relative block w-full px-3 py-3 border border-gray-600 placeholder-gray-500 text-white rounded-lg 
                         bg-gray-700 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 focus:z-10 sm:text-sm"
              placeholder="Nombre Completo"
              value={user}
              onChange={(e) => setUser(e.target.value)}
            />
          </div>

          {/* Campo Correo Electrónico */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
              Correo Electrónico
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="appearance-none relative block w-full px-3 py-3 border border-gray-600 placeholder-gray-500 text-white rounded-lg 
                         bg-gray-700 focus:outline-none focus:ring-cyan-500 focus:border-cyan-500 focus:z-10 sm:text-sm"
              placeholder="tu@correo.com"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
            />
          </div>

          {/* Campo Contraseña */}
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
              placeholder="Contraseña (mínimo 6 caracteres)"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
            />
          </div>

          {/* Mensaje de Error */}
          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded relative text-sm mt-4" role="alert">
              <p className='font-semibold'>Error de Registro:</p>
              {error}
            </div>
          )}

          {/* Botón de Submit */}
          <div className='pt-2'>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-lg font-bold rounded-lg 
                         text-gray-900 bg-cyan-500 hover:bg-cyan-400 
                         shadow-md shadow-cyan-500/40 hover:shadow-lg hover:shadow-cyan-400/40
                         focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 transition duration-300 ease-in-out"
            >
              Registrarse
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;