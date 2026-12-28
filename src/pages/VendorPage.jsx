import { Link, useParams } from 'react-router'
import { useVendor } from '../hooks/useVendor.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import ReviewList from '../features/rating-and-reviews/ReviewList.jsx'
import ReviewForm from '../features/rating-and-reviews/ReviewForm.jsx'
import { useAuth } from '../hooks/useAuth.js'

function VendorPage() {
  const { id } = useParams()
  const { vendor, menu, loading, error } = useVendor(id)
  const { user } = useAuth()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />

  if (!vendor) {
    return (
      <section>
        <h2 className="section-title">Vendor not found</h2>
        <p className="muted">There is no vendor called “{id}”. <Link to="/">Back to vendors</Link></p>
      </section>
    )
  }

  const items = menu.map((item) => ({ ...item, vendorName: vendor.name }))

  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · {vendor.openHours}</p>
      <MenuList items={items} />
      <ReviewList shopId={id} user={user} vendorOwnerUid={vendor.ownerUid} />
        {user && <ReviewForm shopId={id} user={user} />}
    </section>
  )
}

export default VendorPage
