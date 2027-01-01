# AI Usage Logp

## 2419467 — Allergen and halal info

### Week of 23 Dec 2026
- What I asked AI: Asked for step-by-step guidance to implement the Allergen and halal info feature (`dishInfoService.js`, `DishInfoBadge.jsx`, `DishInfoEditor.jsx`), wire it into `VendorPage.jsx`, write the `firestore.rules` block, and verify the rule in the Firebase Rules Playground.

- What I kept: Kept the Firestore document ID format (`{shopId}_{itemId}`), the service/badge/editor component structure, the `VendorPage.jsx` wiring, and the Rules Playground allowed/denied test workflow.

-What I changed or rejected: Changed the auth import in `VendorPage.jsx` from a nonexistent `../context/AuthContext.jsx` to the repo's existing `useAuth` hook (`../hooks/useAuth.js`), and updated `firestore.rules` to use the repo's existing `ownerOf(...)` helper instead of 
`shopOwner(...)`.
AI Usage Log — s3-team-adam

Each member adds their own entries under their matric. One entry per week: what you asked AI, what you kept, what you changed or rejected.

2418711 — Ahmad Adam Hakimi · Setup lead (Kek Tapak Kuda · Favourites)

Setup (Week 9, Nov–Dec)
- Asked AI: to check my Firestore rules for the group app (vendors, menu, users, orders), the seed page and the live hooks, and to design the shopOwner(shopId) helper for the group rules.
- Kept: the rules structure (isAdmin, ownerOf, shopOwner) and the batch orders service. I tested each rule in the Rules Playground before publishing.

Feature: Favourites (v1.0)
- Asked AI: to help design the data (collection favourites, doc id <uid>_<shopId>, fields studentUid, shopId, shopName, createdAt), the save button, the /favourites page and the rule block.
- Kept: the service functions (subscribeToMyFavourites, saveFavourite, removeFavourite), the onSnapshot hook pattern from the repo and the rule that lets a student manage only their own favourites while a vendor reads the favourites of their own shop.
- Changed: I wrote and pasted every file myself and put my matric in the header comment. When my copy-paste lost the backticks in the Link, I replaced the template string with '/vendor/' + fav.shopId so the page stopped crashing.
- Rejected: storing favourites in localStorage (does not follow the student to another device) and a rule that checks my own uid instead of shopOwner(shopId).

Feature: PWA setup (v1.1)
- Asked AI: to set up vite-plugin-pwa in vite.config.js (registerType
  autoUpdate, manifest name/short_name/theme_color, /icon-192.png +
  /icon-512.png, navigateFallback '/index.html'), add my Favourites
  runtimeCaching block, and switch src/firebase.js to initializeFirestore
  with persistentLocalCache + persistentMultipleTabManager.
- Kept: the guide section 6 vite.config.js template, the icons copied from
  my individual lab app, and the caching route pointed at
  /api/vendors.json.
- Changed: used /api/vendors.json instead of the /favourites page route
  because navigateFallback answers page navigations first; verified the
  service worker and manifest in DevTools and took docs/pwa-manifest.png
  and docs/pwa-offline.png.
- Rejected: a custom Install button in Header.jsx, since Chrome shows the
  install icon on its own once the manifest and service worker exist.

2412941 — Amirul Hakeem · Group member (Kerabu Shack · Promotions)

Setup(Week 9)
- Asked AI: Asked AI to verify each step of the setup instructions especially git commands as to not break the code
- Kept: I only asked for verification, no coding was made by the AI

Feature: Promotions (v1.0)
- Asked AI: 
    - To help design the PromotionForm.jsx, PromotionsList.jsx, promotionsService.js in src/features/promotions folder
    - To help implement my feature in VendorPage.jsx in src/pages  folder
    - To help resolve conflicts after merging main in my promotions branch
- Kept: I kept all the code provided
- Changed: I wrote and pasted the code myself and included my matric no., the feature and the file descripton which contains a brief explanation of what the file does


## 2416409 — Aqil Shahmie bin Mohd Bashir · Group member (Warung Selera Kita · Ratings and Reviews)

- **Setup & Git:** Used AI (Gemini) to resolve branch naming typos (`feature-rating-reviews` / `feature-reatings-and-reviews` → `feature-ratings-and-reviews`), fix a `git push` flag typo (`credential.helmper` → `credential.helper`), and handle syncing `feature-ratings-and-reviews` with `origin/main` while preserving local edits in `firestore.rules` and `src/pages/VendorPage.jsx`.
- **Feature & Error Debugging:**
  - **`ReferenceError: user is not defined` in `src/pages/VendorPage.jsx`:** AI identified that `user` was passed to `<ReviewList>` and `<ReviewForm>` without being imported; fixed by importing `useAuth` from `../hooks/useAuth.js` and adding `const { user } = useAuth()`.
  - **`Missing or insufficient permissions.` on reviews read/write:** AI confirmed this occurred because the new `match /reviews/{reviewId}` rule was not yet deployed to the live `s3-team-adam` Firestore project, and advised testing it locally in the Firebase Rules Playground **without publishing** so the Setup lead (`2418711`) can deploy from `main` after PR #16 is merged.
  - **Firestore Rules Playground setup:** AI guided simulating `create` on `reviews/test-review` by adding the required document data fields (`studentUid`, `shopId`, `rating`) to produce both the Allowed and Denied screenshots (`docs/ratings-rule-allowed.png` and `docs/ratings-rule-denied.png`).
  - **PR #16 alignment:** Renamed `src/features/rating-reviews` to `src/features/rating-and-reviews`, updated the imports and component wiring in `VendorPage.jsx`, and updated the `firestore.rules` block (`ownerOf()`, `affectedKeys().hasOnly(['vendorReply'])`, `isAdmin()` delete).


2411639 - Amer Haziq bin Hiswandi · Group Member (Nasi Beriani Gam Power · Opening Hours)

Setup:
- Asked AI: to guide on how to pull from the main and to create a branch
- Kept: Only git coding to copy from the main branch code was used in the terminal

Feature: Opening Hours (v1.0)
- Asked AI: where to place `<OpeningHours />` and `<HoursEditor />` inside `VendorPage.jsx`.
- Kept: Placed both components directly below `<FavouriteButton />` and above `<MenuList items={items} />` so the vendor header info stays grouped together before the menu list.

- Asked AI: Troubleshot a Vite `UNRESOLVED_IMPORT` build error for `AuthProvider` in `HoursEditor.jsx` and verified the `npm run build` output.
- Kept: Fixed the `useAuth` import path in `HoursEditor.jsx` by matching the repo's actual path (from `FavouriteButton.jsx`), confirmed the production build succeeded (`built in 650ms`), and ignored the non-blocking Vite 500 kB chunk-size warning.

- Asked AI: Diagnosed Firestore permission errors (`Missing or insufficient permissions.` and `Failed to load opening hours.`) when testing locally before the rule was deployed to `main`.
- Kept: Left the `openingHours` rule unpublished in the Firebase Console (for the Setup lead `2418711` to deploy from `main`), verified the UI permission logic worked across logged-out, other-vendor (`Kek Tapak Kuda`), and own-vendor (`Nasi Beriani Gam Power`) views, and tested the rule using the Rules Playground.

Feature: Opening Hours (v1.1)
- Asked AI: whether to cancel/close the existing pull request before pushing the updates.
- Kept: Kept the existing pull request open on `feature-opening-hours`

- Asked AI to help troubleshoot:
 ~ `git merge origin` aborting due to uncommitted local changes
 ~ merge conflicts in `AI_USAGE.md`, `firestore.rules` and `src/pages/VendorPage.jsx`
 ~ the `git: 'manager' is not a git command` push error.
- Kept:
 ~ Synced with `origin/main` by committing local edits first
 ~ running `git merge origin/main`
 ~ keeping both origin and my feature's side across the 3 conflicting files