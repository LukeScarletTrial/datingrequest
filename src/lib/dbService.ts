import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { db, auth } from '../firebase';

// Match types defined in types.ts
import { DatePlannerState, ChoiceOption } from '../types';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
  }
}

// Custom error helper according to the Firebase rule integration skill
function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid || null,
      email: auth.currentUser?.email || null,
      emailVerified: auth.currentUser?.emailVerified || null,
      isAnonymous: auth.currentUser?.isAnonymous || null,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Simple IP detection call with standard session storage fallback
export const getClientIp = async (): Promise<string> => {
  try {
    const response = await fetch('https://api.ipify.org?format=json');
    if (!response.ok) throw new Error("Status code " + response.status);
    const data = await response.json();
    // Sanitize IP so that it only has legal alpha-numeric characters if used as ID key
    const sanitized = (data.ip || '').replace(/[^a-zA-Z0-9_\-]/g, '_');
    return sanitized || 'anonymous_user';
  } catch (err) {
    console.warn("Could not fetch user public IP, using persistent session token instead.", err);
    let fallback = localStorage.getItem('date_proposal_fallback_ip_id');
    if (!fallback) {
      fallback = 'user_ip_' + Math.random().toString(36).substring(2, 10);
      localStorage.setItem('date_proposal_fallback_ip_id', fallback);
    }
    return fallback;
  }
};

/**
 * Loads proposal details based on their IP
 */
export const loadProposalByIp = async (ip: string): Promise<DatePlannerState | null> => {
  const path = `proposals/${ip}`;
  try {
    const docRef = doc(db, 'proposals', ip);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data() as DatePlannerState;
    }
    return null;
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
    return null;
  }
};

/**
 * Saves or updates proposal choice data matching IP
 */
export const saveProposalByIp = async (ip: string, state: DatePlannerState): Promise<void> => {
  const path = `proposals/${ip}`;
  try {
    const docRef = doc(db, 'proposals', ip);
    const payload = {
      ...state,
      ip,
      updatedAt: new Date().toISOString()
    };
    await setDoc(docRef, payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
};

export interface CustomSelectionsList {
  ip: string;
  customVibes: ChoiceOption[];
  customFoods: ChoiceOption[];
  customTimes: { value: string; label: string; emoji: string }[];
  customLocations: string[];
  updatedAt: string;
}

/**
 * Loads customized pool choices created by user
 */
export const loadCustomSelectionsByIp = async (ip: string): Promise<CustomSelectionsList | null> => {
  const path = `user_customizations/${ip}`;
  try {
    const docRef = doc(db, 'user_customizations', ip);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data() as CustomSelectionsList;
    }
    return null;
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
    return null;
  }
};

/**
 * Saves customized pools created by user
 */
export const saveCustomSelectionsByIp = async (ip: string, data: Partial<CustomSelectionsList>): Promise<void> => {
  const path = `user_customizations/${ip}`;
  try {
    const docRef = doc(db, 'user_customizations', ip);
    const payload = {
      ip,
      customVibes: data.customVibes || [],
      customFoods: data.customFoods || [],
      customTimes: data.customTimes || [],
      customLocations: data.customLocations || [],
      updatedAt: new Date().toISOString()
    };
    await setDoc(docRef, payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
};
