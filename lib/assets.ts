import { db } from '@/lib/firebase';
import { collection, addDoc, getDocs, serverTimestamp, query, orderBy } from 'firebase/firestore';
import { type Asset } from '@/lib/data';

// A type for the data we send to Firestore (without the client-side ID)
export type NewAssetData = Omit<Asset, 'id' | 'added' | 'lastScanned'>;

// Function to get all assets from Firestore
export async function getAssets(): Promise<Asset[]> {
    const assetsCol = collection(db, 'assets');
    const q = query(assetsCol, orderBy('added', 'desc'));
    const assetSnapshot = await getDocs(q);
    const assetList = assetSnapshot.docs.map(doc => {
        const data = doc.data();
        return {
            id: doc.id,
            ...data,
            // Convert Firestore Timestamp to ISO string if it's not already
            added: data.added?.toDate ? data.added.toDate().toISOString() : new Date().toISOString(),
            lastScanned: data.lastScanned?.toDate ? data.lastScanned.toDate().toISOString() : undefined,
        } as Asset;
    });
    return assetList;
}

// Function to add a new asset to Firestore
export async function addAsset(assetData: NewAssetData): Promise<string> {
  const assetsCol = collection(db, 'assets');
  const docRef = await addDoc(assetsCol, {
    ...assetData,
    added: serverTimestamp() // Use server-side timestamp
  });
  return docRef.id;
}
