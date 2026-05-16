import { initializeApp, getApps } from "firebase/app";
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  onAuthStateChanged
} from "firebase/auth";
import {
  getFirestore,
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
  writeBatch
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

export const hasFirebaseConfig = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
export const app = hasFirebaseConfig ? getApps()[0] || initializeApp(firebaseConfig) : null;
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;

export const firebaseAuthApi = {
  signIn: (email, password) => signInWithEmailAndPassword(auth, email, password),
  signOut: () => signOut(auth),
  resetPassword: (email) => sendPasswordResetEmail(auth, email),
  onChange: (callback) => onAuthStateChanged(auth, callback)
};

export const firestoreApi = {
  list: async (name, constraints = []) => {
    const snapshot = await getDocs(query(collection(db, name), ...constraints));
    return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
  },
  add: (name, payload) => addDoc(collection(db, name), { ...payload, createdAt: serverTimestamp() }),
  update: (name, id, payload) => updateDoc(doc(db, name, id), { ...payload, updatedAt: serverTimestamp() }),
  remove: (name, id) => deleteDoc(doc(db, name, id)),
  batchAttendance: async ({ session, records, logs }) => {
    const batch = writeBatch(db);
    const sessionRef = doc(collection(db, "attendance_sessions"));
    batch.set(sessionRef, { ...session, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
    records.forEach((record) => {
      const recordRef = doc(collection(db, "attendance_records"));
      batch.set(recordRef, {
        ...record,
        sessionId: sessionRef.id,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    });
    logs.forEach((log) => {
      const logRef = doc(collection(db, "reports"));
      batch.set(logRef, { ...log, sessionId: sessionRef.id, createdAt: serverTimestamp() });
    });
    await batch.commit();
    return sessionRef.id;
  },
  q: { where, orderBy }
};
