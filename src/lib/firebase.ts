import { initializeApp } from 'firebase/app';
import { getFirestore, connectFirestoreEmulator, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { getAuth, connectAuthEmulator } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCK2W3iwwiJdPmc9Dt4wXuF_MlaAurrah8",
  authDomain: "bigdatarhino-78508.firebaseapp.com",
  projectId: "bigdatarhino-78508",
  storageBucket: "bigdatarhino-78508.firebasestorage.app",
  messagingSenderId: "1019947763221",
  appId: "1:1019947763221:web:39749eb825bb5f65c0f01c",
  measurementId: "G-3VQZCY1793"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);

// Utility function to submit contact forms
export const submitContactForm = async (formData: {
  name: string;
  email: string;
  phone: string;
  message?: string;
  company?: string;
  service?: string;
}, page: string) => {
  try {
    const messageData = {
      ...formData,
      page,
      createdAt: serverTimestamp(),
      status: 'new'
    };

    const docRef = await addDoc(collection(db, 'contact-messages'), messageData);
    return { success: true, docId: docRef.id };
  } catch (error) {
    console.error('Firebase submission error:', error);
    throw new Error('Failed to submit form. Please try again or contact support@bigdatarhino.com');
  }
};

// Connect to emulators in development (disabled for production)
// if (import.meta.env.DEV) {
//   try {
//     connectFirestoreEmulator(db, 'localhost', 8080);
//   } catch (error) {
//     // Emulator already connected
//   }
  
//   try {
//     connectAuthEmulator(auth, 'http://localhost:9099');
//   } catch (error) {
//     // Emulator already connected
//   }
// }

export default app;
