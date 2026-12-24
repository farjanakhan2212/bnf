<<<<<<< HEAD
# Beauty n Fashion (Portfolio Demo)

A sanitized, portfolio-safe demo copy of an existing online shop project (HTML/CSS/JS + original Firebase-based architecture converted for demo). 

## Critical preservation choices (per request)
- **Frontend/UI preserved:** original HTML structure, CSS, layout, branding visuals, animations/responsive behavior, and customer/admin page designs kept intact.
- **Original product catalog preserved:** product names, descriptions, images, prices, categories, variants/sizes, IDs, and stock fields remain unchanged (`js/seed.js`, `csv/products.csv`, `images/products/*`).
- **Only backend/data/security changed:** production Firebase connection removed; sensitive business/customer/admin data replaced with fictional demo data.

## What was changed for demo safety
- `js/config.js`: removed real Firebase config/UID/business contact info; demo config only.
- `js/data.js`: replaced Firestore/Firebase calls with local `localStorage` demo backend (persistent demo orders/products/cart/admin session).
- `js/app.js`: uses demo data layer; keeps original shop UI/flow; adds a small ?Reset demo data? control on the existing demo note.
- `js/admin.js`: local demo admin auth + local CRUD/order/status/stock/report/CSV logic; original admin UI preserved.
- `js/demo-data.js`: fictional demo customers/orders only.
- `index.html`/`admin.html`: only sensitive links/text sanitized (no design/layout rewrite). Product catalog/UI unchanged.
- `firestore.rules`, `firebase.json`, `.firebaserc`, `robots.txt`, `sitemap.xml`: sanitized placeholders/reference.
- `.gitignore`: added.

## Run locally
ES modules require HTTP serving (not `file://`).

```bash
python -m http.server 8000
```
Open `http://localhost:8000/`.

## Demo admin
- URL: `admin.html`
- Email: `admin@demo-shop.test`
- Password: `Demo123!`

(Local demo auth only; no real backend.)

## Demo features
- Original storefront/product catalog/cart/checkout flow works with demo backend
- Demo checkout creates fictional persisted orders (localStorage)
- Admin can view/update orders, manage products, see reports, export CSV
- Reset demo data restores original product catalog + fictional demo orders

## Security / publishing notes
- No real personal/business/customer data or production Firebase credentials remain in this copy.
- Original project was not a git repo in this workspace; if publishing from a repo with prior sensitive commits, clean git history (`git filter-repo`/BFG) and rotate/revoke exposed credentials before making public.
- This copy is static and GitHub Pages compatible.

## Notes
- This is a portfolio demonstration. No real payments/orders are processed.
=======
# bnf
https://farjanakhan2212.github.io/bnf/
>>>>>>> a65b4b877fbbee2abc90f172c4823d933ac75cac
