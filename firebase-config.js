import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

export const firebaseConfig = {
  apiKey: "AIzaSyA105KJhAOQxigwc5iltil-aFnz7ykruwI",
  authDomain: "love-space-3e574.firebaseapp.com",
  databaseURL: "https://love-space-3e574-default-rtdb.firebaseio.com/",
  projectId: "love-space-3e574",
  storageBucket: "love-space-3e574.firebasestorage.app",
  messagingSenderId: "9834363623",
  appId: "1:9834363623:web:829d60de594b3e7c850042"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
