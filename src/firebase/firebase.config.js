import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyCMgW6NFtiRFN_gnO5GJb9PrSRc1QL0S4o",
  authDomain: "job-track-5ebdc.firebaseapp.com",
  projectId: "job-track-5ebdc",
  storageBucket: "job-track-5ebdc.firebasestorage.app",
  messagingSenderId: "154924212235",
  appId: "1:154924212235:web:d53725a4067f5bce37270e"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);