import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error: unknown) {
    const authError = error as { code?: string; message?: string };
    // Gracefully handle normal popup dismissal, user cancellation, or second click
    if (
      authError?.code === 'auth/popup-closed-by-user' ||
      authError?.code === 'auth/cancelled-popup-request'
    ) {
      // User closed the popup window or cancelled without signing in
      return null;
    }
    if (authError?.code === 'auth/popup-blocked') {
      console.warn('Google sign-in popup was blocked by browser settings.');
      throw new Error('Sign-in popup was blocked by your browser. Please enable popups or tap "Play as Guest".', { cause: error });
    }
    console.warn('Google sign-in status:', authError?.message || error);
    throw error;
  }
};

// Connection test
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn("Firebase client is currently offline.");
    }
  }
}
testConnection();

export interface FirestoreErrorInfo {
  error: string;
  operationType: 'create' | 'update' | 'delete' | 'list' | 'get' | 'write';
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

export const handleFirestoreError = (error: unknown, operationType: FirestoreErrorInfo['operationType'], path: string | null = null): never => {
  const user = auth.currentUser;
  const message = error instanceof Error ? error.message : String(error);
  const errorInfo: FirestoreErrorInfo = {
    error: message,
    operationType,
    path,
    authInfo: {
      userId: user?.uid ?? null,
      email: user?.email ?? null,
      emailVerified: user?.emailVerified ?? null,
      isAnonymous: user?.isAnonymous ?? null,
      tenantId: user?.tenantId ?? null,
      providerInfo: user?.providerData?.map(p => ({
        providerId: p.providerId ?? null,
        email: p.email ?? null,
      })) || []
    }
  };
  console.error('Firestore Error: ', JSON.stringify(errorInfo));
  throw new Error(JSON.stringify(errorInfo));
};

export const reportAndParseError = (error: unknown, op: FirestoreErrorInfo['operationType'], path: string | null = null): string => {
  try {
    handleFirestoreError(error, op, path);
  } catch (jsonErr) {
    return parseFirestoreError(jsonErr);
  }
  return 'Unknown error';
};

export const parseFirestoreError = (err: unknown): string => {
  let message: string;
  let opType: FirestoreErrorInfo['operationType'] | undefined;

  if (err instanceof Error) {
    try {
      const info = JSON.parse(err.message) as FirestoreErrorInfo;
      message = info.error;
      opType = info.operationType;
    } catch {
      message = err.message;
    }
  } else {
    message = String(err);
  }

  const opNames = {
    create: 'creating',
    update: 'updating',
    delete: 'deleting',
    list: 'loading',
    get: 'fetching',
    write: 'saving'
  };
  
  const op = opType ? opNames[opType] : 'processing';
  
  if (message.includes('Missing or insufficient permissions') || message.includes('permission-denied')) {
    return `Permission Denied: You don't have the required access to ${op} this record. Please check if you're the match admin or if the match has ended.`;
  }
  
  if (message.toLowerCase().includes('quota exceeded')) {
     return "Daily limit reached. The stadium is at full capacity. Please try again tomorrow.";
  }

  if (message.includes('not-found')) {
    return "The requested record could not be found. It may have been deleted.";
  }

  return `Stadium Error: We ran into an issue while ${op} data. (${message})`;
};
