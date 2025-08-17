import { 
  collection, 
  addDoc, 
  getDocs, 
  deleteDoc, 
  doc, 
  query, 
  orderBy, 
  where,
  serverTimestamp,
  Timestamp 
} from 'firebase/firestore';
import { db } from './firebase';

export interface FormSubmission {
  id?: string;
  formType: 'data-migration' | 'home' | 'methane-mitigation' | 'fintech' | 'callback';
  name: string;
  email: string;
  phone: string;
  message?: string;
  company?: string;
  service?: string;
  datetime?: string; // For callback scheduling
  source?: string;
  timestamp: Timestamp | Date;
  status?: 'new' | 'contacted' | 'closed';
}

const COLLECTION_NAME = 'form-submissions';

// Submit a new form
export const submitForm = async (formData: Omit<FormSubmission, 'id' | 'timestamp'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      ...formData,
      timestamp: serverTimestamp(),
      status: 'new'
    });
    console.log('Form submitted successfully with ID:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('Error submitting form:', error);
    throw new Error('Failed to submit form. Please try again.');
  }
};

// Get all form submissions
export const getAllSubmissions = async (): Promise<FormSubmission[]> => {
  try {
    const q = query(collection(db, COLLECTION_NAME), orderBy('timestamp', 'desc'));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as FormSubmission[];
  } catch (error) {
    console.error('Error getting submissions:', error);
    throw new Error('Failed to load submissions.');
  }
};

// Get submissions by form type
export const getSubmissionsByType = async (formType: FormSubmission['formType']): Promise<FormSubmission[]> => {
  try {
    const q = query(
      collection(db, COLLECTION_NAME), 
      where('formType', '==', formType),
      orderBy('timestamp', 'desc')
    );
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as FormSubmission[];
  } catch (error) {
    console.error('Error getting submissions by type:', error);
    throw new Error('Failed to load submissions.');
  }
};

// Delete a submission
export const deleteSubmission = async (id: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, id));
    console.log('Submission deleted successfully');
  } catch (error) {
    console.error('Error deleting submission:', error);
    throw new Error('Failed to delete submission.');
  }
};

// Helper function to convert legacy localStorage data to Firestore
export const migrateLegacyData = async (): Promise<void> => {
  try {
    // Migrate home messages
    const homeMessages = JSON.parse(localStorage.getItem('homeMessages') || '[]');
    for (const msg of homeMessages) {
      await submitForm({
        formType: 'home',
        name: msg.name,
        email: msg.email,
        phone: msg.phone,
        company: msg.company,
        service: msg.service,
        message: msg.message
      });
    }

    // Migrate fintech messages
    const fintechMessages = JSON.parse(localStorage.getItem('fintechMessages') || '[]');
    for (const msg of fintechMessages) {
      await submitForm({
        formType: 'fintech',
        name: msg.name,
        email: msg.email,
        phone: msg.phone,
        message: msg.message
      });
    }

    // Migrate data migration messages
    const dataMigrationMessages = JSON.parse(localStorage.getItem('dataMigrationMessages') || '[]');
    for (const msg of dataMigrationMessages) {
      await submitForm({
        formType: 'data-migration',
        name: msg.name,
        email: msg.email,
        phone: msg.phone,
        message: msg.message
      });
    }

    // Migrate methane mitigation messages
    const methaneMessages = JSON.parse(localStorage.getItem('methaneMessages') || '[]');
    for (const msg of methaneMessages) {
      await submitForm({
        formType: 'methane-mitigation',
        name: msg.name,
        email: msg.email,
        phone: msg.phone,
        message: msg.message
      });
    }

    console.log('Legacy data migration completed');
  } catch (error) {
    console.error('Error migrating legacy data:', error);
  }
};
