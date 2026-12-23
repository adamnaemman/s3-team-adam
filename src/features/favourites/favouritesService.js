// 2418711 · Feature: Favourites — Firestore data for saved shops.
// One favourite per student per shop: the document id is "uid_shopId".
import { collection, deleteDoc, doc, onSnapshot, query, serverTimestamp, setDoc, where } from 'firebase/firestore'
import { db } from '../../firebase.js'

export function favouriteId(uid, shopId) {
  return `${uid}_${shopId}`
}

export function subscribeToMyFavourites(uid, onData, onError) {
  const q = query(collection(db, 'favourites'), where('studentUid', '==', uid))
  return onSnapshot(
    q,
    (snapshot) => onData(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError,
  )
}

export function saveFavourite(uid, shopId, shopName) {
  return setDoc(doc(db, 'favourites', favouriteId(uid, shopId)), {
    studentUid: uid,
    shopId,
    shopName,
    createdAt: serverTimestamp(),
  })
}

export function removeFavourite(uid, shopId) {
  return deleteDoc(doc(db, 'favourites', favouriteId(uid, shopId)))
}