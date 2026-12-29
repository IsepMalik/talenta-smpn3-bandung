// Ganti nilai placeholder di bawah ini dengan konfigurasi dari Firebase Console:
// Project Settings -> Your Apps -> Web App -> SDK setup and configuration
export const firebaseConfig = {
  apiKey: "GANTI_DENGAN_API_KEY",
  authDomain: "GANTI_DENGAN_PROJECT_ID.firebaseapp.com",
  projectId: "GANTI_DENGAN_PROJECT_ID",
  storageBucket: "GANTI_DENGAN_PROJECT_ID.appspot.com",
  messagingSenderId: "GANTI_DENGAN_SENDER_ID",
  appId: "GANTI_DENGAN_APP_ID"
};

export function isFirebaseConfigured() {
  return (
    firebaseConfig.apiKey &&
    !firebaseConfig.apiKey.startsWith("GANTI_") &&
    firebaseConfig.projectId &&
    !firebaseConfig.projectId.startsWith("GANTI_")
  );
}
