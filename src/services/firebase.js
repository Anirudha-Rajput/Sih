// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC8PwN2jILi5_Rpiy6MHCFtp5Ou5hspRMM",
  authDomain: "sihh-6f3dc.firebaseapp.com",
  projectId: "sihh-6f3dc",
  storageBucket: "sihh-6f3dc.firebasestorage.app",
  messagingSenderId: "941163579738",
  appId: "1:941163579738:web:3b10a68d23babd008b8b63"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig); 
export const auth=getAuth();
export const db=getFirestore(app);
export default app;