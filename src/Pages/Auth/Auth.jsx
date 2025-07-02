// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage"; // ⬅️ أضف دي

const firebaseConfig = {
  apiKey: "AIzaSyDgne7HJsLG0vrutQbg3GRoHjMjpjx6QDg",
  authDomain: "full-e-commerce-4c3ca.firebaseapp.com",
  projectId: "full-e-commerce-4c3ca",
  storageBucket: "full-e-commerce-4c3ca.appspot.com", // ⬅️ صححها (كانت .app بدل .appspot.com)
  messagingSenderId: "412284878274",
  appId: "1:412284878274:web:faedf9482f3429316caa5b",
  measurementId: "G-YBR1L2QQMY"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app); // ⬅️ أضف دي
