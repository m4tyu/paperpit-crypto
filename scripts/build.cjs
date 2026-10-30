const {execFileSync}=require('node:child_process');
require('./brand-assets.cjs');
execFileSync(process.execPath,['run-tests.cjs'],{stdio:'inherit'});
require('esbuild').buildSync({entryPoints:['src/cloud.js'],bundle:true,minify:true,format:'iife',platform:'browser',target:['es2022'],outfile:'dist/cloud.bundle.js',logLevel:'info'});
