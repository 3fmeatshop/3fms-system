// 3FMS SYSTEM — GitHub Pages settings
// 1) In Apps Script: Deploy › Manage deployments › copy the Web app URL (ends with /exec)
// 2) Paste it below between the quotes, then Commit changes.
window.API_URL = 'https://script.google.com/macros/s/AKfycbyyrFtsocQ6Q4f5PeISW0NS-gEt42mHBxwZ-lT9YIrDtFpf0cuqwhdiXFaJArhiy4zr/exec';

// 3F ONLINE MEATSHOP (Supabase) — the customer shop uses these. Leave blank to keep using Apps Script.
// Supabase › Project Settings › API: "Project URL" and the "anon public" key (never the service_role key).
window.SB_URL = 'https://jcanexvhiafixylrfqyr.supabase.co';
window.SB_KEY = 'sb_publishable_hL99UrC3OZoYwgW16Xh04A_d2V7XZ2C';
// 🤖 Cloudflare Turnstile "I am human" check — the SITE key (public). Leave blank to switch it off.
window.TS_SITE = '';

// 🆕 NEW PRODUCTS on the home page — type the product names exactly as they show in the shop, between quotes, separated by commas.
// Example: window.NEW_PRODUCTS = ['Japanese Siomai', 'Beef Bulalo (Fresh)'];
// Leave it empty [] to hide the section.
window.NEW_PRODUCTS = [];

// 📣 PROMO POSTERS — one pops up when a customer opens the shop (once a day on each phone/computer).
// newCustomer: shown to visitors who are not logged in and to customers who have NOT used their first-order voucher yet.
// posters:     the DEFAULT posters for everyone else (voucher already used or expired, wholesale, bulk).
//              Put 2 or more and they take turns, one per day.
// For each poster:
//   image: the poster file uploaded to the top of the GitHub repo (portrait, best 1080 x 1350).
//   until: last day to show it (YYYY-MM-DD), or '' for no end date.
//   link:  where tapping the poster goes ('' = the product list).
//   on:    false = hide this poster.
// on: false (at the top) = turn ALL promo popups off.
window.PROMO = {
  on: true,
  newCustomer: { image: 'promo.jpg', until: '', link: '', alt: 'First order? P50 off + free delivery for 5 kg and up' },
  posters: [
    { image: 'promo-default.jpg', until: '', link: '', alt: 'Free delivery for orders 5 kg and up' }
  ]
};
