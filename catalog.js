/* =====================================================================
   THE DIGITAL SIDE: PRODUCT CATALOG
   One list, used by the Digital Door (index.html, door.html) and the
   Template Library (library.html). Add products here and nowhere else.

   Shopping order:  PRODUCT  >  STYLE  >  INDUSTRY (optional)

   TO ADD A STYLE
   1. Copy any block in `styles`, change the values, save.
   2. Put three 420x840 .webp screenshots in /shop:
      SHOTS-card.webp, SHOTS-door.webp, SHOTS-website.webp
   3. Run: node check-catalog.mjs     It must say PASS before you publish.

   TO ADD AN INDUSTRY DEMO TO A STYLE
   Add one more line to that style's `demos`. Checkout links do not change.
   New industry? Add it to `industries` first.

   STYLE FIELDS
   id         unique, lowercase, dashes. Becomes part of the page address,
              so do not change it after publishing.
   name       what shoppers see. Describe the look. Never use the sample
              business name.
   line       one short sentence.
   looks      words for the filter that appears after 12 styles.
   featured   true = also shown on the Digital Door. Leave it false for
              daily additions so the Door stays short.
   added      optional 'YYYY-MM-DD'. Shows a New tag for 14 days.
   shots      start of the screenshot file names. Also the start of the
              download zip names, for matching orders to files.
   setWording products whose page still has industry words that buyers
              cannot change in settings.js. The library tells shoppers.
              Remove a product from this list once its template is fixed.
   buy        live Stripe links. Never reuse a link.
   demos      industry demos. The first one is the default.
              Optional `shots` gives a demo its own screenshots.
   ===================================================================== */
window.TDS_CATALOG = {
  prices: { card: 29, door: 79, website: 149, kit: 199 },

  /* `tile` is the style pictured on that product's tile */
  products: [
    { key: 'card', id: 'digital-business-card', name: 'Digital Business Card', line: 'Make every introduction count.', tile: 'golden-hour' },
    { key: 'door', id: 'digital-door', name: 'Digital Door', line: 'Give every visitor a clear next step.', tile: 'golden-hour' },
    { key: 'website', id: 'mobilized-website', name: 'Mobilized Website', line: 'Your business, built for mobile.', tile: 'high-vis' },
    { key: 'kit', id: 'connect-the-dots', name: 'Connect the Dots Kit', short: 'Connect the Dots', line: 'All three, already linked together.', tile: 'golden-hour' }
  ],

  industries: [
    { id: 'real-estate', name: 'Real Estate' },
    { id: 'roofing', name: 'Roofing' },
    { id: 'hvac', name: 'HVAC' },
    { id: 'interior-design', name: 'Interior Design' },
    { id: 'dental', name: 'Dental' },
    { id: 'law', name: 'Law' },
    { id: 'funeral-home', name: 'Funeral Home' }
  ],

  styles: [
    {
      id: 'golden-hour',
      name: 'Golden Hour',
      line: 'Warm portrait, soft gold.',
      looks: ["Dark", "Warm"],
      featured: true,
      added: '',
      shots: 'rivermore',
      setWording: [],
      buy: {
        card: "https://buy.stripe.com/7sY4gzbOI2dSekc9Pd6oo00",
        door: "https://buy.stripe.com/7sY6oH1a47ycfogf9x6oo01",
        website: "https://buy.stripe.com/6oU9ATdWQg4I3Fy9Pd6oo02",
        kit: "https://buy.stripe.com/3cIeVd7ysf0E7VO2mL6oo03"
      },
      demos: [
        {
          industry: 'real-estate',
          card: "avery-cole-door.html?view=card",
          door: "avery-cole-door.html?view=paths",
          website: "avery-mobile-site.html",
          kit: "avery-cole-door.html"
        }
      ]
    },
    {
      id: 'high-vis',
      name: 'High Vis',
      line: 'Black with one bright signal.',
      looks: ["Dark", "Bold"],
      featured: true,
      added: '',
      shots: 'northline',
      setWording: ["door", "website"],
      buy: {
        card: "https://buy.stripe.com/00wfZh8Cw5q41xqf9x6oo0d",
        door: "https://buy.stripe.com/28E28r8Cw05K1xq6D16oo0e",
        website: "https://buy.stripe.com/aFa5kD4mg7ycgsk6D16oo0f",
        kit: "https://buy.stripe.com/4gM5kD6uocSw3Fyd1p6oo0g"
      },
      demos: [
        {
          industry: 'roofing',
          card: "northline-door.html?view=card",
          door: "northline-door.html?view=paths",
          website: "northline-mobile-site.html",
          kit: "northline-door.html"
        }
      ]
    },
    {
      id: 'copper-line',
      name: 'Copper Line',
      line: 'Graphite, copper and cool blue.',
      looks: ["Dark", "Bold"],
      featured: true,
      added: '',
      shots: 'marsh',
      setWording: ["card", "door", "website"],
      buy: {
        card: "https://buy.stripe.com/3cI5kDf0U3hWekc0eD6oo0l",
        door: "https://buy.stripe.com/3cIcN50605q41xq2mL6oo0m",
        website: "https://buy.stripe.com/aFafZhf0U9Gk4JC2mL6oo0n",
        kit: "https://buy.stripe.com/eVq14n9GA5q43Fy9Pd6oo0o"
      },
      demos: [
        {
          industry: 'hvac',
          card: "hvac-door.html?view=card",
          door: "hvac-door.html?view=paths",
          website: "hvac-index.html",
          kit: "hvac-door.html"
        }
      ]
    },
    {
      id: 'linen',
      name: 'Linen',
      line: 'Cream, clay and room to breathe.',
      looks: ["Light", "Warm"],
      featured: true,
      added: '',
      shots: 'atelier',
      setWording: ["card", "door", "website"],
      buy: {
        card: "https://buy.stripe.com/3cI9AT6uo5q47VO4uT6oo08",
        door: "https://buy.stripe.com/aFabJ1cSMf0Ea3W6D16oo0a",
        website: "https://buy.stripe.com/dRm3cv2e89Gka3W9Pd6oo0b",
        kit: "https://buy.stripe.com/00w8wP2e8dWA6RK5yX6oo0c"
      },
      demos: [
        {
          industry: 'interior-design',
          card: "atelier-door.html?view=card",
          door: "atelier-door.html?view=paths",
          website: "atelier-house-mobile-site.html",
          kit: "atelier-door.html"
        }
      ]
    },
    {
      id: 'clearwater',
      name: 'Clearwater',
      line: 'Clean white, deep teal.',
      looks: ["Light", "Calm"],
      featured: true,
      added: '',
      shots: 'lumina',
      setWording: ["card", "door"],
      buy: {
        card: "https://buy.stripe.com/3cI4gz2e8g4IgskgdB6oo04",
        door: "https://buy.stripe.com/dRm5kD1a4aKo0tm6D16oo05",
        website: "https://buy.stripe.com/dRmeVdbOI3hWcc4f9x6oo06",
        kit: "https://buy.stripe.com/5kQcN55qkg4Ia3W5yX6oo07"
      },
      demos: [
        {
          industry: 'dental',
          card: "lumina-door.html?view=card",
          door: "lumina-door.html?view=paths",
          website: "lumina-mobile-site.html",
          kit: "lumina-door.html"
        }
      ]
    },
    {
      id: 'brass-seal',
      name: 'Brass Seal',
      line: 'Deep brown, brass and serif type.',
      looks: ["Dark", "Classic"],
      featured: true,
      added: '',
      shots: 'frederick',
      setWording: [],
      buy: {
        card: "https://buy.stripe.com/cNi7sLdWQ9Gkdg83qP6oo0h",
        door: "https://buy.stripe.com/cNiaEX7ys6u8a3W4uT6oo0i",
        website: "https://buy.stripe.com/14A6oH8Cw5q4b80f9x6oo0j",
        kit: "https://buy.stripe.com/28E00j6uobOsfogf9x6oo0k"
      },
      demos: [
        {
          industry: 'law',
          card: "door-frederick-legacy-law.html?view=card",
          door: "door-frederick-legacy-law.html?view=paths",
          website: "frederick-legacy-law-mobile.html",
          kit: "door-frederick-legacy-law.html"
        }
      ]
    },
    {
      id: 'candlelight',
      name: 'Candlelight',
      line: 'Quiet black and gold. No photo needed on the card.',
      looks: ["Dark", "Calm"],
      featured: true,
      added: '',
      shots: 'hallow',
      setWording: ["card", "door", "website"],
      buy: {
        card: "https://buy.stripe.com/7sY00jaKE05K4JC6D16oo0p",
        door: "https://buy.stripe.com/8x23cv4mgdWAgsk7H56oo0q",
        website: "https://buy.stripe.com/28E8wP3ic8Cgekc0eD6oo0r",
        kit: "https://buy.stripe.com/cNi28r2e8g4IfogbXl6oo0s"
      },
      demos: [
        {
          industry: 'funeral-home',
          card: "hallow-grace-door.html?view=card",
          door: "hallow-grace-door.html?view=paths",
          website: "hallow-grace-index.html",
          kit: "hallow-grace-door.html"
        }
      ]
    }
  ]
};

/* PURCHASE HOLD (2026-12-22). A Buy button stays off while that product's download is known to be broken.
   Held links are moved to `heldBuy` (kept, not deleted) so they can be switched back on by deleting the entry here.
   Golden Hour card: Stripe after-payment address is http, not https (launch blocker 2).
   Clearwater kit: Stripe has no after-payment address, so a buyer would never reach the download (blocker 1).
   Release each one only after ChatGPT fixes the Stripe return page AND a $0 test order downloads. */
/* copper-line: held 2026-12-22 because the uploaded downloads have links to missing pages.
   Remove that entry once the four corrected zips are in storage and one test order has downloaded. */
window.TDS_CATALOG.hold = { 'golden-hour': ['card'], 'clearwater': ['kit'], 'copper-line': ['card', 'door', 'website', 'kit'] };
window.TDS_CATALOG.styles.forEach(function (s) {
  var keys = window.TDS_CATALOG.hold[s.id] || [];
  s.heldBuy = {};
  keys.forEach(function (k) { s.heldBuy[k] = s.buy[k]; delete s.buy[k]; });
});
