// All raster assets are derived at build time from the task's exact SVG sources.
const fs=require('node:fs'),path=require('node:path'),{Resvg}=require('@resvg/resvg-js');
const out='dist',source='src/assets/brand',icon=fs.readFileSync(path.join(source,'paperpit-icon.svg'),'utf8'),logo=fs.readFileSync(path.join(source,'paperpit-logo.svg'),'utf8');
fs.mkdirSync(path.join(out,'brand'),{recursive:true});
for(const name of ['paperpit-icon.svg','paperpit-logo.svg'])fs.copyFileSync(path.join(source,name),path.join(out,'brand',name));
for(const name of ['favicon.svg','icon.svg'])fs.writeFileSync(path.join(out,name),icon);
function png(svg,name,width){fs.writeFileSync(path.join(out,name),new Resvg(svg,{fitTo:{mode:'width',value:width},font:{loadSystemFonts:true}}).render().asPng())}
for(const n of [192,512])png(icon,`app-icon-${n}.png`,n);
png(icon,'apple-touch-icon.png',180);
// Full bleed square, art safely inside the central 80%; center-circle masking also fits.
const art=icon.slice(icon.indexOf('<path'),icon.lastIndexOf('</svg>'));
png(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#0F172A"/><g transform="translate(51.2 51.2) scale(.8)">${art}</g></svg>`,'maskable-icon-512.png',512);
const lockup=logo.slice(logo.indexOf('<rect'),logo.lastIndexOf('</svg>'));
png(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#0F172A"/><g transform="translate(100 120)">${lockup}</g><text x="600" y="470" text-anchor="middle" font-family="Arial,sans-serif" font-size="30" fill="#CBD5E1">Practice muna bago mag-risk ng real money.</text></svg>`,'og-paperpit.png',1200);
console.log('PaperPit SVG, PNG, Apple, maskable and Open Graph assets generated.');
