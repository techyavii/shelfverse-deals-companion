
import { initializeApp } from "firebase/app";
import { getFirestore, collection, doc, setDoc } from "firebase/firestore";

// chenge the firebaseConfig object to your Firebase project configurationss
const firebaseConfig = {
    // apiKey:import.meta.env.API_KEY,
    // authDomain: import.meta.env.AUTH_DOMAIN,
    // projectId: import.meta.env.PROJECT_ID,
    // storageBucket: import.meta.env.STORAGE_BUCKET,
    // messagingSenderId: import.meta.env.MESSAGING_SENDER_ID,
    // appId: import.meta.env.APP_ID,

    apiKey: "AIzaSyBgSMEe5xWf3J_KcNN91C748zIgqMm21x8",
    authDomain: "shelf-verse.firebaseapp.com",
    projectId: "shelf-verse",
    storageBucket: "shelf-verse.firebasestorage.app",
    messagingSenderId: "1041930609169",
    appId: "1:1041930609169:web:66009323ef3de3e29fc7b0"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);