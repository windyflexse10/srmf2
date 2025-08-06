
import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs, serverTimestamp, query, orderBy } from 'firebase/firestore';

export type AuditLog = {
    id: string;
    action: 'CREATE_CLIENT' | 'DELETE_CLIENT' | 'USER_LOGIN' | 'USER_LOGOUT' | 'GENERATE_REPORT'; // Add more actions as needed
    user: {
        id: string;
        email: string;
    };
    timestamp: string;
    details: string;
}

export type NewAuditLog = Omit<AuditLog, 'id' | 'timestamp'>;

// Function to add a new audit log entry
export async function addAuditLog(logData: NewAuditLog): Promise<string> {
  const auditLogsCol = collection(db, 'auditLogs');
  const docRef = await addDoc(auditLogsCol, {
    ...logData,
    timestamp: serverTimestamp()
  });
  return docRef.id;
}


// Function to get all audit logs from Firestore
export async function getAuditLogs(): Promise<AuditLog[]> {
    const auditLogsCol = collection(db, 'auditLogs');
    const q = query(auditLogsCol, orderBy('timestamp', 'desc'));
    const logSnapshot = await getDocs(q);
    const logList = logSnapshot.docs.map(doc => {
        const data = doc.data();
        return {
            id: doc.id,
            ...data,
            timestamp: data.timestamp?.toDate ? data.timestamp.toDate().toISOString() : new Date().toISOString(),
        } as AuditLog;
    });
    return logList;
}
