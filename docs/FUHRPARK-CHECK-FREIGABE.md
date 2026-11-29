# Freigabestand – Fuhrpark-Check und Website-Trennung

30.11.2026, Branch feat/fuhrpark-check. Die neuesten Änderungen sind lokal vorbereitet und nicht gepusht. Kein Deployment und keine produktiven Zugriffe. Veröffentlichung erst nach bestätigter Abschaltung der App bei Hetzner und Supabase sowie ausdrücklicher Website-Freigabe.

## Änderungen

- Bestehende blau-weisse FleetSwiss-Logos unverändert; Navy-Hero, blaue Buttons und Akzente, kein roter Akzent im Fuhrpark-Check oder Musterbericht. Standard-Preis und Kontakt in der hellen Fassung weiss/eisblau mit blauem Rahmen. Dunkelmodus verwendet passende bestehende Flächen-/Textvariablen.
- Header aller 22 Seiten: Fuhrpark-Check, Über uns, Kontakt, zusätzlich Sprachwahl/Anfrageaktion. Softwareseiten bleiben im Footer erreichbar.
- Identische JPEG-Bytes der bisherigen Startseite, nun /assets/fleetswiss-fahrzeuge-alpen.jpg: 265542 Bytes, SHA256 80869eb9a4fba6a7107bbaaf823ecbf78feeb0676da022634533b1b1a01a4e28. Alle drei Startseiten und Fuhrpark-Check nutzen dieselbe Datei. Die deutsche HTML-Datei sank vor Header-Kürzung von 774149 auf 66067 Bytes; Bild wird separat und wiederverwendbar geladen, nicht lazy. Keine tatsächliche WAN-/Produktions-Ladezeitmessung.
- Desktop: Text links auf Navy, Fahrzeug-/Alpenbild rechts. Mobil: Text oben, Bild darunter, 44/28 px Hero-Innenabstand bei 390 px wie Startseite. Helle Beispielkarte direkt nach dem Hero.
- Texte, Preise und Kontaktziele des Fuhrpark-Checks unverändert. Kein Formular/Supabase/Edge Function.
- Datenschutz nach genauem Inhaberwortlaut vorbereitet (Hinweis nach Ziff. 2, Ersatz Ziff. 27/28, App-Mailtypen aus 39 entfernt, Stand 30.11.2026). Sonstiger Hauptinhalt und alle nummerierten Verweise unverändert; AGB unverändert. Diff: DATENSCHUTZ-DIFF-2026-11-30.md.
- Kein aktiver App-/Checkout-Link. Einziger App-Domain-Text ist der ausdrücklich gewünschte, nicht verlinkte Plattformhinweis in der Datenschutzerklärung. CHECKOUT_URL weiterhin entfernt.

## Nachweise

- 15 Inhalts-/Syntax-/Marken-/Datenschutzprüfungen (abschliessendes Ergebnis per npm run check).
- 132/132 lokale Browserfälle: Chromium/WebKit, 390/412/1440 px, 22 Seiten DE/FR/EN. Keine internen 404/fehlenden Sprungmarken, keine externen Anfragen, keine Browserfehler/-warnungen.
- 8/8 zusätzliche Fälle: Chromium/WebKit, 390/1440 px, hell/dunkel. Jeweils 128 Textstellen der neuen Hauptinhalte gemessen; Minimum hell 5.665:1, dunkel 4.545:1. Bilddarstellung und Hero-Reihenfolge ebenfalls geprüft.
- Screenshots unter test-results/theme/, einschliesslich contrast.json. Visuelle Prüfung der mobilen und Desktop-Darstellung. Physisches iPhone/Samsung und produktives Hosting nicht geprüft.

Keine Veröffentlichung erfolgt.

## Freigegebener Unabhängigkeitshinweis

Direkt unter dem Titel mit Häkchen: „Unabhängiger Fuhrpark-Check: Wir verkaufen kein Leasing, keine Versicherungen und keine Fahrzeuge.“ Die vorhandene FAQ-Antwort zu Leasing/Fahrzeugverkauf bleibt unverändert. Nach dieser reinen Textergänzung wurden alle 15 Inhaltsprüfungen und die 8 Hell-/Dunkel-/Kontrastfälle erneut bestanden und Screenshots aktualisiert. Die 132-Seitenmatrix wurde unmittelbar davor auf dem sonst gleichen Stand bestanden.
