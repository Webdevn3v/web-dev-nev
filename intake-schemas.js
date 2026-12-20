/* Product-specific intake schemas for paid Done For You orders.
   One engine (intake.js) renders whatever buildSchema() returns.
   Field ids are shared across products, so a Connect the Dots Kit (or an order
   with several products) asks each shared question once. */
(function (root) {
  'use strict';

  const ACTIONS = ['Call', 'Text', 'Email', 'Book an appointment', 'Request a quote', 'Pay online', 'Visit my website', 'Save my contact', 'Leave a review'];
  const FILE_IMG = '.png,.jpg,.jpeg,.webp,.gif';
  const FILE_ANY = '.png,.jpg,.jpeg,.webp,.gif,.pdf';

  /* every question, by id */
  const FIELDS = {
    business_name:  { type: 'text', label: 'Business name', required: true, autocomplete: 'organization' },
    person_name:    { type: 'text', label: 'Your name', required: true, autocomplete: 'name' },
    person_title:   { type: 'text', label: 'Professional title', required: true, autocomplete: 'organization-title' },
    phone:          { type: 'tel',  label: 'Phone', required: true, autocomplete: 'tel' },
    email:          { type: 'email', label: 'Email', required: true, autocomplete: 'email' },
    website:        { type: 'url', label: 'Website', hint: 'Optional. Include https://' },
    social_links:   { type: 'textarea', label: 'Social links', hint: 'One per line.', rows: 3 },
    logo:           { type: 'file', label: 'Logo', accept: FILE_ANY, max: 3 },
    headshot:       { type: 'file', label: 'Headshot', accept: FILE_IMG, max: 2 },
    photos:         { type: 'file', label: 'Photographs', hint: 'Up to 10 images.', accept: FILE_IMG, max: 10 },
    brand_colors:   { type: 'text', label: 'Brand colors', hint: 'Names or hex codes, e.g. navy, #C9A66A. Leave blank to use the style you picked.' },
    contact_actions:{ type: 'checkboxes', label: 'Contact actions to show', options: ACTIONS, required: true },
    intro:          { type: 'textarea', label: 'Short introduction', hint: 'Two or three sentences about you and the business.', required: true, rows: 4 },
    primary_action: { type: 'select', label: 'The one thing a customer should do first', required: true,
                      options: ['Call', 'Text', 'Book an appointment', 'Request a quote', 'Visit my website', 'Other'] },
    primary_action_other: { type: 'text', label: 'Describe that action', required: true, showIf: { id: 'primary_action', eq: 'Other' } },
    destinations:   { type: 'textarea', label: 'Services or places customers can go', hint: 'One per line, with a link if there is one.', required: true, rows: 5 },
    booking_link:   { type: 'url', label: 'Booking link', hint: 'Optional.' },
    payment_link:   { type: 'url', label: 'Payment link', hint: 'Optional.' },
    inquiry_link:   { type: 'url', label: 'Inquiry or contact form link', hint: 'Optional.' },
    description:    { type: 'textarea', label: 'What the business does', required: true, rows: 5 },
    services:       { type: 'textarea', label: 'Services', hint: 'One per line.', required: true, rows: 5 },
    pricing:        { type: 'textarea', label: 'Pricing to show', hint: 'Only what you want public. Optional.', rows: 3 },
    location:       { type: 'textarea', label: 'Location or service area', required: true, rows: 2 },
    portfolio:      { type: 'file', label: 'Portfolio or work samples', hint: 'Images or PDFs, up to 10.', accept: FILE_ANY, max: 10 },
    testimonials:   { type: 'textarea', label: 'Testimonials', hint: 'Paste a few, with who said them. Optional.', rows: 5 },
    faqs:           { type: 'textarea', label: 'FAQs', hint: 'Questions customers ask, with your answers. Optional.', rows: 5 },
    has_site:       { type: 'radio', label: 'Do you have a website or domain now?', options: ['Yes', 'No'], required: true },
    existing_site:  { type: 'url', label: 'Current website or domain', required: true, showIf: { id: 'has_site', eq: 'Yes' } },
    brand_assets:   { type: 'file', label: 'Other brand assets', hint: 'Brand guide, fonts, extra logos.', accept: FILE_ANY, max: 5 },
    style_choice:   { type: 'select', label: 'Industry style', hint: 'Pre-filled from what you picked. Change it if you like.', required: true,
                      options: ['Real Estate', 'Roofing', 'HVAC', 'Interior Design', 'Dental', 'Law', 'Funeral Home'] },
    notes:          { type: 'textarea', label: 'Anything else we should know?', hint: 'Optional.', rows: 3 }
  };

  /* sections group fields; `shared` sections are collected once for any combination */
  const SECTIONS = {
    start:      { title: 'Your style', fields: ['style_choice'], shared: true },
    identity:   { title: 'Business identity', fields: ['business_name'], shared: true },
    contact:    { title: 'Contact details', fields: ['phone', 'email'], shared: true },
    links:      { title: 'Website and social', fields: ['website', 'social_links'], shared: true },
    brand:      { title: 'Logo and colors', fields: ['logo', 'brand_colors'], shared: true },

    card_you:   { title: 'You', fields: ['person_name', 'person_title', 'headshot'] },
    card_actions:{ title: 'Contact actions', fields: ['contact_actions'] },

    door_intro: { title: 'Introduction', fields: ['intro'] },
    door_action:{ title: 'Primary customer action', fields: ['primary_action', 'primary_action_other'] },
    door_where: { title: 'Services and destinations', fields: ['destinations'] },
    door_links: { title: 'Booking, payment and inquiry links', fields: ['booking_link', 'payment_link', 'inquiry_link'] },
    door_media: { title: 'Photographs', fields: ['photos'] },

    site_about: { title: 'About the business', fields: ['description'] },
    site_services:{ title: 'Services and pricing', fields: ['services', 'pricing'] },
    site_where: { title: 'Location', fields: ['location'] },
    site_work:  { title: 'Portfolio', fields: ['portfolio'] },
    site_proof: { title: 'Testimonials and FAQs', fields: ['testimonials', 'faqs'] },
    site_action:{ title: 'Primary customer action', fields: ['primary_action', 'primary_action_other'] },
    site_existing:{ title: 'Existing website', fields: ['has_site', 'existing_site', 'brand_assets'] },

    finish:     { title: 'Anything else', fields: ['notes'], shared: true }
  };

  const PRODUCT_SECTIONS = {
    card:    ['start', 'card_you', 'identity', 'contact', 'links', 'brand', 'card_actions', 'finish'],
    door:    ['start', 'identity', 'door_intro', 'contact', 'door_action', 'door_where', 'door_links', 'links', 'brand', 'door_media', 'finish'],
    website: ['start', 'identity', 'site_about', 'site_services', 'site_where', 'site_work', 'site_proof', 'contact', 'site_action', 'site_existing', 'brand', 'links', 'finish']
  };
  const NAMES = { card: 'Digital Business Card', door: 'Digital Door', website: 'Mobilized Website', kit: 'Connect the Dots Kit' };

  /* products: any of card|door|website|kit. The kit is card + door + website. */
  function expand(products) {
    const out = [];
    (products || []).forEach(p => {
      (p === 'kit' ? ['card', 'door', 'website'] : [p]).forEach(x => { if (PRODUCT_SECTIONS[x] && !out.includes(x)) out.push(x); });
    });
    return out;
  }

  /* Returns [{ id, title, fields:[{id, ...def}] }] with shared sections first and
     each field id appearing once. */
  function buildSchema(products) {
    const list = expand(products);
    const seenSection = new Set();
    const seenField = new Set();
    const ordered = [];
    const add = id => {
      if (seenSection.has(id)) return;
      seenSection.add(id);
      const fields = SECTIONS[id].fields.filter(f => !seenField.has(f));
      fields.forEach(f => seenField.add(f));
      if (fields.length) ordered.push({ id, title: SECTIONS[id].title, fields: fields.map(f => Object.assign({ id: f }, FIELDS[f])) });
    };
    const shared = ['start', 'identity', 'contact', 'links', 'brand'];
    if (list.length > 1) shared.forEach(add);
    list.forEach(p => PRODUCT_SECTIONS[p].filter(id => id !== 'finish').forEach(add));
    add('finish');
    return ordered;
  }

  const api = { FIELDS, SECTIONS, NAMES, buildSchema, expand };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.TDSIntake = api;
})(typeof window !== 'undefined' ? window : globalThis);
