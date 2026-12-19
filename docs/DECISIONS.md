# Decisions

Append-only log. Newest at the bottom. One entry per decision, dated.
Format: `## YYYY-MM-DD — <decision>` then Context / Decision / Consequences.

Record a decision here the moment it is made, especially when it closes a TBD in
CLAUDE.md or docs/PRD.md. If a decision is later reversed, add a new entry that
supersedes the old one — do not edit history.

## 2026-08-24 — Repo initialised with instruction files before any code

**Context.** New project, empty repo. Agents working in an empty repo tend to
invent structure and domain facts.

**Decision.** Write CLAUDE.md, docs/PRD.md, and this log first. Mark every
undecided thing as an explicit TBD rather than choosing a plausible default.

**Consequences.** Agents must ask rather than assume on anything marked TBD.
The instruction file is expected to grow by correction over time.

## 2026-08-24 — Stack deliberately not chosen

**Context.** Asked at project start; owner has not decided.

**Decision.** No framework, language, or hosting choice is made. Agents must not
presume one.

**Consequences.** No code can be written until this is resolved. When it is,
supersede this entry and update the Stack and Commands sections of CLAUDE.md.

## 2026-08-24 — Stack chosen: static HTML + CSS + vanilla JS

**Supersedes** the 2026-08-24 entry "Stack deliberately not chosen".

**Context.** The site is a brochure with WhatsApp CTAs, and will be handed to a
non-technical owner to run permanently. Requirements were: free hosting forever,
strong SEO, and the owner able to change prices without help.

**Decision.** Plain HTML, CSS and vanilla JS. No framework, no build step, no npm.
All editable content isolated into `assets/js/data.js`.

**Consequences.** Owner edits one file to change a price or the phone number. No
dependency rot, no build that breaks in two years. Costs us component reuse — the
header markup is duplicated across three HTML files, so a nav change means editing
three files. Accepted; at three pages this is cheaper than a build step.

## 2026-08-24 — Hosting: Cloudflare Pages

**Context.** Needed free, permanent hosting for a commercial site with a custom
domain.

**Decision.** Cloudflare Pages. GitHub Pages is the fallback.

**Why not Vercel.** Vercel's free Hobby tier prohibits commercial use. This is a
revenue-generating business site, so the free tier does not apply to it. Cloudflare
Pages and GitHub Pages both permit commercial use on their free tiers.

**Consequences.** Free bandwidth, free SSL, CDN presence in India. Deploys on git
push with no build step.

## 2026-08-24 — Enquiry by WhatsApp, not online booking

**Context.** Availability is tracked in the owner's head, not a system.

**Decision.** No booking engine. Every CTA opens WhatsApp with a pre-filled
message naming the vehicle and rate.

**Consequences.** Zero backend, so hosting stays free and nothing can go stale or
break. Cost: no availability shown on site, and every enquiry needs a human reply.
Revisit only if enquiry volume becomes unmanageable.

## 2026-08-24 — Placeholder vehicle images, not web-sourced photos

**Context.** Real vehicle photos were requested, to be sourced from the web.

**Decision.** Shipped original SVG placeholder illustrations instead.

**Why.** Manufacturer press images and photos found via image search are
copyrighted. Using them on a commercial site risks a takedown or an infringement
claim, and the owner carries that risk after handover.

**Consequences.** Site looks complete and consistent now, but generic. Replacing
these with photographs of the actual fleet is the single highest-impact visual
change available, and own photos also convert better than stock. See HANDOVER.md.

## 2026-08-24 — Palette changed from green to warm sand + terracotta

**Supersedes** the original green scheme.

**Context.** Owner asked for the green theme to be dropped.

**Decision.** Warm sand background (`#fbf7f1`) with a terracotta accent
(`#b4502f`) and warm near-black text. All colour lives in `:root` tokens in
`assets/css/styles.css`.

**Consequences.** Green was removed everywhere, **including from the WhatsApp
buttons**, which are now terracotta. This trades away the instant recognisability
of WhatsApp's brand green for palette consistency. If enquiry volume disappoints,
reverting just the CTA to `#25d366` is a one-token change and worth testing.

## 2026-08-24 — Photos sourced from Wikimedia Commons, verified by eye

**Supersedes** the 2026-08-24 entry "Placeholder vehicle images, not web-sourced
photos" for the five vehicles that now have photographs.

**Context.** Owner asked for real bike photos plus Shillong/Meghalaya imagery.
Stock sites carry generic motorcycles; Commons carries model-named files with
machine-readable licence metadata, which is what makes verification possible.

**Decision.** Use Commons photos under CC0 / CC BY / CC BY-SA, attributed in the
footer. Every candidate was opened and looked at before being accepted — the first
Classic 350 result was a sidecar outfit in front of a Madrid tour bus, and the
first Xpulse was a cluttered motor-show stand. Both were rejected and replaced.

**Only five of eight models had a verifiable photo.** Yamaha FZ-S 155, Yamaha
Ray ZR 125 and Hero Xtreme 125R have none on Commons, so they keep illustrations
and carry a visible "Illustration" badge rather than borrowing a lookalike.

**Consequences.** The grid is not visually uniform until the owner supplies
photos of the real fleet. That is the correct trade: a rental card showing a bike
the customer will not receive is a complaint waiting to happen. Attribution in the
footer is a licence condition and must survive future edits.

## 2026-08-24 — Theme picker added as a temporary preview tool

**Context.** Owner wanted to see palette options in place rather than judge them
from swatches, and asked for crystal, water and premium automotive treatments.

**Decision.** Six palettes and three surface finishes, selectable from a picker
in the top right. All colour was moved out of component rules into semantic
tokens (`--bg`, `--surface`, `--ink`, `--accent`, `--deep`, …) so a palette is
just a token override.

**Consequences.** Restyling is now a token edit rather than a rewrite, and the
same mechanism supports a dark mode later. Cost: component CSS may no longer
contain raw hex values — one hardcoded colour breaks five of six palettes.

**The picker must be deleted before handover** or customers can recolour the
site. Steps are in HANDOVER.md ("Pick a theme, then lock it in").

## 2026-08-24 — Placeholder vehicle art inlined rather than loaded as SVG files

**Context.** The three illustration placeholders were `.svg` files with a baked-in
light background. On the dark palettes they rendered as bright rectangles.

**Decision.** `main.js` now inlines the silhouette as SVG using `currentColor`,
so it takes the active palette's accent. The three `.svg` files were deleted.

**Consequences.** Illustrations work in every palette. The `image` field is still
read for vehicles with `photo: true`, so adding a real photograph later is still
just dropping in a file and flipping the flag.

## 2026-08-24 — Fuel policy confirmed

**Decision.** Each vehicle is handed over with half a litre to one litre of
petrol — enough to reach the nearest pump. All fuel used during the rental is at
the rider's cost, and fuel left in the tank at return is not refunded.

**Consequences.** Closes the fuel TBD on the homepage FAQ, in the requirements
panel, and in terms.html §4. A matching FAQPage schema entry was added so the
structured data still mirrors the visible page.

**Still open:** whether there is any expected fuel level at return. The policy as
stated implies none, but it has not been confirmed.

## 2026-08-24 — Second photo search for the three unmatched models: still nothing

**Context.** Owner flagged the missing photos for Yamaha FZ-S 155, Yamaha
Ray ZR 125 and Hero Xtreme 125R.

**Decision.** Keep the illustrations. Openverse carries FZ-S photos but only
under NonCommercial licences, which a paid rental site cannot use. Commons has
neither the Ray ZR 125 nor the Xtreme 125R; its nearest hits are different
machines (2007 CBZ Xtreme, Hunk 160R, FZ16, Fascino).

**Consequences.** These three require owner photography. To stop the gap being
dead weight, the placeholder badge became a WhatsApp link — "Photo on request →"
— that asks for photos of that specific bike, turning a missing asset into an
enquiry.

## 2026-08-24 — Theme options expanded to 12 palettes x 5 finishes

**Decision.** Added six palettes (Ivory & Ink, Steel & Electric, Espresso &
Cream, Burgundy & Brass, Gunmetal & Chrome, Dusk & Coral) and two finishes
(Metal, Vapour). All 60 combinations verified to render.

**Consequences.** More to choose from, and the dark-palette correction blocks in
themes.css now list eight selectors each. **Adding a further dark palette means
adding it to those lists**, or its photo backgrounds and spec chips will stay
light.

## 2026-08-24 — Helmet policy confirmed: two per bike, free

**Decision.** Two helmets are supplied with every vehicle at no charge — one for
the rider, one for the pillion. They remain the business's property and are
chargeable if lost or damaged.

**Consequences.** Closes the helmet TBD in the FAQ, the requirements panel and
terms.html §6. Because it is a concrete, verifiable promise and helmets are
legally mandatory for both riders in Meghalaya, it was promoted to the hero trust
list — replacing "Instant WhatsApp booking", which duplicated the CTA sitting
directly above it — and added to the meta description. A matching FAQPage schema
entry keeps structured data mirroring the page.

**Note:** the chargeable-if-lost clause in terms.html §6 is a standard rental
term, not something the owner stated. Confirm or remove it.

## 2026-08-24 — Guest communications email added, domain unverified

**Decision.** `meghabikerental@gail.com` was given as the guest communications
address and is wired in as `BUSINESS.email` in data.js. It surfaces in the
footer, terms.html §14, privacy.html §11, a new privacy.html §2b covering email
correspondence, and the LocalBusiness structured data — all reading the one value.

**The domain was NOT corrected.** `gail.com` reads as a typo for `gmail.com`, but
silently rewriting a contact address is not a call to make on the owner's behalf:
if the guess is wrong, enquiries go to a stranger. The literal value was used, a
warning comment sits above it in data.js, `main.js` logs a console warning while
the domain matches `@gail.com`, and HANDOVER.md §1b asks for a test message.

**Consequences.** If the address is wrong, every non-WhatsApp enquiry is lost
silently — email bounces are not always visible to the sender. This must be
tested before launch, not assumed.

## 2026-08-24 — Contact details set: +91 88558 53857, meghabikerental@gmail.com

**Decision.** Real WhatsApp number wired in, and the email domain corrected from
`gail.com` to `gmail.com` on the owner's explicit instruction — superseding the
earlier decision to leave the literal value untouched.

**Consequences.** All 16 WhatsApp buttons on the homepage, plus the `tel:` and
`mailto:` links on all three pages, now resolve to real destinations. The
placeholder-detection console warnings are gone: the `@gail.com` check was
deleted as resolved, and the `919XXXXXXXXX` check no longer fires. `telephone`
was added to the LocalBusiness structured data now that the number is real.

**No placeholder contact values remain in any site file** — verified by grep for
`9XXXX`, `919XXXXXXXXX`, `gail.com`, `TBD@` and `email@example`.

## 2026-08-24 — Landscapes moved to CC0; bike credits moved to a credits page

**Context.** Owner asked for the footer photo-credits paragraph to be removed and
for attribution-free bike photos to be found.

**What was searched.** Commons filtered to CC0 / public-domain only. Result: of
the five vehicles with photos, **only Meteor 350 and Himalayan have CC0 sources**
— the two already in use. There is no CC0 photograph of the Classic 350,
NTorq 125 or Xpulse 200. Openverse's FZ-S results are all NonCommercial.

**Decision.**
1. **All landscape photography replaced with CC0 / public-domain images**, so it
   needs no attribution at all: Shillong Peak (hero, CC0), Nohkalikai Falls (PD),
   Ward's Lake (CC0), Lyngksiar Falls Sohra (CC0), Smit village (CC0).
2. The three CC BY / CC BY-SA **vehicle** photos were kept, with attribution moved
   to `credits.html` and a one-line footer pointer. CC BY-SA 4.0 §3(a)(2) permits
   satisfying attribution "by providing a URI or hyperlink to a resource that
   includes the required information", so a linked credits page is compliant.

**The credits could not simply be deleted.** Attribution is a condition of those
licences; removing it terminates the licence and makes the use infringement on a
commercial site. Footer credit text went from ~700 to 263 characters.

**Consequences.** Lost the Dawki/Umngot and living-root-bridge photos — no CC0
equivalent exists — so the destination cards are now Nohkalikai, Lyngksiar, Smit
and Ward's Lake. To reach zero attribution entirely, the Classic 350, NTorq and
Xpulse must revert to illustrations (`photo: false`) or be re-shot by the owner.

## 2026-08-24 — Responsive audit across 18 viewports, 4 pages

**Method.** Real device emulation over the Chrome DevTools Protocol
(`Emulation.setDeviceMetricsOverride`), not window resizing — window sizing
ignores the viewport meta tag and headless Chrome clamps width to 500px, which
had produced a false "overflow" reading in an earlier check. Script:
`scratchpad/resp.mjs`. 280px (Galaxy Fold folded) through 2560px, plus phone
landscape and both iPad orientations.

**Real bugs found and fixed:**
1. **Horizontal scroll at 280px** — `minmax(270px, 1fr)` plus 40px page padding
   needs 310px. Fixed with `minmax(min(270px, 100%), 1fr)` on all three grids.
2. **Tap targets below 44pt** — filter chips (41px), logo (28px), nav links
   (25px), footer links (16px), FAB (43px). All raised to 44px+.
3. **Text below 12px** — `.eyebrow` 11.8px, `.card__tag` and `.place__dist`
   11.2px. Raised to 12–12.5px.

**Result: 0 hard failures across all 72 page/viewport combinations.** One
advisory remains: the "Photo on request" badge is 40px tall, under Apple's 44pt
guidance but well clear of WCAG 2.5.8 AA (24px). Kept at 40px so it does not
dominate the card image.

**Caching gotcha:** the CDP harness must set `Network.setCacheDisabled` — a first
re-run reported identical results because Chrome served the old stylesheet.

## 2026-08-24 — Attribution-required photos removed; site is now credit-free

**Supersedes** the earlier decision to keep the three CC BY / CC BY-SA vehicle
photos behind a credits page.

**Context.** Owner's instruction: if a photo needs credit, drop the photo. Keep
only vehicles whose photography needs no attribution, and remove the credits.

**Decision.** Deleted the Classic 350, NTorq 125 and Xpulse 200 photographs and
set `photo: false` on all three. Deleted `credits.html`, the footer credits
paragraph, the footer Credits link, the sitemap entry, and the `.credits` CSS.

**Result.** Every image on the site is now CC0 or public domain. There is no
attribution anywhere and none is required.

- Photographs: Royal Enfield Meteor 350 (CC0), Royal Enfield Himalayan (CC0)
- Illustrations: the other six, each with a "Photo on request" WhatsApp badge
- Landscapes: all CC0 / public domain

**Consequences.** The fleet grid is now mostly illustrations, which is visually
weaker than photographs and is the accepted cost of owning no attribution debt.
Owner photography of the six remaining vehicles is now the single highest-impact
improvement available — drop a `.jpg` into `assets/images/bikes/` matching the
`image` field and flip `photo: true`.

**New rule recorded in CLAUDE.md:** an image that would require attribution does
not go on this site.

**Mistake worth recording:** removing the `.credits` CSS block by cutting from a
comment to the next section header also deleted the adjacent `.card__illus`,
`.card__note` and card-alignment rules, which silently dropped the badge to 20px
(a WCAG 2.5.8 failure) and unstyled the placeholder art. The responsive audit
caught it. Delete CSS by matching the exact rules, not by cutting a range.

## 2026-08-25 — WhatsApp enquiry form, still fully static

**Context.** Enquiries arrived as "I want the Classic 350" with no dates, so every
one needed a round trip before availability could even be checked.

**Decision.** Added a **Book** section that collects name, vehicle, pickup and
return dates, time, rider count, hotel address and notes, then composes a `wa.me`
link and opens WhatsApp with the message pre-written.

**This adds no backend.** Nothing is transmitted from the page — no form action,
no fetch, no third-party form service. The visitor presses send in WhatsApp
themselves. The site remains a folder of static files.

**Details.**
- Vehicle options are generated from `BIKES`, so the form cannot drift from the
  fleet; `available: false` renders as "(on rent)" and is disabled.
- Pickup `min` is today; return `min` follows the chosen pickup date; a return
  before pickup is rejected in JS as well, since `min` alone is bypassable.
- A live estimate (`price × days`) appears once both dates are set. It is labelled
  "estimated" because it excludes the deposit and the hotel-delivery charge —
  both still TBD.
- Card CTAs now route to the form with the vehicle preselected instead of opening
  WhatsApp directly. The floating button remains a direct chat.
- The bottom "Ready to ride?" CTA band was replaced by the form. Its CSS is now
  unused but was deliberately left in place rather than risk another over-broad
  deletion.

**Accessibility / mobile.** Inputs are `font-size: 1rem` so iOS Safari does not
zoom on focus; errors use `aria-invalid` plus a visible message; the estimate is
`role="status"` `aria-live="polite"`. Invalid fields get a tinted fill as well as
a red border, because on the warm palettes the accent focus ring is also reddish
and border colour alone was ambiguous.

**Verified** in Chromium and WebKit at 412px: preselection, empty-name rejection,
reversed-date rejection, live estimate, and the composed message hitting
`https://wa.me/918855853857?text=...` with all fields present. Full suites still
pass: 72 cross-engine runs, 54 viewport combinations, 0 failures.

**No-JS:** the form cannot work without JavaScript, so a `<noscript>` block gives
the WhatsApp link and phone number directly.

## 2026-09-05 — Theme locked to Carbon & Racing Red + Water; picker removed

**Decision.** The final look is `data-palette="carbon" data-finish="water"`, set
on the `<html>` tag of all three pages. Near-black surfaces, racing-red accent,
frosted cards over a soft red page glow.

The owner's instruction named "carbon and racing and water crystal". The palette
was unambiguous, but Water and Crystal are two separate finishes; both were
rendered on carbon and the owner chose Water.

**Removed:** `assets/js/theme.js`, its `<script>` tags, the no-flash localStorage
snippet, and section 4 of themes.css (78 lines of picker styling). Visitors can
no longer recolour the site.

**Kept:** all 12 palettes and 5 finishes. They cost nothing at runtime — only the
matching `[data-palette]` / `[data-finish]` block applies — and they make a future
restyle a two-attribute edit rather than a rewrite.

**Consequence.** The theme no longer depends on JavaScript or localStorage at all,
so it is correct on first paint with no flash, and correct with JS disabled.

**Verified** headlessly: `data-palette=carbon`, `data-finish=water`, body
`rgb(13,15,17)`, card `rgba(...,0.72)` with `blur(14px) saturate(1.5)`, accent
button `rgb(216,31,42)`, no `.tp` element in the DOM, 8 cards, 4 destinations,
form present.

## 2026-11-04 — Attribution allowed again; four vehicles get licensed photos

**Supersedes** "Attribution-required photos removed; site is now credit-free"
(2026-08-24).

**Context.** The owner asked for photographs of all six illustrated vehicles,
said credits are acceptable, and asked for number plates to be hidden. They had
first dropped seven images into `assets/images/bikes/` taken from Amazon,
Flipkart, bike-listing sites and manufacturer renders. Those were **not used**:
no licence, and crediting the owner of a copyrighted photo does not grant one.
They were moved out of the repo to
`~/Downloads/megha-unlicensed-bike-images/` so they can never be published.

**What was searched.** Wikimedia Commons and Openverse, filtered to licences
that allow commercial use and modification.

| Vehicle | Source | Licence | Edits |
|---|---|---|---|
| Classic 350 | Samihasib, Commons | CC BY-SA 4.0 | crop, resize, light smoothing for size |
| FZ-S 155 | Ganesh Mohan T, Commons | CC BY-SA 4.0 | crop, resize, two showroom staff blurred |
| NTorq 125 | M.parvage, Commons | CC BY 4.0 | resize, a neighbouring bike's plate and two visitors blurred |
| Xpulse 200 | Crazyranga, Commons | CC BY-SA 4.0 | crop, resize, front number plate pixelated and blurred |

All are 1200x900 JPEG under 200 KB. The Classic, NTorq and Xpulse are the same
source photos the site used before 2026-08-24.

**No usable photo exists** of the Yamaha Ray ZR 125 or Hero Xtreme 125R on either
source. Those two keep `photo: false` (illustration plus "Photo on request").

**Credits.** `credits.html` is restored, linked from every footer and listed in
the sitemap. It names author, source link and licence for each photo, says the
images were modified, and states that adaptations of CC BY-SA photos are shared
under CC BY-SA 4.0. CC BY-SA 4.0 §3(a)(2) allows attribution via a linked page.

**Caveat.** The FZ-S photo is the current-generation FZ-S; the PRD still flags
the owner's "Yamaha HSR 155" as an unconfirmed reading. If the fleet bike is a
different model, swap the photo back to the illustration.

## 2026-11-04 — Phone number changed; form enquiries registered in MyTourOS

**Phone.** WhatsApp and phone changed to **+91 87982 36565** on the owner's
instruction (was +91 88558 53857). Changed in `BUSINESS` in data.js, the no-JS
fallback text in index/terms/privacy, and the JSON-LD `telephone`.

**MyTourOS.** Owner asked that every enquiry be registered in MyTourOS, their
travel CRM. **Supersedes** the 2026-08-25 "fully static" form decision and the
old rule 8.

Options considered:
1. WhatsApp Cloud API webhook into MyTourOS: no site change and catches every
   chat, but needs Meta Business verification and moving the number to the
   Cloud API. Not done now; still worth doing later for chats that skip the form.
2. **Chosen:** a Netlify function. The form posts to `/api/enquiry`; the
   function holds the per-agency key (`CRM_INGEST_KEY`, a Netlify env var) and
   forwards to `https://www.mytouros.com/api/crm/enquiries`.
3. Browser posting straight to MyTourOS: rejected, the key would be public.

**Design.**
- The post is fire-and-forget with `keepalive`. WhatsApp opens immediately,
  whatever happens to the post.
- A required **phone field** was added: MyTourOS refuses an enquiry without a
  valid phone, and the form had none. Indian mobiles (with or without +91 / 0)
  or any international number with + / 00.
- Abuse controls: Origin allow-list (live domain, the netlify.app domain and
  its deploy previews), a hidden honeypot field, 4 KB body limit, field
  validation and length caps. The key never reaches the browser.
- `utm_campaign`, `utm_medium` and `gclid` from the landing URL are kept in
  sessionStorage for the visit and sent with the enquiry, for ad attribution.
- Page copy, the button label and privacy.html (new section 1b, section 5)
  now say what is sent and where.

**Verified locally** against a mock CRM: 16/16 cases (forwarding, key missing,
foreign origin, honeypot, bad input, CRM refusing or down).

**Not covered:** the floating WhatsApp button and direct chats bypass the form,
so they are not registered. Only option 1 catches those. The function runs only
on Netlify; on GitHub Pages or Cloudflare the post 404s and only WhatsApp works.

## 2026-11-04 — Visible TBDs removed; four policies decided

The owner gave four answers (full damage repair cost paid by the rider; Indian
government photo ID only, required to book; Meghalaya only; minimum age is
whatever a valid licence requires) and asked for the rest of the `TBD`s to be
taken off the live site. Undecided figures (deposit, pickup charge, late fee,
cancellation, payment) now read "confirmed when you book" rather than a guessed
number, and the Draft notices on terms.html and privacy.html were removed. The
list of still-unknown facts is in PRD.md. terms.html has not been checked by a
lawyer.


## 2026-12-19 — FZ-S 155 and NTorq 125 showroom photos removed

**Context.** A copyright review found every image licensed and correctly
credited, but the FZ-S 155 and NTorq 125 photos were taken in dealer
showrooms and carry third-party advertising posters (a TVS Raider ad with a
rider, an MT-15 banner) in the background. Incidental inclusion is normally
accepted, but the owner chose to remove them rather than carry the question.

**Decision.** Deleted both files and set `photo: false`; the two cards show the
illustration and "Photo on request" badge. The `image` fields keep their `.jpg`
names so an owner photo can be dropped in. Their entries were removed from
credits.html. This also fixed a credits inaccuracy: the page said every
credited photo was cropped, but the NTorq was only resized. Both remaining
credited photos (Classic 350, Xpulse 200) were cropped.

**Still open.** The seven CC0 / public-domain images (Meteor, Himalayan and the
five landscapes) have no recorded Commons source URL, so their licence cannot
be re-verified from the repo. Record the source file for each.
