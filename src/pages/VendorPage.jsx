import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { useVendor } from '../hooks/useVendor.js'
import { useAuth } from '../hooks/useAuth.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import PromotionsList from '../features/promotions/PromotionsList.jsx'
import PromotionForm from '../features/promotions/PromotionForm.jsx'
import { subscribeToDishInfo } from '../features/allergen-and-halal-info/dishInfoService.js'
import DishInfoBadge from '../features/allergen-and-halal-info/DishInfoBadge.jsx'
import DishInfoEditor from '../features/allergen-and-halal-info/DishInfoEditor.jsx'
import FavouriteButton from '../features/favourites/FavouriteButton.jsx'
import ReviewList from '../features/rating-and-reviews/ReviewList.jsx'
import ReviewForm from '../features/rating-and-reviews/ReviewForm.jsx'
import OpeningHours from '../features/opening-hours/OpeningHours';
import HoursEditor from '../features/opening-hours/HoursEditor';

function VendorPage() {
  const { id } = useParams()
  const { vendor, menu, loading, error } = useVendor(id)
  const { user } = useAuth()
  const [dishInfoMap, setDishInfoMap] = useState({})

  useEffect(() => {
    if (!id) return
    const unsubscribe = subscribeToDishInfo(id, setDishInfoMap, console.error)
    return () => unsubscribe()
  }, [id])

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
  const isOwner = Boolean(user && vendor.ownerUid && user.uid === vendor.ownerUid)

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
      <OpeningHours shopId={id} />
        {isOwner && <HoursEditor shopId={id} ownerUid={vendor.ownerUid} />}
      <HoursEditor shopId={id} ownerUid={vendor.ownerUid} />
      <FavouriteButton shopId={id} shopName={vendor.name} />
      <MenuList items={items} />

      <div style={{ marginTop: '24px' }}>
        <h3 className="section-title">Allergen &amp; Halal Info</h3>
        {items.map((item) => (
          <div key={item.id} className="card" style={{ marginBottom: '12px', padding: '12px' }}>
            <strong>{item.name}</strong>
            <DishInfoBadge info={dishInfoMap[item.id]} />
            {isOwner && (
              <DishInfoEditor
                shopId={id}
                itemId={item.id}
                initialInfo={dishInfoMap[item.id]}
              />
            )}
          </div>
        ))}
      </div>
      <ReviewList shopId={id} user={user} vendorOwnerUid={vendor.ownerUid} />
        {user && <ReviewForm shopId={id} user={user} />}
    </section>
  )
}

export default VendorPage