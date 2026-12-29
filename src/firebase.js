import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC2DncPkWmpDfx8qQBCVCpKtXjfrbcYU90",
  authDomain: "jannabi-cheer.firebaseapp.com",
  projectId: "jannabi-cheer",
  storageBucket: "jannabi-cheer.firebasestorage.app",
  messagingSenderId: "374089588118",
  appId: "1:374089588118:web:f21d6fdc6dafce54b951b7",
  measurementId: "G-5E6C4PZ4FL"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
