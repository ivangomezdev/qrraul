import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBwwDRFgBokh0ShbVaIpTXax3MyDzcftr0",
  authDomain: "qrcode-2cbff.firebaseapp.com",
  projectId: "qrcode-2cbff",
  storageBucket: "qrcode-2cbff.firebasestorage.app",
  messagingSenderId: "852529090742",
  appId: "1:852529090742:web:23e42a8154701604ac5617"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

export default app;

