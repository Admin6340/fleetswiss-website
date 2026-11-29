// Local one-time import of approved copy. Only static website files are written.
import fs from 'node:fs';import{sharedHero}from'./fuhrpark-check-layout.mjs';import{createHash}from'node:crypto';
const original=fs.readFileSync('_import-claude/fuhrpark-check.html','utf8').replaceAll('\r\n','\n');
if(/<form\b|SUPABASE|<input\b/i.test(original))throw Error('CONTACT_ONLY_ORIGINAL_REQUIRED');
const reference=fs.readFileSync('public/produkt.html','utf8');
const header=reference.match(/<header\b[\s\S]*?<\/header>/)[0].replace(/\s*<div class="lang-switch[^\"]*"[^>]*>[\s\S]*?<\/div>/g,'');
const footer=reference.match(/<footer\b[\s\S]*?<\/footer>/)[0].replace(/<svg width="16" height="16" viewBox="0 0 32 32" aria-hidden="true">[\s\S]*?<\/svg>/,'');
const sharedStyles=[...reference.matchAll(/<style[^>]*>[\s\S]*?<\/style>/g)].map(m=>m[0]).join('\n');
const metadata=original.slice(original.indexOf('<head>')+6,original.indexOf('<style>')).replace('width=device-width, initial-scale=1','width=device-width, initial-scale=1, viewport-fit=cover');
const main=original.match(/<main>[\s\S]*?<\/main>/)[0].replace('<main>','<main class="fuhrpark-check">').replace("<div class=\"logo\" style=\"font-size:20px\">Fleet<span>Swiss</span> <small style=\"font-weight:500;font-size:14px;color:#475569\">Fuhrpark-Check</small></div>","<div class=\"logo\" style=\"font-size:20px;display:flex;align-items:center;gap:8px\"><img src=\"/assets/brand/fleetswiss-logo.png\" width=\"137\" height=\"20\" alt=\"FleetSwiss\" style=\"height:20px;width:auto\"> <small style=\"font-weight:500;font-size:14px;color:#475569\">Fuhrpark-Check</small></div>");
const themedMain=sharedHero(main.replaceAll('btn-red','btn-primary').replaceAll('style="color:#C8102E"','style="color:var(--blue)"').replaceAll('style="color:#fff"','style="color:var(--slate)"').replaceAll('background:#fff','background:var(--white)').replaceAll('background:#F7F8FA','background:var(--paper)'));
const script=reference.slice(reference.indexOf('</footer>')+9,reference.indexOf('</body>'));
const icons=reference.match(/<link rel="icon"[\s\S]*?(?=<link rel="preload")/)[0];
const preload='<link rel="preload" href="/assets/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>';
fs.writeFileSync('public/fuhrpark-check.html','<!doctype html>\n<html lang="de-CH">\n<head>'+metadata+icons+preload+'\n'+sharedStyles+'\n<link rel="stylesheet" href="/assets/css/fuhrpark-check.css">\n</head>\n<body>\n'+header+'\n'+themedMain+'\n'+footer+script+'\n</body>\n</html>\n');
const hash=s=>createHash('sha256').update(s.replaceAll('\r\n','\n')).digest('hex');
fs.writeFileSync('tests/approved-source.json',JSON.stringify({lineEndings:'LF normalized',originalHtmlSha256:hash(original),mainHtmlSha256:hash(themedMain),jsonLd:JSON.parse(original.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])},null,2)+'\n');
