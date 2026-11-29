# Fuhrpark-Check und Trennung der Website von der App

Stand 30.11.2026. Branch feat/fuhrpark-check, bestehender PR #1. Lokal vorbereitet; kein Push, Merge oder Deployment dieser Überarbeitung ohne Freigabe.

## Ergebnis

- Neue deutsche Seite /fuhrpark-check.html nach freigegebenem E-Mail-/WhatsApp-Original. Texte und Preise unverändert.
- Header, Footer und lokale Inter-Schrift aus der Website. Bestehende blau-weisse Logo-Dateien unverändert, auch im Beispielbericht verwendet.
- Fuhrpark-Check prominent auf allen drei Startseiten, FR/EN kennzeichnen die deutsche Zielseite. Titelbild unverändert.
- Softwareseiten in DE/FR/EN bleiben erreichbar, ohne Softwarepreise/Pakete/Onlineabschluss; Angebote per E-Mail, lokalisierter Hinweis auf Verfügbarkeit auf Anfrage.
- Kein Kontaktformular, keine Supabase-Anbindung, keine Migration, keine Edge Function, keine Secrets erforderlich.
- app.fleetswiss.ch: 0 Treffer in public/. CHECKOUT_URL: 0 Treffer in public/.
- AGB und Datenschutzerklärung im Hauptinhalt gegenüber main unverändert. Betroffene Stellen und nicht umgesetzte Vorschläge: APP-TRENNUNG-RECHTSTEXT-PRUEFUNG.md.
- DEPLOYMENT.md auf unabhängige Website und .html-Route angepasst.

## Prüfungen

9 Inhalts-/Syntax-/Markenprüfungen bestanden. Erste vollständige Browsermatrix: 132/132 Fälle in Chromium/WebKit bei 390/412/1440 px (22 Seiten, DE/FR/EN), 0 interne 404/fehlende Sprungmarken, 0 externe Anfragen, 0 Browserfehler/-warnungen. Abschliessende Wiederholung nach Austausch des Schriftzugs im Musterbericht: ebenfalls 132/132 bestanden, einschliesslich expliziter Ladeprüfung des Footer-Logos. Mobile und Desktop des Fuhrpark-Checks wurden zusätzlich visuell geprüft.

Kein Framework-/Produktionsbuild vorhanden: statische HTML-Dateien. Physisches iPhone/Samsung, tatsächlicher E-Mail-Empfang und Live-Hosting nicht getestet; Mailto/WhatsApp öffnen erst nach bewusstem Klick eine externe Anwendung. Originale unter _import-claude bleiben unversioniert. Lokale Änderungen im ursprünglichen Website-Checkout wurden nicht angefasst.
