import { db, auth } from '@/lib/firebase';
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp, query, orderBy } from 'firebase/firestore';
import { type Client, type NewClientValues } from '@/app/(main)/clients/types';
import { addAuditLog } from './audit';

// Function to get all clients from Firestore
export async function getClients(): Promise<Client[]> {
    const clientsCol = collection(db, 'clients');
    const q = query(clientsCol, orderBy('createdAt', 'desc'));
    const clientSnapshot = await getDocs(q);
    const clientList = clientSnapshot.docs.map(doc => {
        const data = doc.data();
        return {
            id: doc.id,
            ...data,
            // Convert Firestore Timestamp to ISO string if it's not already
            createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : new Date().toISOString(),
        } as Client;
    });
    return clientList;
}

// Function to add a new client to Firestore
export async function addClient(clientData: NewClientValues): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error("User not authenticated");

  const clientsCol = collection(db, 'clients');
  const docRef = await addDoc(clientsCol, {
    ...clientData,
    assetCount: 0, // Initialize with zero assets
    createdAt: serverTimestamp() // Use server-side timestamp
  });

  await addAuditLog({
      action: 'CREATE_CLIENT',
      user: {
          id: user.uid,
          email: user.email || 'N/A',
      },
      details: `Created new client: ${clientData.name} (ID: ${docRef.id})`
  });

  return docRef.id;
}

// Function to delete a client from Firestore
export async function deleteClient(clientId: string, clientName: string): Promise<void> {
    const user = auth.currentUser;
    if (!user) throw new Error("User not authenticated");

    const clientDoc = doc(db, 'clients', clientId);
    await deleteDoc(clientDoc);

    await addAuditLog({
      action: 'DELETE_CLIENT',
      user: {
          id: user.uid,
          email: user.email || 'N/A',
      },
      details: `Deleted client: ${clientName} (ID: ${clientId})`
  });
}
