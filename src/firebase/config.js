// Firebase Configuration - Eduvia Platform
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getDatabase } from 'firebase/database'
import { getAnalytics } from 'firebase/analytics'

const firebaseConfig = {
    apiKey: "AIzaSyAE3Jgfyez6NILfqyahQSaeUJJBLXeIWRE",
    authDomain: "eduviapro.firebaseapp.com",
    databaseURL: "https://eduviapro-default-rtdb.firebaseio.com",
    projectId: "eduviapro",
    storageBucket: "eduviapro.firebasestorage.app",
    messagingSenderId: "803617939352",
    appId: "1:803617939352:web:984632df932216632455ed",
    measurementId: "G-47CHSCRQBK"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize services
export const auth = getAuth(app)
export const db = getFirestore(app)
export const rtdb = getDatabase(app)

// Initialize Analytics (only in browser)
let analytics = null
if (typeof window !== 'undefined') {
    analytics = getAnalytics(app)
}
export { analytics }

export default app
