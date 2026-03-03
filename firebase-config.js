
const firebaseConfig = {
  apiKey: "AIzaSyA6TGpUE7c6u8CAOUr_y1fQwy3LDjhJXE8",
  authDomain: "carbontrack-a84fd.firebaseapp.com",
  projectId: "carbontrack-a84fd",
  storageBucket: "carbontrack-a84fd.appspot.com",
  messagingSenderId: "788001508441",
  appId: "1:788001508441:web:948a9512d395235446f548",
  databaseURL: "https://carbontrack-a84fd-default-rtdb.firebaseio.com"
};

// Initialize Firebase with compatibility mode
firebase.initializeApp(firebaseConfig);

// Get a reference to the database service
const db = firebase.database();

// Make sure window.db is available for other scripts
window.db = db;