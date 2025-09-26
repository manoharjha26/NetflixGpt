 
 
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAnxLiljcHJ7coLJ7_eeVh8MB2M11TV2Yo",
  authDomain: "netflix-aa221.firebaseapp.com",
  projectId: "netflix-aa221",
  storageBucket: "netflix-aa221.appspot.com", // 👈 small fix: should end with .appspot.com
  messagingSenderId: "237925485988",
  appId: "1:237925485988:web:d2afc9175a7c328c410531",
  measurementId: "G-Z0JEQKNZVY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// ✅ always lowercase `auth` (not `Auth`)
export const Auth = getAuth(app);