import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import rawAppletConfig from '../firebase-applet-config.json';

interface ViteFirebaseEnv {
  VITE_FIREBASE_API_KEY?: string;
  VITE_FIREBASE_AUTH_DOMAIN?: string;
  VITE_FIREBASE_PROJECT_ID?: string;
  VITE_FIREBASE_STORAGE_BUCKET?: string;
  VITE_FIREBASE_MESSAGING_SENDER_ID?: string;
  VITE_FIREBASE_APP_ID?: string;
  VITE_FIREBASE_MEASUREMENT_ID?: string;
  VITE_FIREBASE_DATABASE_ID?: string;
}

const viteEnv: ViteFirebaseEnv =
  (typeof import.meta !== 'undefined' && (import.meta as unknown as { env?: ViteFirebaseEnv }).env) || {};

const projectId = String(viteEnv.VITE_FIREBASE_PROJECT_ID || rawAppletConfig.projectId || 'fine-dispatch-10z9n').trim();
const apiKey = String(viteEnv.VITE_FIREBASE_API_KEY || rawAppletConfig.apiKey || '').trim();
const appId = String(viteEnv.VITE_FIREBASE_APP_ID || rawAppletConfig.appId || '').trim();
const authDomain = String(
  viteEnv.VITE_FIREBASE_AUTH_DOMAIN || rawAppletConfig.authDomain || `${projectId}.firebaseapp.com`
).trim();
const storageBucket = String(
  viteEnv.VITE_FIREBASE_STORAGE_BUCKET || rawAppletConfig.storageBucket || `${projectId}.firebasestorage.app`
).trim();
const messagingSenderId = String(
  viteEnv.VITE_FIREBASE_MESSAGING_SENDER_ID || rawAppletConfig.messagingSenderId || ''
).trim();
const measurementId = String(
  viteEnv.VITE_FIREBASE_MEASUREMENT_ID || rawAppletConfig.measurementId || ''
).trim();
const firestoreDatabaseId = String(
  viteEnv.VITE_FIREBASE_DATABASE_ID || rawAppletConfig.firestoreDatabaseId || ''
).trim();

function isRealConfigValue(value: string): boolean {
  if (!value) return false;
  const upper = value.toUpperCase();
  if (upper.startsWith('MY_') || upper.startsWith('YOUR_') || upper.includes('PLACEHOLDER') || value.includes('<')) {
    return false;
  }
  return true;
}

export const firebaseProjectId = projectId;
export const isFirebaseConfigured =
  isRealConfigValue(apiKey) && isRealConfigValue(projectId) && isRealConfigValue(appId);

const resolvedConfig = {
  apiKey,
  authDomain,
  projectId,
  storageBucket,
  ...(messagingSenderId ? { messagingSenderId } : {}),
  appId,
  ...(measurementId ? { measurementId } : {}),
};

let appInstance: FirebaseApp | null = null;
let dbInstance: Firestore | null = null;
let authInstance: Auth | null = null;
let googleProviderInstance: GoogleAuthProvider | null = null;

if (isFirebaseConfigured) {
  try {
    appInstance = getApps().length > 0 ? getApps()[0]! : initializeApp(resolvedConfig);
    dbInstance = firestoreDatabaseId
      ? getFirestore(appInstance, firestoreDatabaseId)
      : getFirestore(appInstance);
    authInstance = getAuth(appInstance);
    googleProviderInstance = new GoogleAuthProvider();
  } catch (err) {
    console.warn('Firebase Web SDK initialization skipped:', err instanceof Error ? err.message : String(err));
    appInstance = null;
    dbInstance = null;
    authInstance = null;
    googleProviderInstance = null;
  }
}

export const app = appInstance;
export const db = dbInstance;
export const auth = authInstance;
export const googleProvider = googleProviderInstance;

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const currentUser = auth?.currentUser;
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: currentUser?.uid,
      email: currentUser?.email,
      emailVerified: currentUser?.emailVerified,
      isAnonymous: currentUser?.isAnonymous,
      tenantId: currentUser?.tenantId,
      providerInfo:
        currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}
