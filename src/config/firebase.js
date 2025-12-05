// Firebase configuration
// For production, use environment variables
export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDemoKeyForDevelopment",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "exchange-platform-demo.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "exchange-platform-demo",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "exchange-platform-demo.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "123456789",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:123456789:web:abcdef123456",
};

export const mapboxToken = import.meta.env.VITE_MAPBOX_TOKEN || "";
export const socketUrl = import.meta.env.VITE_SOCKET_URL || "http://localhost:3001";
