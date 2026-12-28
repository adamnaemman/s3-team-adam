// 2418711 · Feature: Favourites — Save/remove button shown on any shop page.
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../../hooks/useAuth.js'
import {
  removeFavourite,
  saveFavourite,
  subscribeToMyFavourites,
} from './favouritesService.js'

function FavouriteButton({ shopId, shopName }) {
  const { user } = useAuth()
  const [favouriteIds, setFavouriteIds] = useState([])
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!user) {
      setFavouriteIds([])
      return
    }
    return subscribeToMyFavourites(
      user.uid,
      (list) => setFavouriteIds(list.map((fav) => fav.shopId)),
      (err) => setError(err.message),
    )
  }, [user])

  if (!user) {
    return (
      <p className="muted">
        <Link to="/login">Log in</Link> to save this shop.
      </p>
    )
  }

  const saved = favouriteIds.includes(shopId)

  async function handleToggle() {
    setBusy(true)
    setError(null)
    try {
      if (saved) {
        await removeFavourite(user.uid, shopId)
      } else {
        await saveFavourite(user.uid, shopId, shopName)
      }
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  return (
    <p className="favourite-row">
      <button type="button" className="btn" onClick={handleToggle} disabled={busy}>
        {saved ? '★ Saved — remove' : '☆ Save to favourites'}
      </button>
      {error && <span className="field-error"> {error}</span>}
    </p>
  )
}

export default FavouriteButton