const {execFileSync}=require('node:child_process');
execFileSync(process.execPath,['tests/analysis.test.cjs'],{stdio:'inherit'});
execFileSync(process.execPath,['--test','tests/market-api.test.cjs','tests/startup.test.cjs','tests/site-routing.test.cjs'],{stdio:'inherit'});
execFileSync(process.execPath,['--test','tests/training.test.cjs','tests/cloud.test.cjs','tests/education.test.cjs','tests/safety.test.cjs','tests/language.test.cjs','tests/arena.test.cjs','tests/manual-close.test.cjs','tests/bubble-position.test.cjs','tests/header.test.cjs','tests/account.test.cjs','tests/account-api.test.cjs','tests/brand.test.cjs','tests/paperpit.test.cjs','tests/auth-flow.test.cjs'],{stdio:'inherit'});
for(const file of ['academy.js','arena.js','learning.js','training-engine.js','analysis-engine.js','chart-lab.js','education-engine.js','academy-upgrade.js','tradingRules.config.js','app-copy.js','welcome.js','beginner-ux.js','shell.js','risk-review.js','language-ui.js','account-ui.js'])execFileSync(process.execPath,['--check','dist/'+file],{stdio:'inherit'});
console.log('All analysis, training and browser-script checks passed.');
for(const file of ['brand-ui.js','home-model.js','shared-ui.js','home-ui.js','ui-refinements.js'])execFileSync(process.execPath,['--check','dist/'+file],{stdio:'inherit'});
for(const file of ['arena-model.js','arena-layout.js','mission-ui.js','manual-close.js','bubble-position.js','bubble-drag.js','site-routing.js','header-model.js','header-ui.js'])execFileSync(process.execPath,['--check','dist/'+file],{stdio:'inherit'});
