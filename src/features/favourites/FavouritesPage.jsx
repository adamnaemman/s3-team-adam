// 2418711 · Feature: Favourites — My saved shops page (/favourites).
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Loading, ErrorMessage } from '../../components/Status.jsx'
import { useAuth } from '../../hooks/useAuth.js'
import { subscribeToMyFavourites } from './favouritesService.js'

function FavouritesPage() {
  const { user } = useAuth()
  const [favourites, setFavourites] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!user) return
    setLoading(true)
    const unsubscribe = subscribeToMyFavourites(
      user.uid,
      (list) => {
        setFavourites(list)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      },
    )
    return unsubscribe
  }, [user])

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />

  if (favourites.length === 0) {
    return (
      <div className="card">
        <h2>No favourites yet</h2>
        <p className="muted">Open a shop and press Save to favourites.</p>
        <Link to="/">Browse vendors</Link>
      </div>
    )
  }

  return (
    <section>
      <h2 className="section-title">My favourites</h2>
      <ul className="favourite-list">
        {favourites.map((fav) => (
          <li key={fav.id} className="card">
            <Link to={'/vendor/' + fav.shopId}>{fav.shopName || fav.shopId}</Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default FavouritesPage