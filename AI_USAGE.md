# AI Usage Log

## 2419467 — Allergen and halal info

### Week of 23 Dec 2026
- What I asked AI: Asked for step-by-step guidance to implement the Allergen and halal info feature (`dishInfoService.js`, `DishInfoBadge.jsx`, `DishInfoEditor.jsx`), wire it into `VendorPage.jsx`, write the `firestore.rules` block, and verify the rule in the Firebase Rules Playground.

- What I kept: Kept the Firestore document ID format (`{shopId}_{itemId}`), the service/badge/editor component structure, the `VendorPage.jsx` wiring, and the Rules Playground allowed/denied test workflow.

-What I changed or rejected: Changed the auth import in `VendorPage.jsx` from a nonexistent `../context/AuthContext.jsx` to the repo's existing `useAuth` hook (`../hooks/useAuth.js`), and updated `firestore.rules` to use the repo's existing `ownerOf(...)` helper instead of 
`shopOwner(...)`.