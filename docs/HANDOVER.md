# Handover & Launch Guide — Megha Bike Rental

Everything needed to take this site live and hand it to the owner.

---

## Part 1 — Before launch (blocking)

### 1. Contact details — set, but test them

Both are live in `assets/js/data.js`:

```js
whatsapp:     '918798236565',
phoneDisplay: '+91 87982 36565',
email:        'meghabikerental@gmail.com',
```

The WhatsApp number drives all 16 buttons on the homepage; the email appears in
the footer, terms.html, privacy.html and the structured data. Every one reads
these three values, so changing them here changes them everywhere.

**Before launch, actually test both:**

- Open the site on a phone and tap a "Check availability" button. WhatsApp should
  open a chat to +91 87982 36565 with the vehicle name and rate pre-filled. Send
  it and confirm it arrives.
- Send a test email to `meghabikerental@gmail.com` and confirm it arrives.
  (This was originally given as `gail.com`; it was corrected to `gmail.com` on
  the owner's instruction. If mail does not arrive, that is the first thing to
  re-check.)

### 2. Photograph your fleet (highest-impact remaining task)

Six vehicles have photographs. The Meteor 350 and Himalayan are CC0. The
Classic 350, FZ-S 155, NTorq 125 and Xpulse 200 are Creative Commons photos from
Wikimedia Commons, credited on the **Photo credits** page (`credits.html`), with
number plates and passers-by blurred. They show the right model, but not your
actual bikes.

Two vehicles still show a themed illustration with a **"Photo on request"**
badge that opens WhatsApp asking for photos of that bike: **Yamaha Ray ZR 125**
and **Hero Xtreme 125R**. No licensed photo of either exists.

**So: photograph your own bikes.** It is the single biggest visual improvement
left, and renters convert better on seeing the actual vehicle anyway.

- Landscape, 4:3, at least 1200x900
- Three-quarter angle, plain background, daylight
- Save as `.jpg`, compress below 200 KB (squoosh.app is free)
- Name it exactly as the `image` field in `data.js` (e.g. `tvs-ntorq-125.jpg`)
- Flip that vehicle's `photo: false` to `photo: true`

That is the whole process — the badge disappears and the photo appears.

**Only use photos you took or that carry a licence allowing commercial use.**
Do not use Google Images results, Amazon or Flipkart listing photos, or
manufacturer press kits: crediting the photographer does not make them legal to
use. Never use anything licensed `by-nc` or `by-nd`. If you replace a credited
photo with your own, remove its line from `credits.html`.

### 2c. How the enquiry form works

When a visitor presses **Send enquiry and open WhatsApp**, two things happen:

1. The enquiry is **registered in MyTourOS** as a new website enquiry: name,
   phone, vehicle, dates, riders, hotel, notes and estimate. If they came from
   an advert, the campaign name comes too.
2. WhatsApp opens with the same details written out, and they press send.

Step 1 is silent and never blocks step 2. If MyTourOS is down, the customer
still reaches you on WhatsApp.

**One-time setup: the MyTourOS key.** Until this is done, step 1 does nothing.

1. In MyTourOS, open the Megha Bike Rental agency → **CRM Settings → Website
   enquiries** → create a key. Copy it; it starts `tos_live_` and is shown once.
2. In Netlify → **Site configuration → Environment variables** → add
   `CRM_INGEST_KEY` with that value, scoped to Functions.
3. **Deploys → Trigger deploy**, then send a test enquiry from the live site
   and check it appears in MyTourOS.

Never paste the key into any file in this project.

What you receive on WhatsApp:

```
Hi Megha Bike Rental, I would like to check availability.

Name: Asha Kumar
Phone: 98765 43210
Vehicle: Royal Enfield Classic 350 (₹1399/day)
Pickup: 10 Sep 2026 at 09:00
Return: 13 Sep 2026
Duration: 3 days
Riders: 2
Estimated total: ₹4,197
Hotel pickup: Hotel Polo Towers
```

The vehicle list is generated from `BIKES` in `data.js`, so it can never drift
from your fleet, and anything with `available: false` shows as "(on rent)" and
cannot be selected. The estimate is `price × days` — it does **not** include the
deposit or hotel-delivery charge, and the message says "estimated" for that
reason. If you add extra charges, say so when you reply.

Tapping "Check availability" on a vehicle card scrolls to this form and
preselects that vehicle. The floating WhatsApp button is still a direct chat for
people who just want to ask a question. Those chats are **not** registered in
MyTourOS; add them there yourself, or connect the WhatsApp number to MyTourOS
through the WhatsApp Cloud API later.

### 2b. The theme is locked in

The site uses the **Carbon & Racing Red** palette with the **Water** finish:
near-black surfaces, a racing-red accent, frosted cards over a soft red glow.

It is set on one line at the top of `index.html`, `terms.html` and
`privacy.html`:

```html
<html lang="en-IN" data-palette="carbon" data-finish="water">
```

To restyle the entire site later, change those two words in those four files (index, terms, privacy, credits).
Nothing else. The available options are listed at the top of
`assets/css/themes.css`:

- **Palettes:** sand · ivory · glacier · steel · obsidian · espresso ·
  midnight · burgundy · carbon · gunmetal · abyss · dusk
- **Finishes:** matte · crystal · water · metal · vapour

The theme picker used during design has been removed, so visitors cannot change
the site's appearance.

### 3. Fill in the TBD items

Search the project for `TBD`:

```
grep -rn "TBD" . --include=*.html --include=*.js --include=*.md
```

Visible to customers, so these must be resolved before launch:

- Hotel pickup and drop charge — `index.html`, hotel pickup panel + FAQ
- Security deposit amount — `index.html` panel, `terms.html` section 2
- Fuel policy — `index.html` FAQ, `terms.html` section 4
- Helmets included or not — `index.html` panel, `terms.html` section 6
- Riding outside Meghalaya — `index.html` FAQ, `terms.html` section 7
- Cancellation policy — `index.html` FAQ, `terms.html` section 10
- Minimum rider age, late return charge, damage liability — `terms.html`

Remove the amber "Draft" notice boxes from `terms.html` and `privacy.html` once
their contents are final.

### 4. Have the legal pages reviewed

`terms.html` and `privacy.html` are drafts written as a starting point, not legal
advice. Have a lawyer read them before relying on them — particularly the damage
liability, deposit and limitation of liability clauses.

---

## Part 2 — Deploying to Cloudflare Pages (free)

### Step 1 — Put the code on GitHub

```
git init
git add .
git commit -m "Megha Bike Rental website"
gh repo create meghabikerental --private --source=. --push
```

### Step 2 — Connect Cloudflare Pages

1. Sign up free at https://dash.cloudflare.com
2. **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
3. Authorise GitHub, pick the `meghabikerental` repo
4. Build settings — leave everything empty:
   - Framework preset: **None**
   - Build command: **(blank)**
   - Build output directory: **/**
5. **Save and Deploy**

You get a live `*.pages.dev` URL in under a minute.

### Step 3 — Point the domain

1. In Cloudflare, **Add a site** → `meghabikerental.com`, pick the **Free** plan
2. Cloudflare shows two nameservers. Set these at your domain registrar,
   replacing the existing ones. Propagation takes 1–24 hours.
3. Back in your Pages project → **Custom domains** → add `www.meghabikerental.com`
4. Add `meghabikerental.com` too, and set it to redirect to the `www` version so
   you do not split SEO ranking across two addresses.

SSL is issued automatically and free. Nothing to configure.

**After every content change:** `git add . && git commit -m "..." && git push`.
Cloudflare redeploys automatically in under a minute.

### Fallback — GitHub Pages

If Cloudflare is not an option: repo **Settings → Pages → Deploy from branch →
main / (root)**, then add a file named `CNAME` at the project root containing
`www.meghabikerental.com`, and point a CNAME DNS record at
`<username>.github.io`. Also free, also fine for commercial use, marginally slower
in India.

---

## Part 3 — After launch (SEO)

Do these in order. The first two matter more than everything else on this page.

1. **Create a Google Business Profile** at https://business.google.com.
   For "bike rental in Shillong" searches, the map listing outranks websites.
   This is the single highest-return action available. Add real photos, hours,
   the phone number, and the website link. Ask every happy customer for a review.

2. **Submit to Google Search Console** at https://search.google.com/search-console.
   Verify ownership via the DNS TXT record Cloudflare makes easy, then submit
   `https://www.meghabikerental.com/sitemap.xml`. Indexing takes days to weeks.

3. **Add a real business address** to `data.js` and to the JSON-LD in
   `index.html` if there is a physical shopfront. Local SEO leans heavily on it.

4. **Validate the structured data** at https://validator.schema.org — paste the
   live URL. It should report LocalBusiness and FAQPage with no errors.

5. **Check the page speed** at https://pagespeed.web.dev. A static site this size
   should score 95+ on mobile. If it drops, the cause is almost always a large
   unoptimised image.

6. **Write destination content later.** Pages like "Shillong to Dawki by bike" or
   "Best rides around Cherrapunji" are what actually pull in tourist search
   traffic. Each new page needs adding to `sitemap.xml`.

---

## Part 4 — Everyday edits for the owner

Everything routine lives in **one file**: `assets/js/data.js`.

**Change a price** — find the vehicle, edit `price: 1399`. Numbers only, no `₹`,
no commas.

**Mark a bike as rented out** — change `available: true` to `available: false`.
The card greys out and its button is disabled. Set it back when returned.

**Add a vehicle** — copy an existing block, change every field, add the image to
`assets/images/bikes/`. `category` must be one of `cruiser`, `adventure`,
`street`, `scooter`.

**Remove a vehicle** — delete its block, including the closing `},`.

**Change the phone number** — edit `whatsapp` and `phoneDisplay` at the top.

After any edit: `git add . && git commit -m "update prices" && git push`.
Live in about a minute.

> If the cheapest vehicle changes, the "from ₹899" line also appears in the hero
> text, the footer, and the meta description in `index.html`. Update those too.

### If something breaks

The most common cause is a missing comma or quote in `data.js`, which makes the
fleet grid render empty. Check the browser console (F12) for a red error naming
the line. `git revert` undoes the last change if needed.
