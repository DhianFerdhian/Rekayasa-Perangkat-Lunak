// firebase-config.js
const firebaseConfig = {
    apiKey: "AIzaSyCe8bIl5s0SKBJIKauW21knPlPNne11lD4",
    authDomain: "input-nilai-mahasiswa-812b1.firebaseapp.com",
    projectId: "input-nilai-mahasiswa-812b1",
    storageBucket: "input-nilai-mahasiswa-812b1.firebasestorage.app",
    messagingSenderId: "569237937631",
    appId: "1:569237937631:web:f7495bfe4e29692ed7786a",
    measurementId: "G-7156QB5180"
};

// Initialize Firebase
try {
    const app = firebase.initializeApp(firebaseConfig);
    const db = firebase.firestore();
    
    // Test connection dengan collection yang benar
    db.collection("nilai_mahasiswa").doc("test").set({
        test: "connection",
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
    }).then(() => {
        console.log("Firestore connection test successful");
    }).catch((error) => {
        console.error("Firestore connection test failed:", error);
    });
    
    console.log("Firebase initialized successfully");
} catch (error) {
    console.error("Firebase initialization error:", error);
}