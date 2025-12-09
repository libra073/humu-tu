import 'server-only';
import { initializeApp, getApps, getApp, cert, ServiceAccount } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';

const serviceAccount: ServiceAccount = {
    projectId: process.env.FIREBASE_PROJECT_ID || 'mock-project-id',
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL || 'mock@email.com',
    privateKey: (process.env.FIREBASE_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
};

let app;
let adminDb: FirebaseFirestore.Firestore;
let adminAuth: import('firebase-admin/auth').Auth;

try {
    if (process.env.FIREBASE_PRIVATE_KEY) {
        app = getApps().length > 0 ? getApp() : initializeApp({
            credential: cert(serviceAccount),
            projectId: process.env.FIREBASE_PROJECT_ID,
        });
        adminDb = getFirestore(app);
        adminAuth = getAuth(app);
    } else {
        console.warn('Firebase Admin: Missing credentials, running in mock mode.');
        // @ts-ignore
        adminDb = {
            collection: () => ({
                doc: () => ({
                    update: async () => { console.log('Mock DB update'); }
                })
            })
        } as any;
        adminAuth = {} as any;
    }
} catch (e) {
    console.error('Firebase Admin Init Error:', e);
}

export { adminDb, adminAuth };
