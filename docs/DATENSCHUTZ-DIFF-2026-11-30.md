# Datenschutz – vorbereiteter Diff

Nicht veröffentlicht. Veröffentlichung erst nach bestätigter Abschaltung der App bei Hetzner und Supabase. Ausschliesslich die vom Inhaber gelieferten Texte, die App-Mailpassagen und das Stand-Datum wurden im Rechtstext angepasst. Die Header-Vereinfachung ist eine getrennte, ebenfalls beauftragte Änderung.

```diff
diff --git a/test-results/datenschutz-before.html b/public/datenschutz.html
index 398ae04..2c7216d 100644
--- a/test-results/datenschutz-before.html
+++ b/public/datenschutz.html
@@ -851,7 +851,7 @@
     <div class="wrap">
       <h1>Datenschutzerklärung</h1>
       <p class="agb-subtitle">FleetSwiss – Fleet Management Platform</p>
-      <p class="agb-stand">Stand: September 2026</p>
+      <p class="agb-stand">Stand: 30. November 2026</p>
     </div>
   </section>
 
@@ -890,6 +890,10 @@
         <p>Die öffentliche FleetSwiss-Website und die geschützte FleetSwiss-Plattform sind dabei technisch und funktional zu unterscheiden. Nicht jede in dieser Datenschutzerklärung beschriebene Bearbeitung findet bereits beim Besuch der öffentlichen Website statt.</p>
         <p>Je nach eingesetzten FleetSwiss-Modulen und dem mit dem jeweiligen Kunden vereinbarten Leistungsumfang können unterschiedliche Kategorien von Personendaten bearbeitet werden.</p>
       </section>
+      <aside class="note-box" role="note" aria-labelledby="plattform-stand-titel">
+        <h3 id="plattform-stand-titel">Stand der FleetSwiss-Plattform</h3>
+        <p>Die FleetSwiss-Plattform (app.fleetswiss.ch) wird derzeit nicht betrieben. Es werden keine neuen Konten eröffnet und keine neuen Plattformdaten erfasst. Die Abschnitte dieser Datenschutzerklärung zur Plattform gelten für Daten, die wir aus dem früheren Betrieb noch als Sicherungskopie aufbewahren. Diese Daten werden nicht weiter genutzt und gelöscht, sobald keine vertragliche oder gesetzliche Aufbewahrungspflicht mehr besteht. Die Software bieten wir derzeit nur auf individuelle Anfrage an.</p>
+      </aside>
       <section class="agb-section" id="ziffer-3" aria-labelledby="ziffer-3-titel">
         <h2 id="ziffer-3-titel"><span class="agb-h-no">3.</span> Verantwortliche Stelle</h2>
         <p>Soweit Alpine Service Switzerland GmbH selbst über Zweck und Mittel einer Datenbearbeitung entscheidet, ist sie datenschutzrechtlich verantwortlich.</p>
@@ -1382,21 +1386,12 @@
         <p>Die Einzelheiten zur Einbindung von Unterauftragsbearbeitern können zusätzlich im Auftragsbearbeitungsvertrag (AVV) geregelt werden.</p>
       </section>
       <section class="agb-section" id="ziffer-27" aria-labelledby="ziffer-27-titel">
-        <h2 id="ziffer-27-titel"><span class="agb-h-no">27.</span> Hosting und Datenstandort Schweiz</h2>
-        <p>FleetSwiss verfolgt für die produktive Plattform eine Hosting- und Datenhaltungsstrategie mit Datenstandort Schweiz.</p>
-        <p>Die produktive FleetSwiss-Plattform und ihre zentralen produktiven Datenbestände werden grundsätzlich auf Server- beziehungsweise Cloud-Infrastruktur in der Schweiz betrieben.</p>
-        <p>Dies betrifft insbesondere die zentrale produktive Datenhaltung der FleetSwiss-Plattform.</p>
-        <p>Auch bei einer grundsätzlich schweizerischen Datenhaltung können einzelne unterstützende technische Dienste oder Anbieter einen internationalen Bezug aufweisen.</p>
-        <p>Solche Dienste werden vor ihrem Einsatz unter Berücksichtigung der anwendbaren datenschutzrechtlichen Anforderungen geprüft und, soweit erforderlich, entsprechend vertraglich eingebunden und transparent ausgewiesen.</p>
-        <p>Die öffentliche FleetSwiss-Website und die FleetSwiss SaaS-Plattform können technisch auf unterschiedlicher Infrastruktur betrieben werden. Aussagen zur produktiven Plattforminfrastruktur sind deshalb nicht allein aus dem Quellcode der öffentlichen Website ableitbar.</p>
+        <h2 id="ziffer-27-titel"><span class="agb-h-no">27.</span> Hosting</h2>
+        <p>Die öffentliche Website fleetswiss.ch wird bei der Nine Internet Solutions AG betrieben. E-Mails an info@fleetswiss.ch werden über die Hostpoint AG abgewickelt. Sicherungskopien aus dem früheren Betrieb der Plattform bewahren wir auf Datenträgern unter unserer Kontrolle auf und schützen sie vor unbefugtem Zugriff.</p>
       </section>
       <section class="agb-section" id="ziffer-28" aria-labelledby="ziffer-28-titel">
         <h2 id="ziffer-28-titel"><span class="agb-h-no">28.</span> Bekanntgabe von Daten ins Ausland</h2>
-        <p>FleetSwiss ist bestrebt, produktive Kundendaten der FleetSwiss-Plattform grundsätzlich in der Schweiz zu speichern.</p>
-        <p>Soweit im Rahmen einzelner technischer Dienste dennoch Personendaten in einem anderen Staat bearbeitet werden, dorthin bekanntgegeben werden oder ein technischer Zugriff aus einem anderen Staat möglich ist, werden die Anforderungen des jeweils anwendbaren Datenschutzrechts berücksichtigt.</p>
-        <p>Soweit für einen Empfängerstaat kein angemessenes Datenschutzniveau anerkannt ist und keine gesetzliche Ausnahme greift, werden soweit erforderlich geeignete Schutzmassnahmen eingesetzt.</p>
-        <p>Hierzu können insbesondere anerkannte vertragliche Garantien beziehungsweise Standarddatenschutzklauseln sowie erforderliche ergänzende Schutzmassnahmen gehören.</p>
-        <p>Die tatsächlich eingesetzten Dienstleister, Datenstandorte und technischen Zugriffsmöglichkeiten sind für die konkrete Beurteilung massgebend.</p>
+        <p>Wenn Sie uns über WhatsApp kontaktieren, werden Ihre Angaben über die Dienste der Meta Platforms bearbeitet, auch in den USA. Möchten Sie das vermeiden, schreiben Sie uns an info@fleetswiss.ch. Im Übrigen geben wir Personendaten nur ins Ausland bekannt, wenn dort ein angemessenes Datenschutzniveau besteht oder geeignete Garantien wie Standarddatenschutzklauseln vereinbart sind.</p>
       </section>
       <section class="agb-section" id="ziffer-29" aria-labelledby="ziffer-29-titel">
         <h2 id="ziffer-29-titel"><span class="agb-h-no">29.</span> Datensicherheit</h2>
@@ -1509,13 +1504,6 @@
         <h2 id="ziffer-39-titel"><span class="agb-h-no">39.</span> E-Mail und Benachrichtigungen</h2>
         <p>FleetSwiss kann E-Mails und andere elektronische Benachrichtigungen versenden, beispielsweise für:</p>
         <ul>
-          <li>Benutzerregistrierungen;</li>
-          <li>Passwort- und Sicherheitsvorgänge;</li>
-          <li>Systembenachrichtigungen;</li>
-          <li>Erinnerungen;</li>
-          <li>Buchungsinformationen;</li>
-          <li>Schadenprozesse;</li>
-          <li>Vertrags- oder Fahrzeugereignisse;</li>
           <li>Supportkommunikation;</li>
           <li>betriebliche Informationen.</li>
         </ul>
@@ -1685,7 +1673,7 @@
           <strong>E-Mail Datenschutz:</strong> <a href="mailto:info@fleetswiss.ch">info@fleetswiss.ch</a><br>
           <strong>Website:</strong> <a href="https://fleetswiss.ch">fleetswiss.ch</a></address>
         <p>Bei Anfragen zu Personendaten, die durch einen FleetSwiss-Kunden als Verantwortlicher bearbeitet werden, ist grundsätzlich der jeweilige Kunde erster Ansprechpartner.</p>
-        <p><strong>Stand dieser Datenschutzerklärung: September 2026</strong></p>
+        <p><strong>Stand dieser Datenschutzerklärung: 30. November 2026</strong></p>
       </section>
     </div>
   </section>

```
