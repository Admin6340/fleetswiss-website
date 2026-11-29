// Apply the explicitly requested website-only retirement of app/checkout links.
import fs from'node:fs';import path from'node:path';
export function contactOnly(html,locale='de'){
 const label={de:'Angebot anfordern',fr:'Demander une offre',en:'Request a quote'}[locale];
 html=html.replace(/^[ \t]*<a\b[^>]*class="[^"]*(?:nav-login|mobile-login)[^"]*"[^>]*>[\s\S]*?<\/a>\r?\n/gm,'');
 html=html.replace(/<a\b([^>]*?)href="[^"]*"([^>]*?)>(Jetzt online abschliessen|Souscrire en ligne|Subscribe online now)<\/a>/g,(_,before,after)=>'<a'+before+'href="mailto:info@fleetswiss.ch"'+after+'>'+label+'</a>');
 html=html.replace(/data-checkout-plan=/g,'data-inquiry-plan=');
 html=html.replace(/<script>\s*\/\* Onlineabschluss Digital Logbook:[\s\S]*?<\/script>/g,'');
 html=html.replace(/<p class="lb-checkout-note"[^>]*>[\s\S]*?<\/p>/g,'<p class="lb-checkout-note"><a href="mailto:info@fleetswiss.ch">'+label+'</a></p>');
 html=html.replace(/\/\* Login-Button \(externer Wechsel zu app\.fleetswiss\.ch\) \*\//g,'/* Historische Button-Stile; kein App-Login auf der Website. */');
 if(/app\.fleetswiss\.ch/i.test(html))throw Error('UNCLASSIFIED_APP_REFERENCE');
 return html;
}
if(process.argv[1]?.replaceAll('\\','/').endsWith('/contact-only.mjs')){
 for(const name of fs.readdirSync('public',{recursive:true}).filter(n=>n.endsWith('.html'))){
  const p=path.join('public',name),locale=name.startsWith('fr'+path.sep)||name.startsWith('fr/')?'fr':name.startsWith('en'+path.sep)||name.startsWith('en/')?'en':'de';
  let s=contactOnly(fs.readFileSync(p,'utf8'),locale);
  if(locale==='de'&&!s.includes('href="/fuhrpark-check.html"'))s=s.replace(/^([ \t]*)<a href="\/funktionen.html">Funktionen<\/a>\r?$/gm,(_,indent)=>indent+'<a href="/funktionen.html">Funktionen</a>\r\n'+indent+'<a href="/fuhrpark-check.html">Fuhrpark-Check</a>\r');
  s=s.replaceAll('href="/fuhrpark-check"','href="/fuhrpark-check.html"');fs.writeFileSync(p,s);
 }
 const map=fs.readFileSync('public/sitemap.xml','utf8').replaceAll('<loc>https://fleetswiss.ch/fuhrpark-check</loc>','<loc>https://fleetswiss.ch/fuhrpark-check.html</loc>');fs.writeFileSync('public/sitemap.xml',map);
}
