// Paste your Supabase project URL and publishable key here. Both are safe to be public.
// Never put the secret key or the admin password in this repository.
const LB_URL = 'https://kcbtictqwoidhrhqnaie.supabase.co';
const LB_KEY = 'sb_publishable_Y-ukQzA6VN-IKf1AY1TqFQ__-7p8N10';

const lbReady = () => Boolean(LB_URL && LB_KEY);

async function lbCall(fn, body = {}) {
  const res = await fetch(`${LB_URL}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    headers: { apikey: LB_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Scoreboard error ${res.status}`);
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}
