(function(root){
'use strict';
const rules={
 site:{canonicalOrigin:'https://paperpit.vercel.app',legacyHosts:['bantay-crypto.vercel.app'],recoveryQuery:'paperpit-recovery'},
 authUI:{otpDigits:6,resendCooldownMs:60000,timerTickMs:1000},
 marketData:{pairs:{BTC:'XBTUSD',ETH:'ETHUSD',SOL:'SOLUSD'},intervals:[1,60],timeoutMs:10000,chartCacheSeconds:5},
 account:{schemaVersion:1,cachePrefix:'bantay-account:',defaultAvatarId:'default',syncRetryMs:10000,syncDebounceMs:250,requestTimeoutMs:20000,sessionCheckMs:60000,passwordMinimum:12,displayNameMaximum:60,singleAccordion:true,syncErrorDot:true},
 version:1,storageKey:'bantay-academy-v3',uxStorageKey:'bantay-ux-v1',
 LEVEL_RULES:{0:{maxLeverage:3,orders:['market'],cooldownMinutes:5,research:false,funding:false},1:{maxLeverage:5,orders:['market','limit'],cooldownMinutes:0,research:false,funding:false},2:{maxLeverage:5,orders:['market','limit'],cooldownMinutes:0,research:true,funding:false},3:{maxLeverage:10,orders:['market','limit','breakout'],cooldownMinutes:0,research:true,funding:true}},
 homeUI:{watchlist:['BTC','ETH','SOL'],changeHours:24,candleHours:1,sparkline:{width:240,height:44,padding:4},chart:{height:260,minimumWidth:280,minimumLabelPx:11,labelDecimals:2,maxTicks:3,labelGapPx:14,exportWidth:1680,exportHeaderPx:100,exportFooterPx:80},majorItems:5},
 introduction:{screens:4,swipeThresholdPx:48,example:{margin:100,leverage:3,movePercent:10}},
 wallet:{initialBalance:200},
 arenaUI:{bubble:{enabled:true,layer:80,hiddenPages:['missions'],diameterPx:56,minimumTapPx:44,gapPx:12,mobileNavPx:76,headerReservePx:76,dragThresholdPx:8,dragScale:1.04,keyboardStepPx:20,snapDurationMs:160}},
 progression:{xpPerLevel:100,maxRuleLevel:3,conceptReward:0,cosmeticXp:{moon:0,leaf:30,star:100},ranks:[{id:'strategist',minimumLevel:10,minimumLessons:5},{id:'scout',minimumLevel:5,minimumLessons:3},{id:'rookie',minimumLevel:0,minimumLessons:0}]},
 display:{locale:'en-US',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2,headerCompactThreshold:1000000,headerTransitionMs:160,headerProtectedZonePx:280},
 risk:{warnFraction:.02,blockFraction:.05,blockAtBoundary:true,requireStopAllLevels:true,defaultDollarRisk:1,minDollarRisk:.01},
 leverage:{minimum:1,default:1,legacyMaximum:100},
 health:{maximum:100,lossMultiplier:500,regenHours:72},
 rewards:{lesson:10,closedPlan:15,profitableTp:50,review:15},
 manualClose:{version:1,profitMaxXp:25,minimumRewardHoldMs:60000,reasons:['take-profit','cut-loss','setup-invalidated','reduce-risk']},
 execution:{oneOpenPosition:true,maxExpiryHours:24,defaultExpiryHours:4,minExpiryHours:.1,maxRoundTripCost:.1,defaultRoundTripCost:.002,riskReviewMs:120000,quoteReviewMs:30000,quoteMaxMs:35000,quoteClockToleranceMs:1000,fetchTimeoutMs:8000,suggestionHours:2,marketFreshMs:120000,checkIntervalMs:30000},
 liquidation:{model:'isolated-linear-v1',maintenanceMarginRate:.005,closingFeeRate:.0005,stopDistanceBufferFraction:.01},
 analysis:{minimumClosedBars:60,fastEma:20,slowEma:50,atrPeriod:14,rangeBars:20,entryAtrOffset:.1,stopAtrMultiple:1.5,stopMinimumAtrFraction:.25,targetR:2},
 study:{reviewDays:[1,3,7],retryMinutes:10,maxStrength:3,maxEvents:10000,sessionCards:3,practiceCards:5},
 discipline:{sampleSize:20,planPoints:20,riskPoints:25,costPoints:10,reviewPoints:25,steadyPoints:20,drawdownReviewPercent:20,strongScore:90,developingScore:70},
 timing:{minimumTrades:60,minimumDays:20,minimumBinTrades:15,binHours:4,minimumBins:2},
 fx:{url:'https://api.frankfurter.dev/v2/rate/USD/PHP',maximumAgeDays:7,manualDefault:null},
 limits:{maxTrades:5000,maxEventsPerTrade:1200,maxThesis:3000,minThesis:10,minReview:20,maxReview:3000},
 concepts:['direction','leverage','margin','liquidation','risk']
};
function freeze(o){Object.values(o).forEach(v=>{if(v&&typeof v==='object')freeze(v)});return Object.freeze(o)}
const api=freeze(rules);if(typeof module!=='undefined'&&module.exports)module.exports=api;if(typeof window==='undefined'||typeof module==='undefined'||!module.exports)root.BantayRules=api;
})(typeof globalThis!=='undefined'?globalThis:this);
