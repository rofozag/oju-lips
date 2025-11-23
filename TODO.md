# Task: Change Product Prices from USD to NGN

## Information Gathered
- Product prices are stored in `products.json` as numeric values in USD (e.g., 15.99).
- Prices are displayed with "$" symbol in multiple places:
  - `script.js`: In `createProductCard`, cart display, order summary, etc.
  - Inline HTML in `cart.html`, `checkout.html`, `product-view.html`, `admin.html` (via JS).
- Products are loaded from `products.json` into localStorage on first load.
- Admin panel allows adding new products with price input (currently assumes USD).
- Exchange rate provided: 1 USD = 1,500 NGN.

## Plan
- Update `products.json`: Multiply each product's price by 1,500 to convert to NGN.
- Update `script.js`: Replace all "$" with "₦" (Naira symbol) in price displays.
- Ensure new products added via admin are treated as NGN (no change needed in admin.html, but document for user).
- Clear or update localStorage to reflect new prices (by updating the JSON, and since script loads from JSON if localStorage empty, it will update on next visit).

## Dependent Files to be Edited
- `products.json`: Convert prices.
- `script.js`: Change currency symbol from "$" to "₦".
- `cart.html`: Change "$" to "₦" in cart item prices and totals.
- `checkout.html`: Change "$" to "₦" in order summary.
- `product-view.html`: Change "$" to "₦" in product price display.
- `admin.html`: Change "$" to "₦" in product list display.

## Followup Steps
- [x] Test the website by opening in browser to verify prices display in NGN.
- [x] If localStorage has old data, user may need to clear browser storage or reload.
- [x] Confirm with user if any other currency-related changes are needed (e.g., in admin input labels).
