// firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBvEYSI640sVC_Cbf2OeUCq0sm6gzoxhmQ",
  authDomain: "uml-designer-demo.firebaseapp.com",
  projectId: "uml-designer-demo",
  storageBucket: "uml-designer-demo.firebasestorage.app",
  messagingSenderId: "596720162043",
  appId: "1:596720162043:web:85f35ef8a518ed86724c5e",
  measurementId: "G-NPJ4FD3PBV"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app); // Exportar auth
export const db = getFirestore(app); // Exportar Firestore

// Solo necesitas exportar `app` adicionalmente
export { app };