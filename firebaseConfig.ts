import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBDIEqsfmUFIt2fI_-uHM_bHjnbx7KTWJ4",
  authDomain: "echotwin-2410.firebaseapp.com",
  projectId: "echotwin-2410",
  storageBucket: "echotwin-2410.firebasestorage.app",
  messagingSenderId: "810532467571",
  appId: "1:810532467571:web:cf0e59e97df4cd85460b06",
  measurementId: "G-E3EF9KNTEG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Initialize Analytics only if supported
let analytics = null;
isSupported().then((supported) => {
  if (supported) {
    analytics = getAnalytics(app);
  }
});

const db = getFirestore(app);
const storage = getStorage(app);

export { app, analytics, auth, db, storage };
