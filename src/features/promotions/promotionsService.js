// 2412941
// Feature: Promotions
// Firestore service for subscribing to, adding, and deleting shop promotions.

import { collection, query, where, onSnapshot, addDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore'
import { db } from '../../firebase.js'

export function subscribeToShopPromotions(shopId, onData, onError) {
  const q = query(
    collection(db, 'promotions'),
    where('shopId', '==', shopId),
  )

  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      onData(items)
    },
    onError,
  )
}

export async function addPromotion(shopId, promo) {
  return addDoc(collection(db, 'promotions'), {
    shopId,
    title: promo.title.trim(),
    description: promo.description.trim(),
    discountPercent: Number(promo.discountPercent),
    active: true,
    createdAt: serverTimestamp(),
  })
}

export async function deletePromotion(promoId) {
  return deleteDoc(doc(db, 'promotions', promoId))
}