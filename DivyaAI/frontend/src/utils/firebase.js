// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "divyaai-160dc.firebaseapp.com",
  projectId: "divyaai-160dc",
  storageBucket: "divyaai-160dc.firebasestorage.app",
  messagingSenderId: "154248446878",
  appId: "1:154248446878:web:f412bb29a5236fb1b94c8f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider()