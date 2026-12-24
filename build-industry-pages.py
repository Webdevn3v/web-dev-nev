"""Writes the seven "Templates by business" pages and refreshes sitemap.xml.
Run from the site folder:  python3 build-industry-pages.py
Prices, checkout links and holds are read live from catalog.js by industry.js, so they never go stale here."""
import html, json, re, datetime, pathlib
e = html.escape
DAY = '2026-12-23'
JOBS = [
 dict(slug='realtor', nav='Real estate', style='golden-hour', shots='rivermore', name='Golden Hour',
  title='Realtor website template and digital business card', h1='Realtor templates that open like a front door',
  lede='A card for the open house, a front door for your link and a website for the rest. Warm portrait, soft gold.',
  does=[('Meets you at a showing','Taps to call, text or save your contact'),('Wants to see a home','Opens listings and showing times'),('Is thinking of selling','Goes straight to asking you about value')],
  q=('Can I use my own photo and brokerage name?','Yes. Your name, photo, colors, links and listings go in one settings file. Check your brokerage’s advertising rules before you publish.')),
 dict(slug='roofing', nav='Roofing', style='high-vis', shots='northline', name='High Vis',
  title='Roofing website template for contractors', h1='Roofing templates for the driveway conversation',
  lede='Your customer is outside, on a phone, looking up. Black with one bright signal, so the next step is easy to spot.',
  does=[('Has a leak right now','Finds storm help and your phone number'),('Wants a price','Goes to a request for an estimate'),('Is already a customer','Reaches the crew about their project')],
  q=('Will it work for other exterior trades?','The design does. Some wording is written for roofing, so siding or gutter companies should plan to change a few lines in the page.')),
 dict(slug='hvac', nav='Heating and cooling', style='copper-line', shots='marsh', name='Copper Line',
  title='HVAC website template for heating and cooling companies', h1='HVAC templates for the day it stops working',
  lede='Graphite, copper and cool blue, with room for the people behind the trucks.',
  does=[('Has no heat or air','Taps once to call or request service'),('Wants to know who is coming','Meets the family and saves a contact'),('Is comparing companies','Reads services and your story')],
  q=('Can it show more than one person?','Yes. The sample shows a family business, with contact buttons for each person.')),
 dict(slug='interior-designer', nav='Interior design', style='linen', shots='atelier', name='Linen',
  title='Interior designer website template', h1='Interior design templates with room to breathe',
  lede='Cream, clay and quiet type, so your rooms do the talking.',
  does=[('Is still dreaming','Browses the work, one room at a time'),('Can’t name their style','Takes a short style path'),('Is ready to start','Tells you about their space')],
  q=('Can I use it with only a few project photos?','Yes. The pages are built around a small number of large images, and you swap them in the images folder.')),
 dict(slug='dentist', nav='Dental', style='clearwater', shots='lumina', name='Clearwater',
  title='Dental website template and digital business card', h1='Dental templates that lower the shoulders',
  lede='Clean white, deep teal and plain words for people who have been putting it off.',
  does=[('Has a dental problem','Finds guidance and a next step'),('Is new to the practice','Sees what to know before a first visit'),('Is already on the way','Gets directions')],
  q=('Can patients send health details through it?','Don’t use it for that. Keep the buttons to calling, directions and your own secure booking or patient portal.')),
 dict(slug='law-firm', nav='Law', style='brass-seal', shots='frederick', name='Brass Seal',
  title='Law firm website template for small practices', h1='Law firm templates that start with the situation',
  lede='Deep brown, brass and serif type. Clients choose what happened to them, with no legal vocabulary needed.',
  does=[('Is planning ahead','Goes to planning and how it starts'),('Is handling an estate','Sees what to gather first'),('Doesn’t know where to begin','Sends the short version')],
  q=('Does it follow my bar’s advertising rules?','Those rules differ by state, so review your final wording against them before you publish.')),
 dict(slug='funeral-home', nav='Funeral homes', style='candlelight', shots='hallow', name='Candlelight',
  title='Funeral home website template', h1='Funeral home templates made for quiet moments',
  lede='Soft gold on black, large type and one calm step at a time.',
  does=[('Needs help now','Reaches a person by phone, first'),('Is planning ahead','Reads about pre-planning at their own pace'),('Is looking for support','Finds services and grief resources')],
  q=('Is a portrait required on the card?','No. This style’s card works without a photo.')),
]
PRODUCTS = [('card','digital-business-card','Digital Business Card','Call, text, email, save.'),('door','digital-door','Digital Door','Gives each visitor a next step.'),('website','mobilized-website','Mobilized Website','Services, about and contact.'),('kit','connect-the-dots','Connect the Dots Kit','All three, already linked.')]
FALLBACK = dict(card=29, door=79, website=149, kit=199)

TILE = dict(realtor='card', roofing='website', hvac='website', dentist='card')
def by_job(cur):
    return ''.join(f'''      <li><a data-tint="{j["style"]}" href="{j["slug"]}-website-template.html"><span class="st"><img src="shop/{j["shots"]}-{TILE.get(j["slug"], "card" if j["slug"] != "interior-designer" else "website")}.webp" alt="" loading="lazy" width="420" height="840"></span><b>{e(j["nav"])}</b></a></li>
''' for j in JOBS if j["slug"] != cur)

def stage(j, key):
    keys = ['card', 'door', 'website'] if key == 'kit' else [key]
    return f'<span class="st{" fan" if key == "kit" else ""}">' + ''.join(f'<img src="shop/{j["shots"]}-{k}.webp" alt="" loading="lazy" width="420" height="840">' for k in keys) + '</span>'

def page(j):
    url = f'https://thedigitalside.org/{j["slug"]}-website-template.html'
    desc = f'{j["lede"]} Try the live sample, then make it yours. One-time purchase.'
    offers = ''.join(f'''    <li data-offer="{k}"{' class="is-kit"' if k == 'kit' else ''}>
      {stage(j, k)}
      <h3>{n}</h3>
      <p>{l}</p>
      <span class="price">${FALLBACK[k]}</span>
      <div class="acts">
        <a class="buy" href="library.html#{pid}/{j["style"]}">See it</a>
        <a class="buy ghost" data-demo href="library.html#{pid}/{j["style"]}">Try it live</a>
      </div>
      <p class="wordnote"></p>
    </li>
''' for k, pid, n, l in PRODUCTS)
    faq = [j['q'], ('Do I need to code?', 'You change your details in one settings file, in a plain text editor. Some designs also have a few words to change in the page itself.'),
           ('Are there monthly fees?', 'None to The Digital Side. Each template is a one-time purchase. A web host or custom address may have its own cost.'),
           ('How does it get online?', 'The START-HERE guide walks you through it. The help page has the same steps with pictures.')]
    ld = json.dumps({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Template Library", "item": "https://thedigitalside.org/library.html"},
        {"@type": "ListItem", "position": 2, "name": j['title'], "item": url}]}, ensure_ascii=False)
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<script src="analytics.js?v=1"></script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="{e(desc)}">
<title>{e(j["title"])} | The Digital Side</title>
<meta property="og:type" content="website">
<meta property="og:site_name" content="The Digital Side">
<meta property="og:title" content="{e(j["title"])}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="https://thedigitalside.org/og/the-digital-side.jpg?v=2">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="{url}">
<link rel="stylesheet" href="storefront.css?v=12">
<link rel="stylesheet" href="depth.css?v=1">
<link rel="stylesheet" href="convert.css?v=3">
<link rel="stylesheet" href="stage3d.css?v=1">
<script type="application/ld+json">{ld}</script>
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="stylesheet" href="logo.css?v=1">
</head>
<body class="land" data-style="{j["style"]}" data-tint="{j["style"]}">
<header class="bar">
  <a class="brand logo" href="index.html"><img src="tds-logo.svg?v=1" alt="the digital side" width="139" height="78"></a>
</header>
<main>
  <h1>{e(j["h1"])}</h1>
  <p class="lede">{e(j["lede"])}</p>
  <div class="trio3">
    <div>
      <img src="shop/{j["shots"]}-card.webp" width="420" height="840" alt="{j["name"]} digital business card on a phone">
      <img src="shop/{j["shots"]}-door.webp" width="420" height="840" alt="{j["name"]} Digital Door on a phone">
      <img src="shop/{j["shots"]}-website.webp" width="420" height="840" alt="{j["name"]} mobile website on a phone">
    </div>
  </div>
  <div class="cta">
    <a class="buy" href="#pick">See prices</a>
    <a class="buy ghost" data-demo="kit" href="library.html#connect-the-dots/{j["style"]}">Try it live</a>
  </div>
  <p class="sample">Sample business shown. The {j["name"]} style.</p>

  <section aria-labelledby="does-title">
    <h2 id="does-title">What your visitor does</h2>
    <div class="scene">
      {stage(j, "door")}
      <ol>
{"".join(f"        <li><b>{e(a)}</b><span class={chr(34)}then{chr(34)}>{e(b)}</span></li>{chr(10)}" for a, b in j["does"])}      </ol>
    </div>
  </section>

  <section id="pick" aria-labelledby="pick-title">
    <h2 id="pick-title">Pick one, or take all three</h2>
    <ul class="offers">
{offers}    </ul>
  </section>

  <section aria-labelledby="inc-title">
    <div class="included">
      <h2 id="inc-title">In every download</h2>
      <ul>
        <li>One settings file for your words, colors, photos and links</li>
        <li>A START-HERE guide, from first edit to online</li>
        <li>For one published website</li>
      </ul>
    </div>
  </section>

  <section aria-labelledby="faq-title">
    <h2 id="faq-title">Before you buy</h2>
    <div class="faq">
{"".join(f"      <details><summary>{e(q)}</summary><p>{e(a)}</p></details>{chr(10)}" for q, a in faq)}    </div>
  </section>

  <section class="jobs" aria-labelledby="byjob-title">
    <h2 id="byjob-title">Another kind of business?</h2>
    <ul style="--cols:6">
{by_job(j["slug"])}    </ul>
    <div class="cta"><a class="buy ghost" href="find-your-style.html">Find your style</a></div>
  </section>
</main>
<footer>
  <a href="library.html">Template Library</a>
  <a href="help.html">Help and guides</a>
  <a href="privacy.html">Privacy</a>
  <a href="mailto:handled@thedigitalside.org">handled@thedigitalside.org</a>
</footer>
<script src="referral.js?v=2"></script>
<script src="stage3d.js?v=1"></script>
<script src="catalog.js?v=4"></script>
<script src="industry.js?v=1"></script>
<script src="depth.js?v=1"></script>
<script src="convert.js?v=1"></script>
</body>
</html>
'''
for j in JOBS:
    pathlib.Path(f'{j["slug"]}-website-template.html').write_text(page(j))
sm = pathlib.Path('sitemap.xml').read_text()
for name in ['find-your-style.html'] + [f'{j["slug"]}-website-template.html' for j in JOBS]:
    if f'/{name}<' not in sm:
        sm = sm.replace('</urlset>', f'  <url><loc>https://thedigitalside.org/{name}</loc><lastmod>{DAY}</lastmod></url>\n</urlset>')
pathlib.Path('sitemap.xml').write_text(sm)
print('wrote', len(JOBS), 'pages')
