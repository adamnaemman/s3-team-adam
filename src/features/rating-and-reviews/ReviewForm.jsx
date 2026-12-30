// 2416409
// Feature: Ratings and Reviews - Form for signed-in students to submit a review
import { useState } from 'react'
import { addReview } from './reviewsService.js'

function ReviewForm({ shopId, user }) {
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  if (!user) return null

  async function handleSubmit(e) {
    e.preventDefault()
    if (!comment.trim()) {
      setError('Please write a short comment before submitting.')
      return
    }
    setError('')
    setSubmitting(true)
    try {
      await addReview(shopId, user, rating, comment)
      setComment('')
      setRating(5)
    } catch (err) {
      setError(err.message || 'Could not submit review.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
      <h3>Write a review</h3>
      <div style={{ marginBottom: '0.5rem' }}>
        <label htmlFor="review-rating">Rating (1–5) </label>
        <select
          id="review-rating"
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
        >
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {n} star{n > 1 ? 's' : ''}
            </option>
          ))}
        </select>
      </div>
      <div style={{ marginBottom: '0.5rem' }}>
        <textarea
          rows={3}
          style={{ width: '100%' }}
          placeholder="Share your experience with the food and service..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </div>
      {error && <p className="field-error">{error}</p>}
      <button type="submit" className="btn" disabled={submitting}>
        {submitting ? 'Submitting...' : 'Post review'}
      </button>
    </form>
  )
}

export default ReviewForm