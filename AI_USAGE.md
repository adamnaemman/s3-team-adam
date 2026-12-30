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


2411639 - Amer Haziq bin Hiswandi (Nasi Beriani Gam Power · Opening Hours)

- Asked AI: where to place `<OpeningHours />` and `<HoursEditor />` inside `VendorPage.jsx`.

- Kept: Placed both components directly below `<FavouriteButton />` and above `<MenuList items={items} />` so the vendor header info stays grouped together before the menu list.

- Asked AI: Troubleshot a Vite `UNRESOLVED_IMPORT` build error for `AuthProvider` in `HoursEditor.jsx` and verified the `npm run build` output.

- Kept: Fixed the `useAuth` import path in `HoursEditor.jsx` by matching the repo's actual path (from `FavouriteButton.jsx`), confirmed the production build succeeded (`built in 650ms`), and ignored the non-blocking Vite 500 kB chunk-size warning.

- Asked AI: Diagnosed Firestore permission errors (`Missing or insufficient permissions.` and `Failed to load opening hours.`) when testing locally before the rule was deployed to `main`.

- Kept: Left the `openingHours` rule unpublished in the Firebase Console (for the Setup lead `2418711` to deploy from `main`), verified the UI permission logic worked across logged-out, other-vendor (`Kek Tapak Kuda`), and own-vendor (`Nasi Beriani Gam Power`) views, and tested the rule using the Rules Playground.