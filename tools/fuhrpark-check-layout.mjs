// The approved original's copy stays unchanged; reuse the homepage hero image.
export function sharedHero(main){
 const card=main.match(/    <aside class="example"[\s\S]*?<\/aside>/)?.[0];if(!card)throw Error('ORIGINAL_EXAMPLE_MISSING');
 main=main.replace(card,'').replace('<section class="hero">\n  <div class="wrap">','<section class="hero">\n  <div class="hero-media"><img src="/assets/fleetswiss-fahrzeuge-alpen.jpg" alt="Weisse FleetSwiss-Firmenfahrzeuge vor Alpenpanorama und FleetSwiss-Gebäude" width="1920" height="800" fetchpriority="high" decoding="async"></div>\n  <div class="wrap hero-inner">');
 main=main.replace(/(<h1>[^<]+<\/h1>)/,'$1\n      <p class="independence"><span aria-hidden="true">✓</span><span>Unabhängiger Fuhrpark-Check: Wir verkaufen kein Leasing, keine Versicherungen und keine Fahrzeuge.</span></p>');
 return main.replace('</section>','</section>\n<section class="example-section" aria-label="Beispiel aus dem Musterbericht"><div class="wrap">\n'+card.replace('style="color:#CBD5E1"','style="color:var(--slate)"')+'\n</div></section>\n');
}
