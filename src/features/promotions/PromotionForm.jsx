// 2412941
// Feature: Promotions
// Form for the owning vendor to add a new promotion for their shop.

import { useState } from 'react'
import { addPromotion } from './promotionsService.js'

function PromotionForm({ shopId, ownerUid, currentUserUid }) {
  const [title, setTitle] = useState('')
  const [discountPercent, setDiscountPercent] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Only show the form to the user who owns this shop
  if (!currentUserUid || currentUserUid !== ownerUid) return null

  async function handleSubmit(e) {
    e.preventDefault()
    const discount = Number(discountPercent)

    if (!title.trim()) {
      setError('Title is required.')
      return
    }
    if (!discountPercent || Number.isNaN(discount) || discount <= 0 || discount > 100) {
      setError('Discount must be between 1 and 100.')
      return
    }

    setError('')
    setSubmitting(true)
    try {
      await addPromotion(shopId, { title, discountPercent: discount, description })
      setTitle('')
      setDiscountPercent('')
      setDescription('')
    } catch (err) {
      setError(err.message || 'Could not add promotion.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit} style={{ margin: '1rem 0' }}>
      <h3>Add Promotion</h3>
      {error && <p className="field-error">{error}</p>}

      <label htmlFor="promo-title">Title</label>
      <input
        id="promo-title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="e.g. Lunch Combo"
      />

      <label htmlFor="promo-discount">Discount (%)</label>
      <input
        id="promo-discount"
        type="number"
        min="1"
        max="100"
        value={discountPercent}
        onChange={(e) => setDiscountPercent(e.target.value)}
        placeholder="15"
      />

      <label htmlFor="promo-desc">Description</label>
      <input
        id="promo-desc"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Optional deal details"
      />

      <button type="submit" className="btn" disabled={submitting}>
        {submitting ? 'Adding…' : 'Add promotion'}
      </button>
    </form>
  )
}

export default PromotionForm