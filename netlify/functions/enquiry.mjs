/* ==========================================================================
   POST /api/enquiry — register a website enquiry in MyTourOS
   --------------------------------------------------------------------------
   The enquiry form calls this, then opens WhatsApp exactly as before. This
   function only forwards the enquiry to the MyTourOS CRM, so it shows up there
   without anyone re-typing it.

   It exists because the CRM key must stay secret. A key in the page would let
   anyone post into the CRM, so the page calls this function and only the
   function holds the key.

   Env (Netlify → Site configuration → Environment variables):
     CRM_INGEST_KEY  this agency's key from MyTourOS → CRM Settings →
                     Website enquiries (starts tos_live_). Required.
     CRM_INGEST_URL  optional; defaults to the production CRM endpoint.

   With the key missing the function answers 503 and does nothing else. The
   visitor never notices: WhatsApp still opens.

   Plain JavaScript, no npm dependencies. Netlify runs it; it is not part of
   dist/ and is never served as a file.
   ========================================================================== */

const DEFAULT_CRM_URL = 'https://www.mytouros.com/api/crm/enquiries';

/* Pages allowed to call this. Anything else is refused, so the endpoint
   cannot be scripted from another site. */
const ALLOWED_ORIGINS = [
  'https://www.meghabikerental.com',
  'https://meghabikerental.com',
  'https://elegant-daifuku-14ed44.netlify.app',
];
const PREVIEW_ORIGIN = /^https:\/\/[a-z0-9-]+--elegant-daifuku-14ed44\.netlify\.app$/;

const MAX_BODY = 4000; // bytes; a real enquiry is well under 1 KB

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

function text(value, max) {
  return String(value == null ? '' : value).replace(/\s+/g, ' ').trim().slice(0, max);
}

function isoDate(value) {
  const s = text(value, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : null;
}

/* Indian mobiles with or without +91 / 0, or any international number written
   with + or 00. Returns E.164 (+919876543210) or null. Same rule as the form. */
function phone(value) {
  const raw = String(value == null ? '' : value).trim();
  let d = raw.replace(/\D/g, '');
  const intl = raw.startsWith('+') || d.startsWith('00');
  if (d.startsWith('00')) d = d.slice(2);
  if (intl && !d.startsWith('91')) return /^\d{8,15}$/.test(d) ? '+' + d : null;
  if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
  return /^[6-9]\d{9}$/.test(d) ? '+91' + d : null;
}

function originAllowed(origin) {
  if (!origin) return false;
  return ALLOWED_ORIGINS.includes(origin) || PREVIEW_ORIGIN.test(origin);
}

export default async function handler(req) {
  if (req.method !== 'POST') return json(405, { error: 'Method not allowed' });
  if (!originAllowed(req.headers.get('origin'))) return json(403, { error: 'Forbidden' });

  const raw = await req.text();
  if (raw.length > MAX_BODY) return json(413, { error: 'Too large' });

  let b;
  try { b = JSON.parse(raw); } catch { return json(400, { error: 'Bad JSON' }); }
  if (!b || typeof b !== 'object') return json(400, { error: 'Bad JSON' });

  /* Honeypot: a hidden field people never see. Bots fill it. Pretend success. */
  if (text(b.website, 100)) return json(200, { ok: true });

  const name = text(b.name, 60);
  const tel = phone(b.phone);
  const pickup = isoDate(b.pickup);
  const ret = isoDate(b.return);
  if (!name || !tel || !pickup || !ret || ret <= pickup) {
    return json(400, { error: 'Missing or invalid fields' });
  }

  const key = process.env.CRM_INGEST_KEY;
  if (!key) {
    console.error('[enquiry] CRM_INGEST_KEY is not set; enquiry not registered');
    return json(503, { error: 'Not configured' });
  }

  const days = Math.round((Date.parse(ret) - Date.parse(pickup)) / 86400000);
  const vehicle = text(b.vehicle, 60);
  const hotel = text(b.hotel, 90);
  const time = /^\d{2}:\d{2}$/.test(text(b.time, 5)) ? text(b.time, 5) : '';
  const riders = Number(b.riders) === 1 ? 1 : 2;
  const estimate = Number.isFinite(Number(b.estimate)) && Number(b.estimate) > 0
    ? Math.round(Number(b.estimate)) : undefined;

  const message = [
    'Bike rental enquiry from meghabikerental.com',
    'Vehicle: ' + (vehicle || 'Not decided, please suggest'),
    'Pickup: ' + pickup + (time ? ' at ' + time : ''),
    'Return: ' + ret + ' (' + days + (days === 1 ? ' day' : ' days') + ')',
    'Riders: ' + riders,
    'Hotel pickup: ' + (hotel || 'Not needed'),
    text(b.notes, 300) ? 'Notes: ' + text(b.notes, 300) : null,
  ].filter(Boolean).join('\n');

  const payload = {
    source: 'website',
    channel: 'website',
    name,
    phone: tel,
    vehicleType: vehicle || undefined,
    travelStartDate: pickup,
    travelEndDate: ret,
    numberOfDays: days,
    adults: riders,
    pickupLocation: hotel || undefined,
    budget: estimate,
    message,
    utmCampaign: text(b.utmCampaign, 100) || undefined,
    utmMedium: text(b.utmMedium, 100) || undefined,
    gclid: text(b.gclid, 200) || undefined,
  };

  try {
    const res = await fetch(process.env.CRM_INGEST_URL || DEFAULT_CRM_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-crm-api-key': key },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error('[enquiry] CRM refused:', res.status, (await res.text().catch(() => '')).slice(0, 300));
      return json(502, { error: 'CRM refused the enquiry' });
    }
    return json(201, { ok: true });
  } catch (e) {
    console.error('[enquiry] could not reach the CRM:', e && e.message);
    return json(502, { error: 'CRM unreachable' });
  }
}

export const config = { path: '/api/enquiry' };
