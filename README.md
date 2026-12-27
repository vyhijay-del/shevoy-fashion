# Shevoy Fashion — Online Shopping Website

A free, mobile-first static shopping website for **Shevoy Fashion**
(Instagram: [@shevoy_off](https://www.instagram.com/shevoy_off)),
built for GitHub Pages. No build step, no server, no monthly cost.

Launch categories: sarees, kurtis, dupattas, jewellery and handbags.
The website and all customer-facing messages are in English.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure: shop, checkout, confirmation, track / cancel / return, policies |
| `styles.css` | Maroon / gold / cream ethnic-fashion design, mobile-first |
| `app.js` | Store config, pricing logic, cart, checkout, orders, cancel/track/return |
| `products.js` | Product catalogue data (replace with real supplier data) |

## Before launch — fill the config

Open `app.js` and edit the `CONFIG` object at the top:

```js
const CONFIG = {
  UPI_ID: "your-upi-id@bank",           // real UPI ID for online payments
  SUPPORT_EMAIL: "support@example.com", // email that receives order details
  WHATSAPP_NUMBER: "",                  // e.g. "919876543210" (country code + number)
  ...
};
```

- Until a real `UPI_ID` is set, the site never shows a fake QR/payment link.
  UPI orders instead show: *"UPI payment will be confirmed on WhatsApp/email
  after order."*
- `SUPPORT_EMAIL` and `WHATSAPP_NUMBER` enable the **"Send order details"**
  buttons (prefilled email / WhatsApp message) on the confirmation, cancel
  and return screens. If neither is set, customers are asked to save their
  Order ID and the store contacts them on their mobile number.

## Products and pricing

Edit `products.js`. Each product has: `id`, `name`, `category`, `images`,
`mrp`, `costPrice`, `shipping`, `margin`, `returnDays`, `rating`,
`sizes`, `colors`, `meeshoUrl` (owner reference only, never shown to
customers) and `description`.

Pricing is calculated automatically in `app.js`:

- **COD price** = `costPrice + shipping + margin` (rounded)
- **Online (UPI) price** = COD price − 5%, but **never below**
  `costPrice + shipping + 40% of margin` — so the online discount can
  never erase the protected margin.
- MRP strikethrough and "% off" are shown **only when `mrp` is higher
  than the selling price**. Always enter the product's genuine MRP.
- **Product photos:** add **3–4 image URLs per product** in the `images`
  array so customers can see the product properly — e.g. front, back,
  close-up and worn/held shots:

  ```js
  images: [
    "https://example.com/product-front.jpg",
    "https://example.com/product-back.jpg",
    "https://example.com/product-closeup.jpg",
    "https://example.com/product-worn.jpg"
  ],
  ```

  The **first image** is the main photo on the product card (the second
  photo fades in on hover on desktop, and a "4 photos" badge + dots show
  there are more). Tapping a product opens a gallery with thumbnails,
  prev/next arrows, dot indicators, a photo counter and swipe support
  on mobile. Leave `images: []` to use a built-in category placeholder
  graphic; a broken image URL automatically falls back to that
  placeholder, so the site never shows a broken image. (A legacy single
  `image: "url"` field still works, but `images` is preferred.)
  Use only images you have the right to use.

Suggested margin bands: ₹30–50 on ₹50–100 cost items, ₹60–100 on
₹101–300, ₹100–180 on ₹301–600, ₹180–300 above ₹600. Adjust per product.

## How orders flow

1. Customer browses, adds to cart (size/colour/quantity), and checks out
   with name, 10-digit mobile, email, full address, 6-digit PIN code
   (city/state auto-filled via the free India Post PIN API, with manual
   fallback), landmark, and payment choice: **COD** (full price) or
   **UPI** (extra 5% off).
2. A review screen asks the customer to reconfirm the address and mobile
   number before placing the order.
3. The site generates an **Order ID** (`SF` + timestamp), saves the order
   in the customer's browser (`localStorage`), and shows a confirmation
   screen with a **Cancel Order** button.
4. The customer taps **Send on WhatsApp / Send by Email** to send the full
   order details to the store owner. **The owner then places the supplier
   order personally** — the website never places supplier orders.
5. **UPI orders:** the payable amount includes unique paise (e.g. ₹475.37)
   and the Order ID goes in the payment note, so manual verification is
   unambiguous. The customer enters the UTR number and sends the payment
   screenshot; status stays **Payment Verification Pending** until the
   owner confirms the money actually arrived in the bank/UPI app.
   Only then should the supplier order be placed.
6. **Cancel Order:** requires the exact Order ID + the mobile number used
   for that order + a reason. A wrong match is rejected, so one order can
   never cancel another. Shipped orders show the refuse-delivery / return
   guidance instead.
7. **Track Order:** Order ID + mobile number shows the saved order status.
8. **Return Order:** Order ID + matching mobile, name, pickup address,
   PIN code, reason and product photo (preview on the page; customer also
   sends the photo on WhatsApp/email). The return window is checked using
   each product's `returnDays` from the recorded delivery date; after the
   window ends, the site clearly says return is no longer possible.
   Verify the product/photos against the supplier order before approving.

### Important limitation (free static hosting)

GitHub Pages is static hosting, so orders are stored in each customer's
own browser and reach the owner through the WhatsApp/email send buttons.
There is no central database or automatic payment confirmation yet.
When a PAN card is available, add a payment gateway (e.g. Razorpay /
Cashfree) and a small backend/database for automatic payment tracking,
and include the gateway fee in the margin calculation.

## Enable GitHub Pages (free hosting)

1. Push these files to the `shevoy-fashion` repository (root of the
   `main` branch).
2. On GitHub, open the repository → **Settings** → **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**,
   branch **`main`**, folder **`/ (root)`**, then **Save**.
4. Wait a minute — the site goes live at
   `https://<github-username>.github.io/shevoy-fashion/`.
5. Put that link in the Instagram bio (@shevoy_off) and Facebook bio.

## Local test

Open `index.html` in a browser, or run a quick syntax check:

```bash
node --check app.js
node --check products.js
```
