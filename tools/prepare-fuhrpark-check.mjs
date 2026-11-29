// One-time import. Approved copy/styles/metadata stay byte-for-byte unchanged.
import fs from 'node:fs';
const original=fs.readFileSync('_import-claude/fuhrpark-check.html','utf8');
let page=original.replace(/<script>\s*\/\/ ===== EINSTELLUNGEN:[\s\S]*?<\/script>/,
  '<script src="/js/config.js" defer></script>\n<script src="/js/fuhrpark-check.js" defer></script>');
page=page.replaceAll('href="/datenschutz"','href="/datenschutz.html"').replaceAll('href="/impressum"','href="/impressum.html"');
fs.mkdirSync('public/fuhrpark-check',{recursive:true});fs.writeFileSync('public/fuhrpark-check/index.html',page);
let index=fs.readFileSync('public/index.html','utf8');
if(!index.includes('href="/fuhrpark-check"'))index=index.replace(/^([ \t]*)<a href="\/funktionen.html">Funktionen<\/a>\r?$/gm,(_,indent)=>indent+'<a href="/funktionen.html">Funktionen</a>\r\n'+indent+'<a href="/fuhrpark-check">Fuhrpark-Check</a>\r');
fs.writeFileSync('public/index.html',index);
let sitemap=fs.readFileSync('public/sitemap.xml','utf8');if(!sitemap.includes('<loc>https://fleetswiss.ch/fuhrpark-check</loc>'))sitemap=sitemap.replace('</urlset>','  <url><loc>https://fleetswiss.ch/fuhrpark-check</loc><lastmod>2026-11-29</lastmod></url>\n</urlset>');fs.writeFileSync('public/sitemap.xml',sitemap);
fs.mkdirSync('supabase/migrations',{recursive:true});
const sql=fs.readFileSync('_import-claude/anfragen-tabelle.sql','utf8');
fs.writeFileSync('supabase/migrations/20261129000100_anfragen.sql','BEGIN;\n'+sql+`
-- Explicit least-privilege grants; no reliance on hosted default privileges.
REVOKE ALL ON public.anfragen FROM PUBLIC, anon, authenticated;
GRANT INSERT (firma,name,email,anzahl,nachricht,quelle) ON public.anfragen TO anon;
GRANT USAGE ON SEQUENCE public.anfragen_id_seq TO anon;
COMMIT;
`);
