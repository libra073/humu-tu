import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyCCF5tnFU7qAJUHU_Uj_OpJ0t4mB-xftDk",
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "humu-tu.firebaseapp.com",
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "humu-tu",
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "humu-tu.firebasestorage.app",
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "45222964808",
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:45222964808:web:0f397a50b0ed74f1abb27d",
};

// Log to help debug (remove in production)
if (typeof window !== 'undefined') {
    console.log('Firebase Config:', {
        apiKey: firebaseConfig.apiKey?.substring(0, 10) + '...',
        projectId: firebaseConfig.projectId,
        hasEnvVars: !!process.env.NEXT_PUBLIC_FIREBASE_API_KEY
    });
}

// Initialize Firebase (singleton pattern)
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// --- Firestore Types & Converters ---

export interface UserProfile {
    uid: string;
    displayName: string;
    photoURL?: string;
    isPremium: boolean;
    trialStart: number | null;
    createdAt: number;
}

export interface Stream {
    id: string;
    hostId: string;
    hostName: string;
    title: string;
    viewerCount: number;
    isActive: boolean;
    startedAt: number;
}

export interface ChatMessage {
    id: string;
    streamId: string;
    userId: string;
    userName: string;
    text: string;
    timestamp: number;
}

export const converters = {
    users: {
        toFirestore: (data: UserProfile) => data,
        fromFirestore: (snap: any) => snap.data() as UserProfile
    },
    streams: {
        toFirestore: (data: Stream) => data,
        fromFirestore: (snap: any) => snap.data() as Stream
    },
    messages: {
        toFirestore: (data: ChatMessage) => data,
        fromFirestore: (snap: any) => snap.data() as ChatMessage
    }
};

export { app, auth, db, storage };
