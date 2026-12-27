// 2419467
// Feature: Allergen and halal info
// Displays Halal status and allergen badges for one menu item

export default function DishInfoBadge({ info }) {
    if (!info) return null;

    const allergens = Array.isArray(info.allergens) ? info.allergens : [];

    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px', alignItems: 'center' }}>
        <span className="badge">
            {info.halal ? 'Halal' : 'Not halal'}
        </span>

        {allergens.length > 0 ? (
            allergens.map((allergen) => (
            <span key={allergen} className="badge muted">
                {allergen}
            </span>
            ))
        ) : (
            <span className="muted" style={{ fontSize: '0.85em' }}>
            No allergens listed
            </span>
        )}

        {info.notes && (
            <span className="muted" style={{ fontSize: '0.85em' }}>
            ({info.notes})
            </span>
        )}
        </div>
    );
}