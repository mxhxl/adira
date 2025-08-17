import { 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  User,
  UserCredential 
} from 'firebase/auth';
import { auth } from './firebase';

// Admin email - in production, this should be managed through Firebase Admin SDK
const ADMIN_EMAIL = 'admin@bigdatarhino.com';

export interface AuthUser {
  uid: string;
  email: string;
  isAdmin: boolean;
}

// Sign in with email and password
export const signInAdmin = async (email: string, password: string): Promise<UserCredential> => {
  try {
    if (email !== ADMIN_EMAIL) {
      throw new Error('Unauthorized: Admin access only');
    }
    
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    console.log('Admin signed in successfully');
    return userCredential;
  } catch (error: any) {
    console.error('Sign in error:', error);
    
    // Provide user-friendly error messages
    switch (error.code) {
      case 'auth/user-not-found':
        throw new Error('Admin account not found');
      case 'auth/wrong-password':
        throw new Error('Invalid password');
      case 'auth/invalid-email':
        throw new Error('Invalid email address');
      case 'auth/user-disabled':
        throw new Error('Admin account has been disabled');
      case 'auth/too-many-requests':
        throw new Error('Too many failed attempts. Please try again later');
      default:
        throw new Error(error.message || 'Failed to sign in');
    }
  }
};

// Sign out
export const signOutAdmin = async (): Promise<void> => {
  try {
    await signOut(auth);
    console.log('Admin signed out successfully');
  } catch (error) {
    console.error('Sign out error:', error);
    throw new Error('Failed to sign out');
  }
};

// Check if user is admin
export const isAdminUser = (user: User | null): boolean => {
  return user?.email === ADMIN_EMAIL;
};

// Auth state listener
export const onAdminAuthStateChanged = (callback: (user: AuthUser | null) => void) => {
  return onAuthStateChanged(auth, (user) => {
    if (user && isAdminUser(user)) {
      callback({
        uid: user.uid,
        email: user.email!,
        isAdmin: true
      });
    } else {
      callback(null);
    }
  });
};

// Get current user
export const getCurrentAdminUser = (): AuthUser | null => {
  const user = auth.currentUser;
  if (user && isAdminUser(user)) {
    return {
      uid: user.uid,
      email: user.email!,
      isAdmin: true
    };
  }
  return null;
};
