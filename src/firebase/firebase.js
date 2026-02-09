import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Configuração oficial do seu projeto npsa-cc453
const firebaseConfig = {
  apiKey: "AIzaSyD0y2jgRFTl4G_hbKFm8u11VIzKzf73Gw0",
  authDomain: "npsa-cc453.firebaseapp.com",
  projectId: "npsa-cc453",
  storageBucket: "npsa-cc453.firebasestorage.app",
  messagingSenderId: "313943145402",
  appId: "1:313943145402:web:0a98ce94d33210c71ffb83",
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// Exporta os serviços para usar no restante do projeto
export const auth = getAuth(app);
export const db = getFirestore(app);