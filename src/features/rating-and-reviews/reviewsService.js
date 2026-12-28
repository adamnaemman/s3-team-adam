// 2416409
// Feature: Ratings and Reviews - Firestore service functions
import {
  collection,
  query,
  where,
  onSnapshot,
  addDoc,
  updateDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '../../firebase'

export function subscribeToShopReviews(shopId, onData, onError) {
  const q = query(collection(db, 'reviews'), where('shopId', '==', shopId))
  return onSnapshot(
    q,
    (snap) => {
      const rows = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0))
      onData(rows)
    },
    onError
  )
}

export async function addReview(shopId, user, rating, comment) {
  return addDoc(collection(db, 'reviews'), {
    shopId,
    studentUid: user.uid,
    studentName: user.displayName || user.email || 'Student',
    rating: Number(rating),
    comment: comment.trim(),
    createdAt: serverTimestamp(),
  })
}

export async function replyToReview(reviewId, reply) {
  const ref = doc(db, 'reviews', reviewId)
  return updateDoc(ref, {
    vendorReply: reply.trim(),
  })
}