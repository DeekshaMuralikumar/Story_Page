

import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDN5kA5GIND7Ai9zsQLmwX16mWJtpzjVZU",
  authDomain: "todoapp-58042.firebaseapp.com",
  projectId: "todoapp-58042",
  storageBucket: "todoapp-58042.firebasestorage.app",
  messagingSenderId: "1015545782702",
  appId: "1:1015545782702:web:3c0c849a2520ba3905a83f",
  measurementId: "G-CF9YHP9RMZ"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
