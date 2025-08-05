// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "mernestate-app.firebaseapp.com",
  projectId: "mernestate-app",
  storageBucket: "mernestate-app.firebasestorage.app",
  messagingSenderId: "567048550093",
  appId: "1:567048550093:web:6950c1794932614032db84"
};

// Initialize Firebase
 export const app = initializeApp(firebaseConfig);