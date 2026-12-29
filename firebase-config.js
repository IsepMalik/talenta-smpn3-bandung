// Ganti nilai placeholder di bawah ini dengan konfigurasi dari Firebase Console:
// Project Settings -> Your Apps -> Web App -> SDK setup and configuration
export const firebaseConfig = {
  apiKey: "AIzaSyBDUGoOarg2tKaEsnqaiZNd-C5AMlbkncQ",
  authDomain: "talenta-smpn3.firebaseapp.com",
  projectId: "talenta-smpn3",
  storageBucket: "talenta-smpn3.firebasestorage.app",
  messagingSenderId: "414782216524",
  appId: "1:414782216524:web:76bfbb96f51372984357e9"
};

export function isFirebaseConfigured() {
  return (
    firebaseConfig.apiKey &&
    !firebaseConfig.apiKey.startsWith("GANTI_") &&
    firebaseConfig.projectId &&
    !firebaseConfig.projectId.startsWith("GANTI_")
  );
}
