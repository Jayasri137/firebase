// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyClCbPG_3sGnXCZivVNYHjNuDkUEL8vb7M",
  authDomain: "login-2b869.firebaseapp.com",
  projectId: "login-2b869",
  storageBucket: "login-2b869.firebasestorage.app",
  messagingSenderId: "561234298345",
  appId: "1:561234298345:web:9994e8480d661d25183778",
  measurementId: "G-WQ5HFG63F7"
};  

// Initialize Firebase
const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: "select_account"
});