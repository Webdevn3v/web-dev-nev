/* One place to switch each Phase 2 decision on or off. Nothing here moves money:
   it only changes what the page shows. Every value is PROPOSED until the founder
   approves it; merging this branch is what makes the "true" values public.

   DFY_FIXED_PRICES        true  = Done For You shows the proposed fixed prices
                                   (Card $100, Door $250, Website $300, Kit $549).
                           false = the previously shown "From $250 / From $300", Kit as a quote.
   DFY_CHECKOUT_LIVE       true  = Done For You buttons go to Stripe. Turn on ONLY after Worker v2 is
                                   deployed and each DFY link redirects to the thank-you page
                                   (see HANDOFF: "Exact Stripe configuration").
                           false = "Request this" opens the inquiry form with product and style filled in.
   KIT_CHECKOUT_LIVE       false = Kit stays "Request this" even when DFY_CHECKOUT_LIVE is on. Flip only after the
                                   $549 link is activated in Stripe and a test-mode run passes.
   TAP_PIECES_OPEN         false = Tap Pieces show "Coming soon" with an email list; no checkout link is
                                   rendered. true = the stored Stripe links come back.
   AFFILIATE_TERMS_PUBLISHED false = proposed affiliate terms stay off the page.
   PRODUCT_PROMOTER_OPEN   false = Product Promoter is shown as not open yet; no application. */
const FLAGS = {
  DFY_FIXED_PRICES: true,
  DFY_CHECKOUT_LIVE: false,
  KIT_CHECKOUT_LIVE: false,   /* the $549 Kit link is created but INACTIVE in Stripe; also needs DFY_CHECKOUT_LIVE */
  TAP_PIECES_OPEN: false,   /* TEMPORARY 2026-12-21: closed until Worker v2 + n8n order notifications are live (paid Tap Pieces would otherwise go unfulfilled). Stripe links untouched. */
  AFFILIATE_TERMS_PUBLISHED: false,
  PRODUCT_PROMOTER_OPEN: false
};
