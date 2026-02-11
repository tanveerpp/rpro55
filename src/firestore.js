import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore"; 
const firebaseConfig = {
  apiKey: "AIzaSyDbCwjbsNyZa2gxkOX-fBF19Zrqd9VDTWI",
  authDomain: "fpro-1e87b.firebaseapp.com",
  projectId: "fpro-1e87b",
  storageBucket: "fpro-1e87b.firebasestorage.app",
  messagingSenderId: "459821168196",
  appId: "1:459821168196:web:9099d49d95af45225d6e11",
  measurementId: "G-C5WZPTK5KV"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)
const analytics = getAnalytics(app);