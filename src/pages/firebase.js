// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD6dIR_BoyCjD4Bi2aUoZfaSMdDQuNcVdc",
  authDomain: "plpfss-3a7b5.firebaseapp.com",
  projectId: "plpfss-3a7b5",
  storageBucket: "plpfss-3a7b5.appspot.com",  // ✅ small typo fixed here too
  messagingSenderId: "677011068638",
  appId: "1:677011068638:web:4b67044dd0989b0773944f",
  measurementId: "G-CYNN4DM0LF"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

export { auth, db, googleProvider };
