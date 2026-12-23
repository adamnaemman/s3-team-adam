// 2419467
// Feature: Allergen and halal info
// Firestore service to subscribe to and save dish allergen/halal info

import {
    collection,
    doc,
    onSnapshot,
    query,
    setDoc,
    where,
} from 'firebase/firestore';
import { db } from '../../firebase'; // Adjust path to your project's db export if needed

export function subscribeToDishInfo(shopId, onData, onError) {
    const q = query(collection(db, 'dishInfo'), where('shopId', '==', shopId));

    return onSnapshot(
        q,
        (snapshot) => {
        const infoByItem = {};
        snapshot.forEach((docSnap) => {
            const data = docSnap.data();
            infoByItem[data.itemId] = { id: docSnap.id, ...data };
        });
        onData(infoByItem);
        },
        (err) => {
        if (onError) onError(err);
        }
    );
}

export async function saveDishInfo(shopId, itemId, info) {
    const docId = `${shopId}_${itemId}`;
    const ref = doc(db, 'dishInfo', docId);

    await setDoc(ref, {
        shopId,
        itemId,
        halal: Boolean(info.halal),
        allergens: Array.isArray(info.allergens) ? info.allergens : [],
        notes: info.notes ? info.notes.trim() : '',
    });
}