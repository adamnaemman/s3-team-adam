import { Link, useParams } from 'react-router'
import { useVendor } from '../hooks/useVendor.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import { useAuth } from '../hooks/useAuth.js'
import PromotionsList from '../features/promotions/PromotionsList.jsx'
import PromotionForm from '../features/promotions/PromotionForm.jsx'
import FavouriteButton from '../features/favourites/FavouriteButton.jsx'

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
      <PromotionsList
        shopId={id}
        ownerUid={vendor.ownerUid}
        currentUserUid={user?.uid}
      />
      <PromotionForm
        shopId={id}
        ownerUid={vendor.ownerUid}
        currentUserUid={user?.uid}
      />
      <FavouriteButton shopId={id} shopName={vendor.name} />
      <MenuList items={items} />
    </section>
  )
}

export default VendorPage
