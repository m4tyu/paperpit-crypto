const {execFileSync}=require('node:child_process');
execFileSync(process.execPath,['analysis.test.cjs'],{stdio:'inherit'});
execFileSync(process.execPath,['--test','market-api.test.cjs','startup.test.cjs','site-routing.test.cjs'],{stdio:'inherit'});
execFileSync(process.execPath,['--test','training.test.cjs','cloud.test.cjs','education.test.cjs','safety.test.cjs','language.test.cjs','arena.test.cjs','manual-close.test.cjs','bubble-position.test.cjs','header.test.cjs','account.test.cjs','account-api.test.cjs','brand.test.cjs','paperpit.test.cjs','auth-flow.test.cjs'],{stdio:'inherit'});
for(const file of ['academy.js','arena.js','learning.js','training-engine.js','analysis-engine.js','chart-lab.js','education-engine.js','academy-upgrade.js','tradingRules.config.js','app-copy.js','welcome.js','beginner-ux.js','shell.js','risk-review.js','language-ui.js','account-ui.js'])execFileSync(process.execPath,['--check','dist/'+file],{stdio:'inherit'});
console.log('All analysis, training and browser-script checks passed.');
for(const file of ['brand-ui.js','home-model.js','shared-ui.js','home-ui.js','ui-refinements.js'])execFileSync(process.execPath,['--check','dist/'+file],{stdio:'inherit'});
for(const file of ['arena-model.js','arena-layout.js','mission-ui.js','manual-close.js','bubble-position.js','bubble-drag.js','site-routing.js','header-model.js','header-ui.js'])execFileSync(process.execPath,['--check','dist/'+file],{stdio:'inherit'});

