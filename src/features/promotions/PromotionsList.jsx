// 2412941
// Feature: Promotions
// Renders active promotions for a shop and allows the owner to delete them.

import { useEffect, useState } from 'react'
import {
  subscribeToShopPromotions,
  deletePromotion,
} from './promotionsService.js'

function PromotionsList({ shopId, ownerUid, currentUserUid }) {
  const [promotions, setPromotions] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    if (!shopId) return
    const unsubscribe = subscribeToShopPromotions(
      shopId,
      (data) => {
        setPromotions(data.filter((p) => p.active !== false))
        setError('')
      },
      (err) => setError(err.message || 'Could not load promotions.'),
    )
    return () => unsubscribe()
  }, [shopId])

  async function handleDelete(promoId) {
    try {
      await deletePromotion(promoId)
    } catch (err) {
      setError(err.message || 'Failed to delete promotion.')
    }
  }

  const isOwner = Boolean(currentUserUid && ownerUid && currentUserUid === ownerUid)

  if (error) return <p className="field-error">{error}</p>
  if (promotions.length === 0) return null

  return (
    <section style={{ margin: '1rem 0' }}>
      <h3>Active Promotions</h3>
      <div className="grid">
        {promotions.map((promo) => (
          <div key={promo.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong>{promo.title}</strong>
              <span className="badge">{promo.discountPercent}% OFF</span>
            </div>
            {promo.description && <p className="muted">{promo.description}</p>}
            {isOwner && (
              <button
                type="button"
                className="btn"
                onClick={() => handleDelete(promo.id)}
              >
                Remove
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export default PromotionsList