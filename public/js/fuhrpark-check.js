(() => {
  'use strict';
  const form = document.getElementById('anfrage');
  const meldung = document.getElementById('meldung');
  const knopf = document.getElementById('senden');
  let busy = false;
  function zeige(text, ok) {
    meldung.textContent = text;
    meldung.className = 'msg ' + (ok ? 'ok' : 'err');
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy) return;
    const d = Object.fromEntries(new FormData(form));
    if (d.website) { zeige('Vielen Dank! Wir melden uns innert 24 Stunden.', true); form.reset(); return; }
    if (!d.firma.trim() || !d.name.trim() || !form.elements.email.checkValidity() || !d.email.trim() ||
        !form.elements.anzahl.checkValidity() || (d.anzahl && !Number.isInteger(Number(d.anzahl)))) {
      zeige('Bitte Firma, Name und eine gültige E-Mail-Adresse angeben.', false);
      return;
    }
    busy = true;
    knopf.disabled = true;
    knopf.textContent = 'Wird gesendet …';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const { SUPABASE_URL: url, SUPABASE_ANON_KEY: key } = window.FLEETSWISS_CONFIG || {};
      const parsed = new URL(url);
      if (parsed.protocol !== 'https:' || !/^[a-z0-9-]+\.supabase\.co$/.test(parsed.hostname) ||
          parsed.pathname !== '/' || parsed.search || parsed.hash || parsed.username || parsed.password || parsed.port) throw new Error('Configuration');
      if (typeof key !== 'string' || !key) throw new Error('Configuration');
      if (!key.startsWith('sb_publishable_')) {
        const claims = JSON.parse(atob(key.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
        if (claims.role !== 'anon' || claims.ref !== parsed.hostname.split('.')[0]) throw new Error('Configuration');
      }
      const res = await fetch(parsed.origin + '/rest/v1/anfragen', {
        method: 'POST', signal: controller.signal,
        headers: { apikey: key, ...(key.startsWith('sb_publishable_') ? {} : { Authorization: 'Bearer ' + key }),
          'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ firma: d.firma.trim(), name: d.name.trim(), email: d.email.trim(),
          anzahl: d.anzahl ? Number(d.anzahl) : null, nachricht: d.nachricht.trim() || null, quelle: 'fuhrpark-check' })
      });
      if (!res.ok) throw new Error('Request');
      zeige('Vielen Dank! Wir melden uns innert 24 Stunden.', true);
      form.reset();
    } catch {
      zeige('Das hat leider nicht geklappt. Bitte schreiben Sie uns direkt an info@fleetswiss.ch.', false);
    } finally {
      clearTimeout(timeout); busy = false; knopf.disabled = false; knopf.textContent = 'Fuhrpark-Check anfragen';
    }
  });
})();
