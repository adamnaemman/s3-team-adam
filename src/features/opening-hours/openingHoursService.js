// 2411639
// Feature: Opening Hours — Firestore service for reading and saving shop hours

import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from '../../firebase'; // adjust relative path if your firebase config is elsewhere

const COLLECTION = 'openingHours';

export function subscribeToHours(shopId, onData, onError) {
  if (!shopId) {
    onData(null);
    return () => {};
  }
  const ref = doc(db, COLLECTION, shopId);
  return onSnapshot(
    ref,
    (snap) => {
      onData(snap.exists() ? snap.data() : null);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

export async function saveHours(shopId, { openFrom, openTo, isOpen = true, note = '' }) {
  const ref = doc(db, COLLECTION, shopId);
  await setDoc(ref, {
    shopId,
    openFrom,
    openTo,
    isOpen,
    note,
  });
}