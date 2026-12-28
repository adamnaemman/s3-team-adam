// 2416409
// Feature: Ratings and Reviews - Review list, average rating, and vendor reply box
import { useEffect, useState } from 'react'
import { subscribeToShopReviews, replyToReview } from './reviewsService.js'

function ReviewList({ shopId, user, vendorOwnerUid }) {
  const [reviews, setReviews] = useState([])
  const [error, setError] = useState('')
  const [replyDrafts, setReplyDrafts] = useState({})
  const [savingId, setSavingId] = useState(null)

  const isOwner = Boolean(user && vendorOwnerUid && user.uid === vendorOwnerUid)

  useEffect(() => {
    if (!shopId) return undefined
    const unsubscribe = subscribeToShopReviews(
      shopId,
      (rows) => {
        setReviews(rows)
        setError('')
      },
      (err) => setError(err.message || 'Could not load reviews.')
    )
    return unsubscribe
  }, [shopId])

  const average =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) / reviews.length).toFixed(1)
      : null

  async function handleReply(reviewId) {
    const text = (replyDrafts[reviewId] || '').trim()
    if (!text) return
    setSavingId(reviewId)
    try {
      await replyToReview(reviewId, text)
      setReplyDrafts((prev) => ({ ...prev, [reviewId]: '' }))
    } catch (err) {
      setError(err.message || 'Could not save reply.')
    } finally {
      setSavingId(null)
    }
  }

  return (
    <section style={{ marginTop: '1.5rem' }}>
      <h3>
        Reviews{' '}
        {average ? (
          <span className="badge">
            {average} / 5 ({reviews.length})
          </span>
        ) : (
          <span className="muted">(No reviews yet)</span>
        )}
      </h3>

      {error && <p className="field-error">{error}</p>}

      {reviews.map((review) => (
        <div key={review.id} className="card" style={{ marginBottom: '0.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong>{review.studentName || 'Student'}</strong>
            <span className="badge">{review.rating} / 5</span>
          </div>
          <p style={{ margin: '0.5rem 0' }}>{review.comment}</p>

          {review.vendorReply && (
            <p className="muted" style={{ marginTop: '0.5rem', paddingLeft: '0.75rem', borderLeft: '2px solid #ccc' }}>
              <strong>Vendor reply:</strong> {review.vendorReply}
            </p>
          )}

          {isOwner && (
            <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                placeholder="Write a reply..."
                value={replyDrafts[review.id] || ''}
                onChange={(e) =>
                  setReplyDrafts((prev) => ({ ...prev, [review.id]: e.target.value }))
                }
                style={{ flex: 1 }}
              />
              <button
                type="button"
                className="btn"
                disabled={savingId === review.id}
                onClick={() => handleReply(review.id)}
              >
                {savingId === review.id ? 'Saving...' : 'Reply'}
              </button>
            </div>
          )}
        </div>
      ))}
    </section>
  )
}

export default ReviewList