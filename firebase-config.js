// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDNYqGdr2l5S6htPMVHXGEXJGdRGgSAxQw",
  authDomain: "campuspulse-a5b6c.firebaseapp.com",
  projectId: "campuspulse-a5b6c",
  storageBucket: "campuspulse-a5b6c.firebasestorage.app",
  messagingSenderId: "950833630808",
  appId: "1:950833630808:web:a8bf185159a1161e97842d",
  measurementId: "G-V89GJZ1ZE7"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
