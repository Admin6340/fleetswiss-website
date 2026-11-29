# Fuhrpark-Check: Einrichtung und Abnahme

Nur Repository `Admin6340/fleetswiss-website`. Keine Datei der FleetSwiss-App
geändert. Eigener Worktree/Branch; lokale Änderungen im ursprünglichen
Website-Checkout bleiben erhalten. Basis: `3361db5` (origin/main am 29.11.2026).

## Seite und Routing

`public/fuhrpark-check/index.html` ist die freigegebene Vorlage. Texte, Preise,
Abschnitte, CSS, Metadaten und JSON-LD unverändert. Nur das Formular-JavaScript
ausgelagert und die beiden Rechtsseitenlinks an die vorhandenen `.html`-URLs
angepasst. Startseite: ausschliesslich je ein Link in Desktop- und Mobilnavigation;
Titelbild und übriger Inhalt unverändert. Sitemap ergänzt.

URL: `https://fleetswiss.ch/fuhrpark-check`. Das bestehende statische Hosting
kann zur Verzeichnis-URL `/fuhrpark-check/` weiterleiten; beide liefern dieselbe
index.html, Canonical/OG bleiben exakt wie freigegeben ohne Schluss-Slash.
Im optionalen, bisher nicht produktiv verwendeten nginx-Container ist die Route
explizit ergänzt, damit keine Verzeichnis-Redirect-Schleife entsteht.
Kein Wechsel des Hostingmodus, kein Deployment durchgeführt.

Keine Google Fonts, externen Fonts, SDK-CDNs oder sonstige Fremdabrufe beim
normalen Aufruf der neuen Seite. Konfiguration ist eine lokale statische Datei.

## Vor Veröffentlichung setzen

In `public/js/config.js` ausschliesslich:

- `SUPABASE_URL`: HTTPS-Projekt-URL des ausdrücklich freigegebenen Website-Projekts.
- `SUPABASE_ANON_KEY`: dessen anon JWT oder Publishable Key (`sb_publishable_…`).

Beide Werte sind öffentlich, keine Secrets. Browsercode weist service_role-JWTs
und Secret Keys ab. Niemals SMTP-/Webhook-/Service-Schlüssel nach public kopieren.
Aktuell sind die beiden Werte bewusst leer. Ohne Konfiguration wird keine Anfrage
gesendet und die bestehende verständliche Fehlermeldung angezeigt; kein Scheinerfolg.

## Datenbank

Migration `supabase/migrations/20261129000100_anfragen.sql` erst im bestätigten
Zielprojekt anwenden. Originaltabellendefinition und INSERT-Policy übernommen.
Zusätzlich explizite minimale Grants: anon darf nur die sechs Formularspalten
einfügen, Identitätssequenz verwenden; kein Lesen/Ändern/Löschen und keine
Vorgabe von id, created_at oder erledigt. RLS aktiv, keine authenticated-Policy.

Keine App-Migrationen oder App-Tabellen verwenden. Das Projekt `fleetswiss-dev`
ist nach bisherigem Stand App-Produktion. Ein Screenshot davon ist keine Freigabe,
dort diese Migration anzuwenden. Zielprojekt vor Hosted-Write eindeutig klären.

## Hostpoint-Mail und Database Webhook

Supabase → Edge Functions → Secrets, ausschliesslich dort setzen:

- `SMTP_USER`: vollständige Hostpoint-Mailadresse, berechtigt als Absender.
- `SMTP_PASS`: zugehöriges SMTP-Passwort.
- `ANFRAGEN_WEBHOOK_SECRET`: zufälliges eigenes Secret mit mindestens 32 Zeichen.

Kein Secret im Repository, kein SQL mit echtem Secret committen. Die Datei
`supabase/functions/.env.example` enthält ausschliesslich leere Namen.

Function deployen: `supabase functions deploy neue-anfrage --project-ref <BESTAETIGTE_REF>`.
`verify_jwt=false` gilt ausschliesslich für diese Function. Sie prüft zwingend
`X-Webhook-Secret`, lehnt fehlende/falsche Secrets ab und akzeptiert nur das
INSERT-Ereignis für genau public.anfragen. Keine freigegebene Browser-Mail-API.

Supabase Dashboard → Database / Integrations → Database Webhooks → Create:

1. Name `anfragen-insert`, Tabelle `public.anfragen`, Ereignis ausschliesslich INSERT.
2. HTTPS POST an `https://<BESTAETIGTE_REF>.supabase.co/functions/v1/neue-anfrage`.
3. Header `Content-Type: application/json` und `X-Webhook-Secret`: exakt das
   eigene Secret aus Edge Function Secrets. Nicht den öffentlichen anon Key nehmen.
4. Zeitlimit 5000 ms für den asynchronen Webhook-Aufruf; nach Test pg_net-/Webhook-
   Ergebnis prüfen. Bei SMTP-Latenz über 5 s Limit im Dashboard passend erhöhen,
   ohne das Formular auf SMTP warten zu lassen.

SMTP: `asmtp.mail.hostpoint.ch`, 465, sofortiges TLS, Zertifikatsprüfung an,
TLS mindestens 1.2. Fester Empfänger info@fleetswiss.ch, Reply-To Anfragender;
Firma/Name/E-Mail/Fahrzeugzahl/Nachricht/Zeitpunkt als Plain Text. Keine Nutzdaten,
SMTP-Fehler oder Secrets im Function-Log. Sicheres generisches Fehler-JSON.
Feste Message-ID je Anfrage; SMTP garantiert keine exakt-einmalige Zustellung.
Fehlerhafte Webhook-Auslieferung muss kontrolliert erneut ausgelöst werden;
der angenommene Formulareintrag bleibt unabhängig vom Mailversand erhalten.

Offizielle Referenzen:
- https://supabase.com/docs/guides/database/webhooks
- https://supabase.com/docs/guides/functions/function-configuration
- https://supabase.com/docs/guides/functions/secrets
- https://nodemailer.com/smtp

## Lokale Prüfungen

Kein Framework oder Web-Build nötig; `public/` sind bereits die fertigen Dateien.
package.json betrifft ausschliesslich lokale Tests, kein Frontend-Bundle.

```text
npm ci
npm run check
npm test
npx playwright install chromium webkit
npm run test:browser
npx deno check --config supabase/functions/neue-anfrage/deno.json supabase/functions/neue-anfrage/index.ts
```

Tests prüfen Originaltreue, nur Navigationsänderung auf der Homepage, RLS und
minimalen INSERT-Zugriff, Webhook-Auth/Payload/Reply-To/SMTP-Ausfall sowie Chromium
und WebKit mit 390/412/1440 px. Formular: Pflichtfelder, Fahrzeugzahl, Honeypot,
Doppelclick, simuliertes Speichern und Netzwerkfehler. Screenshots unter
`test-results/` (ignoriert). Keine Datenbankverbindung, kein Mailversand bei Tests.

## Echte Abnahme – erst nach Zielprojekt und Secrets

1. Migration und Function im bestätigten Projekt einrichten, Webhook anlegen,
   öffentliche Konfiguration setzen. Seite nicht ohne diese Konfiguration freigeben.
2. Synthetische Anfrage über das echte Formular, eindeutig benannt z. B.
   `FleetSwiss Formular-Abnahme <Zeitpunkt>`, keine Kundendaten.
3. In public.anfragen passenden einzelnen Datensatz mit allen Feldern prüfen.
4. info@fleetswiss.ch: Eingang und Reply-To tatsächlich bestätigen. SMTP-Erfolg
   allein ist kein Beweis für Postfacheingang.
5. Nur den eindeutig identifizierten Testdatensatz danach löschen; keine anderen
   Anfragen ändern. Nachweis: genau diese Test-ID nicht mehr vorhanden.

Noch nicht erfolgt: Hosted-Migration, Function-Deployment, echter Eintrag,
Hostpoint-TLS/SMTP-Integration, Postfacheingang und Testdatensatz-Löschung.
Diese Punkte werden ohne Projektfreigabe/Secrets nicht als bestanden gemeldet.
