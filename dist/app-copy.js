(function(root){
'use strict';
const contentRules=typeof module!=='undefined'&&module.exports?require('./tradingRules.config.js'):root.BantayRules;
const copy={
 safety:{maxProgress:(level,xp)=>`Level ${level} · pinakamataas na practice tier ngayon · ${xp} total EXP. Puwedeng ituloy ang lessons at review.`,scenarioLock:(level)=>`Breakout scenarios: naka-lock hanggang Level ${level}. Puwedeng pag-aralan ang chart; gumamit muna ng unlocked entry mode sa planner.`,simulatedFill:'. Simulated quote fill lang; walang order sa exchange.',backup:'Backup at import · alamin pa',progressText:(done,total)=>`${done} / ${total} lessons ang natutuhan`,reviewSchedule:(days,retry)=>`Balikan matapos ang ${days.join(', ')} araw · retry sa maling sagot: ${retry} minuto`,marketWaiting:'Kinukuha pa o kailangang i-refresh ang chart data. Hintayin ang live reference bago maghanda ng entry.',marketReady:'May recent spot reference. Puwede ka nang maghanda ng plano; hindi ito trade recommendation.',xpText:(xp,step)=>`${xp%step} / ${step} EXP · ${xp} total`,hpValue:(hp,max)=>`${hp.toFixed(1)} / ${max} HP`,practiceIntro:'Pumili ng Long o Short, suriin ang SL at TP, saka basahin ang risk.',reviewClock:(seconds)=>seconds?`Fresh review: ${seconds}s pa. Kapag expired, i-refresh muna at tanggapin ang bagong values.`:'Expired na. Basahin muna nang walang pressure, saka i-refresh bago kumpirmahin.',cap:(level,cap)=>`Level ${level}: hanggang ${cap}× ayon sa kasalukuyan mong risk setting. `,related:'Palalimin sa kaugnay na beginner lesson',orderName:(type,level,unlocked)=>({market:'Market · bagong reference entry',limit:'Basic limit · hintay sa entry price',breakout:'Breakout + retest · hintay confirmation'}[type]+(unlocked?'':` · Naka-lock hanggang Level ${level}`)),maxTier:'Ito na ang pinakamataas na practice tier. Hindi kailangan ang mas mataas na leverage para matuto.',footer:'◈ PaperPit ACADEMY · Aralin ang proseso. Practice anumang oras. Matuto sa sariling records.',hpShort:(hours)=>`HP = health points · bawas sa loss, balik sa ${hours}h`,update:'May bagong safety rules. I-refresh ang app bago gumawa ng bagong trade.',preparing:'Kinukuha ang bagong quote at risk review…',review:'Basahin ang risk bago magpatuloy',loss:(usd,php,pct)=>`Kapag na-fill sa planned SL: tantiyang loss ${usd}${php?' / '+php:''} (${pct}% ng balance).`,liquidation:(v)=>`Liquidation estimate: ${v}`,exposure:(leverage)=>`${leverage}× leverage: sa parehong margin, humigit-kumulang ${leverage}× ang epekto ng price move bago costs. Hindi nito pinapataas ang chance ng panalo. Sa fixed dollar risk, size at stop distance ang basehan ng planned loss.`,limits:(warn,block)=>`Babala kapag lampas ${warn}%; bawal sa ${block}% o higit pa.`,unlock:(level,cap)=>`Naka-lock ang mas mataas na leverage. Level ${level}: hanggang ${cap}×. Mag-lesson at mag-review para sa EXP.`,orders:(limit,breakout)=>`Basic limit: Level ${limit}. Breakout confirmation: Level ${breakout}.`,fx:(date)=>`PHP display: daily reference mula Frankfurter, ${date}. Hindi live FX quote.`,fxManual:'PHP display: sarili mong manual rate sa Settings.',details:'Detalye ng position',margin:'Margin na nakalaan',exposureLabel:'Notional · kabuuang exposure',reward:'Target net reward · estimate',stop:'Stop Loss · planned exit kapag mali',target:'Take Profit · planned target',entry:'Entry · simulated reference price',plan:'Plano',cooldown:(time)=>`Pahinga muna pagkatapos ng loss: ${time}. Puwede kang mag-lesson habang naghihintay.`,risk:(pct)=>`Planned risk: ${pct}% ng balance`,locked:'Tapusin muna ang 5 concepts. Puwede mong tingnan ang plano habang nag-aaral.',quote:'Spot-reference paper fill lang ito; walang aktuwal na futures order o liquidation engine.',expiry:'Expired o nagbago ang plano. Buksan at tanggapin ulit ang bagong preview.',acceptFirst:'Basahin at i-check muna ang pagtanggap ng risk.',confirmed:'Na-save ang paper plan. Walang real money order.',conceptLegacy:'May dati ka nang trade record. Puwede mong balikan ang 5 concepts anumang oras.',clock:'Asia/Manila · Trade anytime',available:'Puwedeng mag-trade anumang oras; timing suggestions kapag sapat na ang history.',replay:'Practice gamit ang past market moves — fake money lang.',reflection:'Ano ang isang natutuhan mo? Ihiwalay ang nasunod na plano sa naging resulta.',progress:(level,next)=>`Level ${level} → Level ${next} · learning progress, hindi trading skill`,hp:(hours)=>`HP = health points. Bawat bawas sa closed loss ay bumabalik pagkatapos ng ${hours} hours.`,points:'Puntos mula sa documented habits',remaining:(xp,step)=>`${xp} EXP sa susunod na level · ${step} EXP bawat level`,noFunding:'Funding: periodic payment sa perps. Walang live funding feed sa practice model na ito.'},
 reminder:'Fake money lang. Walang garantiya ng panalo.',
 welcome:{label:'BAKIT PaperPit?',skip:'Laktawan muna',back:'Bumalik',next:'Susunod',finish:'Simulan ang unang lesson',reopen:'Bakit PaperPit? Balikan ang intro',
 slides:[
 {title:'Practice muna bago mag-risk ng real money',text:'PaperPit = paper trading + lessons. Real prices, pero fake money lang. Walang totoong pera o order na ipinapadala sa exchange.'},
 {title:'Bakit paper muna?',text:'Puwede kang magkamali gamit ang simulated funds. Matutong gumawa ng plano, magtakda ng exits, at kontrolin ang risk bago gumamit ng totoong pera.'},
 {title:'Ano ang futures / perps?',text:'Kontrata ang tina-trade mo, hindi ang coin mismo. Long kung inaasahan mong tataas; Short kung bababa. Ang leverage ay nagpapalaki ng exposure kumpara sa margin. Kapag hindi na sapat ang margin, puwedeng ma-liquidate ang position.'},
 {title:'Practice lang. Walang promise na panalo.',text:'Maraming nalulugi sa leveraged trading. Ang lesson, EXP, at habit score ay hindi patunay na ready ka na sa real money. Dito, unawain muna ang risk.'}
 ]},
 common:{close:'Isara',more:'Alamin pa',locked:'Naka-lock',continue:'Magpatuloy',back:'Bumalik',wait:'Maghintay',loading:'Kinukuha ang data…',signedIn:'Naka-sign in',cloud:'Naka-sync sa cloud',local:'Queued for cloud save',unavailable:'Hindi ma-verify ang session',primaryTour:'App walkthrough — magsimula dito',
 pages:{lobby:'Trading Ground · Simula',arena:'Paper Arena · Practice trade',replay:'Replay Lab · Past market moves',beginner:'Beginner trader · Matuto',discipline:'Disciplined trader · Habits',learn:'Skill tree · Risk skills',journal:'Battle journal · Balikan ang plano',research:'Market research · Para sa susunod',settings:'Save & settings'}},
 glossary:{Leverage:'Exposure na mas malaki kaysa margin mo; lumalaki rin ang epekto ng price move at liquidation risk.',Margin:'Simulated collateral na nakalaan para suportahan ang position.',BidAsk:'Bid ang available sell reference; ask ang buy reference. Hindi ito guaranteed futures fill.',EMA:'Moving average ng past prices na mas mabigat ang recent prices; puwedeng mahuli sa galaw.',ATR:'Sukat ng recent candle ranges o volatility; hindi prediction ng direction.',Liquidation:'Forced close kapag hindi na sapat ang margin ayon sa maintenance rules ng venue.',Long:'Position na puwedeng kumita kapag tumaas ang price; malulugi kapag bumaba.',Short:'Position na puwedeng kumita kapag bumaba ang price; malulugi kapag tumaas.',SL:'Stop-loss: nakaplanong exit kapag mali na ang setup; hindi garantiya ang fill price.',TP:'Take-profit: nakaplanong exit sa target; mababawasan pa ng costs ang net result.',HP:'Health points: nababawasan sa closed paper losses. Bawat bawas ay bumabalik pagkatapos ng 72 hours.',Funding:'Periodic payment sa pagitan ng Long at Short holders sa perpetual contracts; puwedeng dagdag cost o credit.'},
 errors:{update:'May bagong safety rules. I-refresh ang app bago gumawa ng bagong trade.',concepts:'Tapusin muna ang 5 risk concepts bago ang unang trade.',leverage:'Lampas sa leverage cap ng level o risk setting mo.',order:'Naka-lock pa ang order type na ito para sa level mo.',stop:'Kailangan ang valid na Stop Loss bago magpatuloy.',risk:'Naabot o lumampas ang planned risk sa hard limit. Bawasan ang dollar risk.',cooldown:'May maikling pahinga pagkatapos ng loss. Puwede ka munang mag-lesson o review.',preview:'Kailangan munang buksan at tanggapin ang updated risk preview.',liqStop:'Ilapit ang SL sa entry: dapat mauna ito sa liquidation estimate at may buffer.',balance:'Kulang ang paper balance para sa margin, o kulang ang HP. Bawasan ang dollar risk at tingnan ang detalye ng position.',expired:'Expired na ang quote o risk review. Kunin at basahin ulit ang bagong preview.'},
 concepts:[
 {id:'direction',lesson:'spot',title:'1 · Long vs Short',text:'Long: inaasahan mong tataas ang price. Short: inaasahan mong bababa. Pareho kang puwedeng malugi kapag salungat ang galaw.',question:'Short ka, tapos tumaas ang price. Ano ang epekto bago costs?',options:['Lugi ang position','Siguradong panalo','Walang epekto'],answer:0},
 {id:'leverage',lesson:'budget',title:'2 · Leverage',text:'Exposure ÷ margin = leverage. Sa parehong margin, mas malaking leverage ang mas malakas na epekto ng price move. Hindi nito pinapataas ang chance na tama ang direction.',question:'Mas mataas na leverage ay…',options:['Mas mataas na win probability','Mas malaking exposure at mas mataas na liquidation risk','Libreng dagdag na pera'],answer:1},
 {id:'margin',lesson:'budget',title:'3 · Margin',text:'Margin ang collateral para sa position. Hindi ito pareho sa planned loss sa SL. Ang dollar risk ay nakadepende rin sa size, stop distance, at costs.',question:'Margin at planned loss sa SL ay…',options:['Laging magkapareho','Walang kinalaman sa size','Magkaibang konsepto'],answer:2},
 {id:'liquidation',lesson:'exits',title:'4 · Liquidation',text:'Puwedeng i-force close ang position kapag hindi na sapat ang margin. Mark price, maintenance tier, fees, funding at margin mode ang basehan sa exchange. Approximation lang ang PaperPit estimate; unahin ang SL bago ang estimate.',question:'Ang liquidation estimate ng PaperPit ay…',options:['Practice estimate, hindi exact exchange trigger','Garantisadong exit price','Kapareho ng Stop Loss'],answer:0},
 {id:'risk',lesson:'size',title:'5 · Risk per trade',text:'Planned dollar loss ÷ balance = risk percentage. Kasama sa PaperPit sizing ang chosen cost allowance. Puwedeng lumampas ang actual loss kapag may gap o slippage.',question:'Sa $200 balance, ang $2 planned risk ay…',options:['10%','1%','20%'],answer:1}
 ],
 risk:{heading:'BASAHIN MUNA ANG RISK',title:'Kapag na-hit ang SL',planned:'Tantiyang net loss sa planned SL',notGuaranteed:'Hindi guaranteed ang loss limit: puwedeng lumala ang fill kapag may gap o slippage.',liquidation:'Liquidation estimate · practice model',liquidationUnavailable:'Sa 1× Long, walang positive price sa model. Puwede ka pa ring malugi.',liquidationNote:'Isolated linear model lang. Iba ang mark price, tiers, fees, funding at cross-margin rules sa totoong exchange.',warning:'Babala: lampas sa practice risk guideline.',accept:'Nabasa ko ang risk, SL at liquidation estimate. Tanggap ko ang simulated loss.',confirm:'Kumpirmahin ang paper trade',refresh:'I-refresh at basahin ulit',cancel:'Balikan ang plano',estimate:'Estimate lang',fxMissing:'Walang valid PHP rate. USD ang accounting; hindi tayo gagawa ng pekeng conversion.',fxManual:'Manual PHP display rate — hindi live FX quote.'},
 ui:{savedBalance:'Simulated balance',savedXp:'Kabuuang training EXP',homeTitle:'Dito ka magsisimula.',homeText:'Isang lesson o isang practice decision muna. Hindi kailangang mag-trade araw-araw.',firstLesson:'Simulan ang 5 risk concepts',nextLesson:'Ituloy ang beginner lessons',goArena:'Pumunta sa Paper Arena',statusTitle:'Level at training health',practice:'Practice trade',long:'Long · inaasahang tataas',short:'Short · inaasahang bababa',riskMap:'Risk preview muna bago confirm',conceptTitle:'5 concepts bago ang unang trade',conceptAction:'Aralin ang 5 concepts',conceptDone:'Kumpleto na ang 5 concepts',lockedSkills:'Mga susunod na unlock',introSettings:'Balikan ang welcome intro',settingsRisk:'Personal risk settings',maxLeverage:'Pinakamataas na leverage na gusto mong gamitin',phpRate:'Optional manual PHP per USD display rate',saveSettings:'I-save ang risk settings',details:'Mas maraming detalye',advanced:'Advanced tools · alamin kapag handa na',researchLock:'Optional — para sa susunod',journalHint:'Habit score = consistency ng documented habits, hindi kung panalo ka.',reflection:'Ano ang isang natutuhan mo sa trade na ito?',levelHint:'Level = learning progress. Hindi ito patunay ng trading skill o pahintulot gumamit ng real money.',cooldown:'Pahinga pagkatapos ng loss',funding:'Funding info · maaaring cost o credit',fundingUnavailable:'Walang live funding-rate feed dito. Alamin ang aktuwal na rate at schedule sa venue.',walkthrough:'Risk muna, bago ang feature tour',next:'Susunod',done:'Tapos na',incorrect:'Hindi pa. Basahin ang paliwanag at subukan ulit.',correct:'Tama. Na-save ang concept na ito.',saveFailed:'Hindi na-save. Subukan ulit bago magpatuloy.'},
 walkthrough:[
 ['lobby','.home-primary','Unawain muna ang practice mode','Fake money lang ang balance. Walang real exchange order. Ang unang next step ay ang risk concepts, hindi ang paghabol sa panalo.'],
 ['arena','#conceptGate','Long/Short, leverage, margin, liquidation at risk','Tapusin ang limang maiikling concept checks bago ang unang trade. Walang HP penalty ang maling sagot.'],
 ['arena','#leverageSafety','Tingnan ang leverage cap','Naka-limit ayon sa level at personal setting. Mas malaking exposure ang mas malaking epekto ng price move, hindi mas mataas na chance ng panalo.'],
 ['arena','#riskPreview','SL at liquidation estimate muna','Kailangan ang SL. Ipinapakita ang planned loss at liquidation estimate bago confirm. Ang SL fill at estimate ay hindi guaranteed exchange prices.'],
 ['arena','#planner','Maghanda, huwag magmadali','Pumili ng direction at entry mode na unlocked sa level mo. Basahin ang updated preview at tanggapin ito bago mag-confirm. Hindi nagsa-submit ng trade ang walkthrough na ito.'],
 ['beginner','.study-hero','Matuto sa maiikling sessions','May recall cards, quizzes at scheduled reviews. Walang pressure mag-open ng position para lang magkaroon ng progress.'],
 ['discipline','#disciplineOverview','Balikan ang habits, hindi lang P&L','Habits ang score, hindi prediction. Nananatili sa journal ang losses at uncertain outcomes.'],
 ['settings','#cloudState','Alamin kung saan naka-save',"Account training · cloud sync"]
 ]
};
/* CENTRALIZED_COPY_START */
copy.legacy={
  "t_b46c99c9d214": "At least 60 closed candles are required.",
  "t_f96866ea70ff": "Invalid or missing hourly candles.",
  "t_b4660558bb0c": "Hourly source data is stale.",
  "t_54415148221c": "No measurable volatility.",
  "t_a4f732c71a5d": "Mixed / ranging",
  "t_1a440114f69a": "Foundations & mindset",
  "t_cd66278228e4": "Protect your capital before chasing a result.",
  "t_856d5e113c48": "Explain spot vs derivatives and what you can afford to lose.",
  "t_657faadad6bd": "Accounts, wallets & security",
  "t_c3031bf9cefd": "Know where assets and credentials live.",
  "t_818ff3324e15": "Identify a phishing attempt and explain custody without sharing any secrets.",
  "t_71616be51714": "Markets & order types",
  "t_013a8b65aeb5": "Read a pair, candle, and execution method.",
  "t_823632e0515e": "Explain base/quote, limit vs market, and trading costs.",
  "t_ff70ac0bb3e1": "Risk & position sizing",
  "t_3083d102fd54": "Turn a risk budget into a position size.",
  "t_fbb4d465c921": "Calculate dollar risk, define exits, and account for possible gaps.",
  "t_1d59e4b8850f": "Simple analysis & strategies",
  "t_92707c9e2e4b": "Separate observations from predictions.",
  "t_47a05a46f7a4": "Explain trend, support, resistance, and why an indicator can be wrong.",
  "t_72fcdaa0cb42": "Practice, journal & reflection",
  "t_4d53f6022a7f": "Build a repeatable process without pressure to trade.",
  "t_f28761e3f576": "Record a plan, review a loss, and identify a reason to wait.",
  "t_78e0487ceab8": "Spot vs futures",
  "t_0b4c7ac59128": "What do you own?",
  "t_97bf1252be5f": "Sa spot, you buy the asset. A perpetual or futures contract gives exposure to its price; it is not the same as owning the coin. Leverage adds exposure relative to margin, amplifies changes, and introduces liquidation risk. PaperPit uses paper references, not real venue execution.",
  "t_a2c4e7647421": "Buying BTC spot normally means…",
  "t_768906e9ce3e": "Holding a BTC asset balance",
  "t_7ed22356a7f8": "Owning a guaranteed profit",
  "t_bf4983a771da": "Opening a perpetual contract",
  "t_a108fb0d9ca5": "Spot means an asset balance. Derivatives and leveraged positions have different mechanics and risks.",
  "t_51c4e6163de8": "Process before profit",
  "t_f2ea301f9c1e": "What comes first?",
  "t_fafe81e61d57": "Protect essential money first. A single winner does not prove skill and a planned loss does not prove failure. Judge whether you understood the setup, sized the risk, and followed the plan. Paper results do not establish readiness for real money.",
  "t_540044d2dfa5": "Which is the strongest training goal?",
  "t_e1b107160724": "Win every trade",
  "t_c7cf969886e8": "Follow a documented risk process",
  "t_a621b530adf2": "Increase leverage after wins",
  "t_f13cfd733a54": "A repeatable process can be evaluated. No process can guarantee every trade will win.",
  "t_ac94ead1073f": "Pause the impulse",
  "t_869f707c7b10": "Does a loss require another trade?",
  "t_726e5e3422eb": "FOMO is the urge to chase a move; revenge trading is an attempt to recover emotionally. A loss creates no obligation to place another trade. Check fatigue, attention, and your written trigger. You can practice at any hour; waiting is also a decision.",
  "t_325897921bf9": "After a loss, the next step is…",
  "t_6647f40f7e41": "Double the risk to recover",
  "t_9ee3356ae249": "Take any opposite trade",
  "t_25f7e41d7313": "Review the result and assess a new setup independently",
  "t_f687e582bb9c": "A new position needs its own plan. Increasing risk to recover can compound a loss.",
  "t_987fe85b6139": "Custody & wallets",
  "t_daf1fca87298": "Who controls the keys?",
  "t_6b88b9fad810": "An exchange holds assets under its custody. A self-custody wallet puts key management on you. A hardware wallet helps isolate signing keys, but does not protect you from approving a scam or losing the recovery phrase. No wallet removes every risk.",
  "t_be8be83b1e0c": "Self-custody means…",
  "t_c98c3dc1b225": "You are responsible for protecting the signing keys",
  "t_1bcf28ed0863": "The exchange guarantees recovery",
  "t_7a70e41f155e": "All transfers can be reversed",
  "t_30eac46dea24": "Control comes with responsibility. Recovery and transaction reversal are not guaranteed.",
  "t_880b6b07826f": "Protect your secrets",
  "t_bc6f50994ec8": "What must never enter this app?",
  "t_f0cbccaa4bd4": "Never share a seed phrase, private key, password, or one-time code with a stranger or an unexpected support message. PaperPit lessons never ask for them. Use unique passwords, verified domains, and strong multi-factor authentication where supported.",
  "t_ccb3e916dd0e": "A support message asks for your seed phrase. You should…",
  "t_885f66c66980": "Send only half",
  "t_a8c4565b137a": "Refuse and verify through the official site",
  "t_653dadfbffe9": "Paste it here for checking",
  "t_a6159e7301d6": "A seed phrase can give control of funds. Never submit it in a lesson or chat.",
  "t_db1ef6fdf8f1": "Choose and verify a platform",
  "t_d6c94fb263f6": "What should you check today?",
  "t_363ca9127437": "Check current country availability, local regulatory status, custody protections, withdrawal rules, fees, and support. Brand recognition alone is not proof of safety or availability in the Philippines. Verify through current official sources; keep KYC documents on the verified provider flow.",
  "t_8395d949b14d": "A familiar exchange name proves…",
  "t_715dd8667717": "It is licensed everywhere",
  "t_238466b431cf": "Withdrawals can never pause",
  "t_4ed4c04ccbd5": "Neither country availability nor risk-free custody",
  "t_ec6d7e304e0f": "Availability, rules, and protections can change. Verify them for your location.",
  "t_35737caba174": "Read a trading pair",
  "t_b14a7c0445cd": "What does BTC/USD mean?",
  "t_9290e93900d0": "BTC is the base asset; USD is the quote unit. The price tells you how much USD one BTC costs. USDT is a separate token designed to track a dollar; it is not identical to a bank dollar. Liquidity affects how easily an order can fill without moving price.",
  "t_4f5c194fe6cf": "In BTC/USD, the quote unit is…",
  "t_cec4db3659ff": "The leverage amount",
  "t_7388bb3d6363": "The first symbol is the base asset. The second is the unit used to price it.",
  "t_d2276d2120a8": "Market, limit & triggers",
  "t_a74bfc8c9c29": "Immediate or conditional?",
  "t_3a2bac0f5a93": "A market order seeks execution at available prices; it does not guarantee the price you saw. A limit order controls the permitted price but may remain unfilled. Stop triggers and TP orders depend on venue rules. PaperPit Enter now is a synthetic bid/ask reference fill; breakout mode waits for confirmation.",
  "t_13cf29c60ff9": "Which statement is correct?",
  "t_48eb6ecdb660": "A market order guarantees the displayed price",
  "t_78ae5b656732": "A limit order may never fill",
  "t_21376db14a7e": "A stop removes all possible loss",
  "t_8736e3dadf64": "Execution speed and price control are different. Slippage, gaps, and unavailable liquidity matter.",
  "t_8ee8501f1cb8": "Candles & trading friction",
  "t_21b26ef99ce9": "What does a wick show?",
  "t_50eba869c068": "A candle records open, high, low, and close over a period. The wick shows extremes, not the order in which price touched them. Spread, fees, slippage, and possible futures funding reduce net results. A resting limit can be a maker; a limit that fills immediately may be a taker.",
  "t_b22ceed8fca6": "A candle touches both TP and SL. The OHLC alone proves…",
  "t_afa5f30ec848": "TP happened first",
  "t_de5f6678835b": "SL happened first",
  "t_c4808be5783e": "Neither touch order",
  "t_042c4daa124d": "OHLC is a range summary. PaperPit marks ambiguous order as uncertain rather than inventing a win.",
  "t_ef3f71d527ef": "Risk is not margin",
  "t_e7eec8263d0f": "How much is 1% of $200?",
  "t_821950553cd3": "With a $200 paper balance, 1% planned risk is $2 and 2% is $4. These are conservative practice guidelines, not guaranteed maximum losses. Margin supports exposure; it is not automatically the amount lost at SL. In PaperPit, a $2 loss on $200 costs 5 HP.",
  "t_468ff1b76033": "On $200, a 1% planned risk budget is…",
  "t_4821ed7a12c9": "200 × 0.01 = 2. Account for fees and the possibility of worse execution.",
  "t_1723f4199a5a": "Size from the stop",
  "t_7d2e525698d2": "Why does stop distance matter?",
  "t_7d1852dbed6a": "Before costs: position exposure ≈ dollar risk ÷ fractional stop distance. Example: $2 risk and a 2% stop gives $100 exposure. Add costs and allowable exposure becomes smaller. A tighter stop is not automatically better; it must fit the setup and volatility.",
  "t_3574f96a9fd2": "Ignoring costs, $2 risk with a 2% stop gives exposure of…",
  "t_7ce76eb91a4c": "2 ÷ 0.02 = 100. PaperPit includes your round-trip cost allowance when sizing.",
  "t_5e3a602c6b22": "Exits, gaps & drawdown",
  "t_ed64f8bf11c7": "Can a stop promise a maximum loss?",
  "t_a8c2b7269f10": "Define entry, invalidation, TP, and size before entering. For a Long, SL is below entry and TP above; Short reverses this. Gaps and slippage can exceed the planned loss. Watch total exposure and drawdown from peak equity. Stop and review a deteriorating process; no fixed percentage guarantees safety.",
  "t_dfc85e11a177": "A stop-loss means…",
  "t_323c5a4cba8c": "No gap can hurt you",
  "t_358f924c40e7": "You can always move the stop farther away",
  "t_b3130d03d07c": "You have a planned exit, with execution uncertainty",
  "t_a429da4d75fd": "A stop is risk management, not insurance. PaperPit locks original exits for training discipline.",
  "t_a0729d621b2c": "Trend & moving averages",
  "t_717e981e3e93": "Observation or prediction?",
  "t_2714b133c7b7": "Higher highs and higher lows describe an uptrend; lower highs and lows describe a downtrend. A moving average summarizes historical prices and can lag. PaperPit uses closed hourly price, EMA20, and EMA50 alignment. The fading last candle is still forming.",
  "t_09f93b116413": "Price above two moving averages is…",
  "t_c5fe7281ebf4": "An observation that can still fail",
  "t_7229f175525a": "A guaranteed Long winner",
  "t_1676011a2912": "Proof all timeframes agree",
  "t_11a1da58b4c2": "Trend context is evidence, not a promise. Timeframe and confirmation matter.",
  "t_87388b4679e0": "Support & resistance",
  "t_5ac95acf9da4": "Can a level break?",
  "t_a994c0f59fd3": "Support and resistance are zones where prices previously reacted. They can break. PaperPit marks the lowest low and highest high of 20 closed hourly candles. ATR measures range-based volatility, not direction. A breakout plan requires its own later confirmation and retest.",
  "t_5e19149db365": "ATR mainly summarizes…",
  "t_5ebc95807569": "Guaranteed direction",
  "t_f0db4ad04e8b": "Volatility from price ranges",
  "t_8d896f6e2588": "The exchange funding fee",
  "t_52fec1540d26": "ATR measures ranges. It cannot tell you with certainty whether to Long or Short.",
  "t_29aa5fcabc2c": "DCA & research",
  "t_cb372c1628eb": "Is a strategy a guarantee?",
  "t_3e0c18a62750": "DCA buys a fixed amount on a schedule; it reduces the need to choose one entry time, but does not remove loss risk. A support/resistance swing is a conditional trading idea, not a guarantee. Research a coin’s purpose, supply, liquidity, and current primary sources. More indicators do not automatically improve decisions.",
  "t_793ed7845f69": "DCA means…",
  "t_8eacfa7dab95": "Buying only after a green candle",
  "t_d93a95e98c3b": "Using maximum leverage",
  "t_340fe7b95632": "Buying a fixed amount on a fixed schedule",
  "t_03d544a0790f": "A schedule defines DCA. The asset can still fall for a long time.",
  "t_fb3f3e220085": "Write the full story",
  "t_a3a26a2da3ee": "What belongs in a review?",
  "t_921f83b049ab": "Record pair, direction, entry, SL, TP, size, risk, reason, result in R, and an honest reflection on emotions and execution. Review both wins and losses. Net R = net P&L ÷ original planned dollar risk; fees belong in the result.",
  "t_cdade82141af": "A useful journal helps you…",
  "t_3cacbb3f6c8e": "Find patterns in decisions and mistakes",
  "t_082ec83fae39": "Predict the next candle with certainty",
  "t_9b7c4cdcadef": "Hide losing trades",
  "t_d2e2f221cafe": "A journal supports honest evaluation. It should retain losses and uncertain outcomes.",
  "t_0c5f357f62b1": "Paper first, no countdown",
  "t_1638c5aa5254": "Does a calendar prove readiness?",
  "t_ecab0f413081": "Use paper trading to test a repeatable process and realistic costs. The guide suggests weeks of practice; that duration is not evidence you are ready for live money. Small samples can look excellent by chance. Learning EXP and a good discipline score do not prove profitability.",
  "t_33b6358eaaf3": "Completing 30 practice days means…",
  "t_5f301ad27850": "You must switch to live trading",
  "t_ef7928e4f7ec": "You still need evidence and a personal risk decision",
  "t_bc86259dcaad": "Your next trade will win",
  "t_b77d26b08c4d": "Time, scores, and certificates are not proof of readiness or future returns.",
  "t_1e0bb8a5f707": "Review before increasing risk",
  "t_32bf3cc42b00": "What do you do after a streak?",
  "t_a6a4e4db322c": "Check whether the sample is large enough, whether risks changed, and whether the original rules were followed. Do not increase size just because you won recently. A review can lead to less trading. In PaperPit, study and reviews earn progress without requiring new positions.",
  "t_47e82c8f325e": "After three wins, the best conclusion is…",
  "t_acab3751bfc0": "Double every future risk budget",
  "t_2dd5671985c5": "You cannot lose now",
  "t_b04780daaed2": "The sample is too small to justify certainty",
  "t_5653539d9dbe": "A short streak can be noise. Keep the process separate from excitement.",
  "t_447e9829e751": "Invalid study history.",
  "t_228f65d8663b": "Invalid study attempt.",
  "t_93f47d653f43": "Conflicting study attempt.",
  "t_65c7ffa0bf5f": "Check entry, SL, TP, risk, leverage and cost values.",
  "t_39be1a0b429e": "One mission at a time. Finish or cancel your current mission first.",
  "t_6faa7a9653e3": "Unsupported entry mode.",
  "t_21d974329ceb": "Market quote expired. Refresh and review the entry again.",
  "t_57875f5ad1b1": "Not enough paper balance for this margin. Reduce risk or review leverage.",
  "t_4c23e534982f": "Estimated costs exceed the target reward.",
  "t_08500a38d4af": "Insufficient HP for the planned stop-loss damage. Reduce the risk.",
  "t_735e2c97bc74": "Explain your trigger and invalidation in at least 10 characters.",
  "t_840d2885c6db": "Unsupported coin.",
  "t_d2e12c898d76": "Plan expiry must be within the next 24 hours.",
  "t_e477528a4ac1": "Plan locked. Risk and exit levels are immutable.",
  "t_7fea6c93b76e": "Kraken spot bid/ask snapshot",
  "t_83e7a9ba0bc9": "Paper market entry opened immediately at reference ",
  "t_d5f854d8c74b": [
    "",
    " · exit ",
    " · net ",
    ""
  ],
  "t_3daa00200a98": " No win XP; conservative settlement required.",
  "t_11f902b5413b": "Missing pre-expiry history: entry could not be verified.",
  "t_8a1dc54771c2": "Unfilled plan expired. No EXP or HP change.",
  "t_e8692bf11a92": "Missing minute history: cannot reconstruct entry/exit order.",
  "t_55cdb7fb4964": "Gap in market candles.",
  "t_7c64582c76fb": "Invalid candle data.",
  "t_bb7c5f50521c": "Hourly breakout confirmed. Waiting for a later holding retest.",
  "t_d863c62655c8": "Retest entry and stop share a minute; order is unknown.",
  "t_35ed103871b5": "Invalidation touched before any confirmed entry. Plan cancelled.",
  "t_075f340a74ca": "Limit entry touched; paper position opened.",
  "t_500d82cefed6": "Retest held at minute close; paper position opened.",
  "t_13a53b65a41f": "Opening-minute exit touch may predate the immediate entry; timing cannot be verified.",
  "t_6567873af796": "Entry and an exit share the same minute; event order is unknown.",
  "t_b3dfc19203c4": "TP and SL share a candle; first touch cannot be determined.",
  "t_668f14de3cb3": "This mission does not need settlement.",
  "t_f1217b79a1fe": "Unverified entry cancelled without result, EXP or HP change.",
  "t_ce2ee7846eb1": "Only unfilled plans can be cancelled.",
  "t_c5bc9aabf9b8": "Unfilled plan cancelled by learner. No EXP or HP change.",
  "t_a2dc60e939fb": "Write at least 20 characters reviewing a closed mission.",
  "t_838a3be91185": "Review already recorded.",
  "t_832dfa187311": "Trade anytime. Timing insights need 60 verified completed trades across at least 20 PH dates.",
  "t_b82d214b3786": "Descriptive history only. No prediction or time lock.",
  "t_e6fedacf84b3": "Need at least 15 trades in each of two different 4-hour PH windows before comparing.",
  "t_0e74b87df5a9": "Invalid training backup.",
  "t_7c7bc1f82ca4": "Invalid trade in backup.",
  "t_46caf70478ba": "Invalid entry mode.",
  "t_1d477b176996": "Invalid immediate entry record.",
  "t_5bcbfb8c5161": "Invalid event log.",
  "t_d9ea3af33a02": "Invalid review.",
  "t_623245ff8e11": "Invalid active entry.",
  "t_4da4250cc4ff": "Invalid closed result.",
  "t_61ed3cc90eff": "Result does not match locked quantities and costs.",
  "t_2f96e2466d86": "Backup contains multiple active missions.",
  "t_c589ab4a6788": "Invalid lessons.",
  "t_ab125ca96d97": "Invalid guide progress.",
  "t_63753c583bf2": "Invalid cosmetic.",
  "t_dc597a704f3d": "Waiting for market history.",
  "t_7f450899355a": "Training storage is unavailable or damaged. New missions are locked to protect your record. Recover your original backup; progress will not be silently reset.",
  "t_4aa5c9c71e63": "Storage is unavailable. Missions are locked.",
  "t_5ab044b0d172": "Training record changed unexpectedly. New missions locked.",
  "t_9c06041b8e81": "Trading Ground",
  "t_a0161a9b28d2": "Paper arena",
  "t_ca7373ecab55": "Replay lab",
  "t_9f7e1a8960c4": "Skill tree",
  "t_ce8c06aada25": "Battle journal",
  "t_51b8cc2ac5f5": "Market research",
  "t_6c28b4a01567": "Save & settings",
  "t_77dd55e07fb0": "Beginner trader",
  "t_f18ca0c771f4": "Disciplined trader",
  "t_7ce2bddbf827": [
    "",
    " · Level ",
    ""
  ],
  "t_71f53e2ae713": [
    "",
    " / 100 EXP · ",
    " total"
  ],
  "t_6d394c813a4f": " / 100 HP",
  "t_327ff216b56a": [
    "Next recovery in ",
    " · ",
    " damage event(s)"
  ],
  "t_ba8df2fc6758": "Full health · every damage recovers after 72 hours",
  "t_ce32b5706c34": [
    "",
    " / 5 lessons complete →"
  ],
  "t_666d7354098d": "VERIFIED MISSIONS",
  "t_f2972563a4bf": "Uncertain results excluded",
  "t_2212e42a8a35": "NET PAPER P&L",
  "t_29e8edea4169": "After configured cost estimates",
  "t_07762429e27a": "WIN RATE",
  "t_cd3924d1cc01": "Observed results, not a prediction",
  "t_3e4c77bc90aa": " / 100",
  "t_1875dd29bba3": "Documented habits · see Discipline",
  "t_d37b09570180": [
    "<div class=\"metric\"><small>",
    "</small><strong>",
    "</strong><p>",
    "</p></div>"
  ],
  "t_24c1d34c6a65": "HISTORICAL PATTERN",
  "t_f3ca3ec4cd31": "COLLECTING DATA",
  "t_74adf6a7ddec": [
    "In your history, ",
    ":00–",
    ":00 PHT has the highest average net R (",
    "R over ",
    " trades). Descriptive only; this does not predict future returns. You can still trade anytime."
  ],
  "t_205eabbbb1c8": [
    "",
    " Current sample: ",
    " trades across ",
    " PH dates."
  ],
  "t_bc2905382407": "Health depleted. You can still learn and review while each loss recovers after 72 hours.",
  "t_dd36a87e418f": "May mission ka na. Follow the locked plan, then review the outcome before opening another.",
  "t_4426b4e87fe1": "Hindi mo kailangang mag-trade palagi. A good plan includes knowing when to wait.",
  "t_f0c7fd23da2e": "Storage locked",
  "t_c644f508ade0": "Saved on this browser",
  "t_57b71450d1a9": "Market source unavailable",
  "t_2437decb7183": ", ",
  "t_ad7d987afe07": "No market candles",
  "t_4ea8bf1f919e": "Invalid candle data",
  "t_f56df0504e4a": "Source candles are stale",
  "t_baa4dbdf3256": [
    "<button class=\"coin-card ",
    "\" data-coin=\"",
    "\" aria-pressed=\"",
    "\"><span class=\"coin-icon\">",
    "</span><b>",
    "</b><small>",
    " / USD · SPOT REFERENCE</small><strong>",
    "</strong><div class=\"status-text\">",
    "</div></button>"
  ],
  "t_3cb6cbf09533": "Feed unavailable",
  "t_699884a76c32": "Stale — refresh",
  "t_fb9578ec4c7d": [
    "<line x1=\"0\" x2=\"740\" y1=\"",
    "\" y2=\"",
    "\" stroke=\"#344153\" stroke-dasharray=\"3 5\"/><text x=\"750\" y=\"",
    "\" fill=\"#9aa9bd\" font-size=\"10\">",
    "</text>"
  ],
  "t_dd21c132dece": [
    "<line x1=\"",
    "\" x2=\"",
    "\" y1=\"",
    "\" y2=\"",
    "\" stroke=\"",
    "\"/><rect x=\"",
    "\" y=\"",
    "\" width=\"",
    "\" height=\"",
    "\" fill=\"",
    "\"/>"
  ],
  "t_1c163aa479b3": [
    "<line x1=\"0\" x2=\"740\" y1=\"",
    "\" y2=\"",
    "\" stroke=\"",
    "\" stroke-dasharray=\"7 5\"/><text x=\"7\" y=\"",
    "\" fill=\"",
    "\" font-size=\"10\">",
    "</text>"
  ],
  "t_f2b9d05266b8": [
    "<text x=\"",
    "\" y=\"250\" fill=\"#9aa9bd\" font-size=\"9\">",
    "</text>"
  ],
  "t_b0685c64f99e": " · ",
  "t_cfdb01ab229a": "<p class=\"muted\">",
  "t_beb3d3f67a6a": "Fetching current candles…",
  "t_1270752b8591": "STALE / WAIT",
  "t_77efea5cb68c": [
    "<div class=\"analysis-values\"><div><small>Support · 20 bars</small><strong>",
    "</strong></div><div><small>Resistance · 20 bars</small><strong>",
    "</strong></div><div><small>Volatility · ATR</small><strong>",
    "</strong></div></div><p class=\"analysis-summary\">",
    "</p>"
  ],
  "t_aaa584fbb467": "Price > EMA20 > EMA50: upward trend alignment. Long continuation ang scenario.",
  "t_dbb78155e12e": "Price < EMA20 < EMA50: downward trend alignment. Short continuation ang scenario.",
  "t_ad083e61fd8d": "Hindi aligned ang price at moving averages. WAIT muna; long at short breakout scenarios are alternatives, not simultaneous trades.",
  "t_a152508c5043": [
    "Kraken spot · 1-hour chart · fetched ",
    " PHT. Last candle still forming. Swipe chart on phone."
  ],
  "t_feaab4778e3b": [
    "<span class=\"eyebrow\">WAIT FOR CONFIRMATION</span><h3>",
    " + retest</h3><div class=\"level-grid\"><div><small>Planned entry</small><b>",
    "</b></div><div><small>Stop-loss</small><b class=\"sl\">",
    "</b></div><div><small>Full exit · TP2</small><b>",
    "</b></div></div><details><summary>Explain trigger, TP1 & expiry</summary><p>Wait for a future hourly close ",
    " ",
    " and a later 1-minute retest touching entry and closing on the holding side. TP1 reference: ",
    "; simulator exits fully at TP2. Cancel before entry if SL is touched. Unfilled snapshot expires ",
    " PHT. Refresh replaces unsaved suggestions.</p></details><button class=\"primary\" ",
    ">Use ",
    " plan →</button>"
  ],
  "t_a23fda10b029": "↗ Long breakout",
  "t_3477b3665865": "↘ Short breakdown",
  "t_5ccaa27d7ef8": "Refresh the suggestion first.",
  "t_c208081ed596": [
    "",
    " ",
    ": wait for an hourly close beyond ",
    ", then a holding retest. Invalid if ",
    " is touched before entry. Full exit at TP2 ",
    "."
  ],
  "t_a3043bdcef6a": "Suggested plan loaded. Review risk and checklist before locking.",
  "t_d5fb7d4c9e7f": " error",
  "t_ebc7bedd9774": [
    "If SL fills at the planned price:<br><strong>",
    " estimated net loss · −",
    " HP</strong><br>Exposure ",
    " · margin ",
    "<br>Estimated full TP net ",
    " · ",
    " reward/risk<br><small>",
    "",
    "",
    "Gaps can increase loss; funding/liquidation not modeled.</small>"
  ],
  "t_796b08bc6020": "Margin below Jupiter’s $10 collateral minimum. ",
  "t_9d4724a750ec": "Insufficient paper balance. ",
  "t_7d2627cb89a4": "Not enough HP for this risk. ",
  "t_2eb534e5d329": "Finish your current mission first",
  "t_f3bbcf9eebc6": "Lock paper mission →",
  "t_023b219a13fa": [
    "<div class=\"mission-track\">",
    "</div>"
  ],
  "t_23b0d1c83ef6": "Plan locked",
  "t_2a1c94ac9118": "Entry pending",
  "t_5cb5245cabd8": "Position active",
  "t_f5cf63d44bd7": "Result / review",
  "t_e885013c2c84": [
    "<span class=\"",
    "\">",
    "</span>"
  ],
  "t_52a0598da886": "<h3>No active mission</h3><p class=\"muted\">Choose a setup above. You can trade at any hour; one mission at a time.</p>",
  "t_d337dfaf1e9c": [
    "<div class=\"mission-header\"><div><h3>",
    " · ",
    "</h3><span class=\"tag\">",
    "</span></div><div><span class=\"eyebrow\">",
    "</span><b class=\"mission-price\">",
    "</b></div></div>",
    "<div class=\"level-grid\"><div><small>Entry</small><b>",
    "</b></div><div><small>SL</small><b class=\"sl\">",
    "</b></div><div><small>TP</small><b>",
    "</b></div></div><p class=\"caption\">",
    " · ",
    ". Closed 1-minute candles determine events; no fabricated tick-by-tick path.</p><p class=\"caption\">",
    " Active positions keep SL/TP until settled. Checks pause while closed; available history is reconciled on return.</p><div class=\"actions\"><button class=\"ghost\" data-action=\"check\">↻ Check now</button>",
    "",
    "</div><div class=\"events\">",
    "</div>"
  ],
  "t_ccea9f9369c1": "PLANNED RISK",
  "t_19ab530f5e39": "INDICATIVE NET P&L · HOURLY FEED",
  "t_3698d75da14d": "Checked ",
  "t_4175b645beb2": " PHT",
  "t_c775b15abdb6": "Not yet checked",
  "t_80c542ac594a": "Immediate entry · ",
  "t_ba9bb03ef863": "Unfilled expiry ",
  "t_f79c774f1832": " PHT.",
  "t_4ba3bd8d09c1": "<button class=\"ghost\" data-action=\"cancel\">Cancel unfilled plan</button>",
  "t_e513357a0ca8": "<button class=\"primary\" data-action=\"settle\">Settle conservatively</button>",
  "t_785c6452fa27": [
    "<p>",
    "<small>",
    " PHT</small></p>"
  ],
  "t_e659d5e7c1e2": "Unfilled mission cancelled. No EXP or HP change.",
  "t_a5832688b483": "Resolve uncertain result as an SL loss at the original stop? Conservative simulated accounting, not a verified fill. No win bonus.",
  "t_97dcece12b61": "Entry is unverified. Cancel without P&L result or EXP?",
  "t_ed4cfaa64f59": "Uncertain outcome settled conservatively.",
  "t_a549c79e4ea5": "History checked successfully",
  "t_3c3326b9c6e9": "Check paused: ",
  "t_1993ad706a07": "<div class=\"empty\">Your first documented mission starts in the paper arena.</div>",
  "t_0287f444eb41": [
    "<div class=\"mission-header\"><h3>",
    " · ",
    " <span class=\"tag\">",
    "</span></h3><b class=\"pnl\">",
    "</b></div><p>",
    " PHT · entry ",
    " · SL ",
    " · TP ",
    "</p><p>",
    "</p>",
    "<details><summary>Battle replay · original plan & events</summary><p>Position ",
    " ",
    " · ",
    "× · risk ",
    " · costs ",
    "% · balance at entry ",
    "</p><div class=\"events\">",
    "</div></details>"
  ],
  "t_7be3cf48b6b4": [
    "<p>",
    " Net ",
    " · ",
    " HP damage · ",
    "+15 planning EXP",
    "</p>"
  ],
  "t_e878d2762bd6": "Conservative / uncertain result, excluded from performance and timing comparisons.",
  "t_c1754e391016": "Verified candle-based result.",
  "t_9792712a1fd1": "+50 win EXP · ",
  "t_8da3728eee69": " · +15 review EXP",
  "t_e61beed99cb6": "Review ",
  "t_9ddf5e4dd1d9": " mission",
  "t_9f77ffbd5332": "What happened? What did you learn? What will you keep or change? (20+ characters)",
  "t_e7c9608f164d": "Save review · +15 EXP",
  "t_281439363889": "Review saved. +15 EXP.",
  "t_f2ded6c0a65a": "Your review: ",
  "t_de3c13b53705": [
    "<p>",
    " · ",
    " · entry ",
    " · ",
    "</p>"
  ],
  "t_d0f26c9c8a48": "No recorded result",
  "t_0387f93909bd": "<p class=\"caption\">No legacy plans found on this browser.</p>",
  "t_f14a2f666f01": "Current quote unavailable. No paper entry was opened.",
  "t_48000ddf5732": "Invalid or delayed bid/ask quote. Try again.",
  "t_31938f1136c4": "Immediate paper entry uses a fresh buy ask / sell bid. Confirm the refreshed risk before opening.",
  "t_bbf931d7bedc": "Wait for a future hourly close beyond entry, followed by a later holding retest.",
  "t_7d4057ae1720": "A limit plan waits for a future touch of your chosen price.",
  "t_d6f2d0802959": "Review immediate paper entry →",
  "t_7e068c96a0fa": "Refresh chart data before preparing an entry.",
  "t_b0edd5bfee1c": "Coin changed. Prepare the new coin again.",
  "t_f70942b31cfe": "ATR levels are invalid for this price.",
  "t_644ae74f0da1": [
    "",
    " ",
    ": immediate paper reference entry. Review the ",
    " hourly context; invalidate at the original SL. No breakout confirmation is required for this custom entry."
  ],
  "t_d785512b393e": "Fresh reference loaded. Review SL, TP, risk and checklist; then confirm separately.",
  "t_e529c3743c86": "Resolve the save issue before opening a mission.",
  "t_95d2a6ad7cb8": "Finish your current mission first.",
  "t_33a1c89b093a": "Review available margin, HP and target reward.",
  "t_ccce56cc1e64": "Explain your entry and invalidation.",
  "t_afed2c118acd": [
    "<div class=\"level-grid\"><div><small>Paper reference fill</small><b>",
    "</b></div><div><small>Locked SL</small><b class=\"sl\">",
    "</b></div><div><small>Full TP</small><b>",
    "</b></div></div><p>Estimated net loss at SL: <strong>",
    " · −",
    " HP</strong></p><p>Margin ",
    " · exposure ",
    "<br>Estimated net TP ",
    " · ",
    " reward/risk</p><p class=\"caption\">Fresh Kraken spot ",
    " · ",
    " PHT. Futures prices and real fills can differ. Your original SL/TP have not moved; sizing was recalculated for this entry.</p>"
  ],
  "t_3651ee9158e7": "Refresh current market data before starting a mission.",
  "t_61182c508958": "Complete every pre-trade check.",
  "t_1884c4a1b77c": "Limit entry must be at/below current reference for Long, or at/above for Short.",
  "t_5fe17544f947": "Plan locked. Waiting for your entry conditions.",
  "t_b6e908c8d7ea": "Quote refreshed. Review the updated price and risk, then confirm again.",
  "t_23e6b67135a8": "Paper position active. No real order was placed.",
  "t_0d5d56d179ff": "Waiting for valid chart data. No analysis is invented.",
  "t_66784396e6a1": "<rect width=\"840\" height=\"280\" fill=\"#101925\"/>",
  "t_41c7c99568cd": [
    "<line x1=\"10\" x2=\"735\" y1=\"",
    "\" y2=\"",
    "\" stroke=\"#344153\" stroke-dasharray=\"3 5\"/><text x=\"743\" y=\"",
    "\" fill=\"#aabbd0\" font-size=\"10\">",
    "</text>"
  ],
  "t_32652af05f28": "6 4",
  "t_1ed56f1152ba": [
    "<line x1=\"10\" x2=\"735\" y1=\"",
    "\" y2=\"",
    "\" stroke=\"",
    "\" stroke-dasharray=\"",
    "\"/><text x=\"15\" y=\"",
    "\" fill=\"",
    "\" font-size=\"10\">",
    " ",
    "</text>"
  ],
  "t_e838b2ab3d19": [
    "<rect x=\"10\" y=\"",
    "\" width=\"725\" height=\"",
    "\" fill=\"",
    "\" opacity=\".07\"/>"
  ],
  "t_29c1192a0944": [
    "<g opacity=\"",
    "\"><line x1=\"",
    "\" x2=\"",
    "\" y1=\"",
    "\" y2=\"",
    "\" stroke=\"",
    "\"/><rect x=\"",
    "\" y=\"",
    "\" width=\"",
    "\" height=\"",
    "\" fill=\"",
    "\"/></g>"
  ],
  "t_654e0aaee80e": " ",
  "t_3be91f9e5896": [
    "<polyline points=\"",
    "\" fill=\"none\" stroke=\"",
    "\" stroke-width=\"1.8\"/>"
  ],
  "t_144a46ecb1ae": [
    "<text x=\"",
    "\" y=\"248\" fill=\"#9aa9bd\" font-size=\"9\">",
    "</text>"
  ],
  "t_55b2fe2f517e": "<text x=\"10\" y=\"272\" fill=\"#f1cc86\" font-size=\"10\">1H · EMA20 gold / EMA50 purple · last candle forming · PHT</text><g id=\"chartCrosshair\"></g>",
  "t_b48156cd303c": "0 0 840 280",
  "t_36a3a91df3d3": [
    "<h4>① Follow the gold and purple lines</h4><p>Last closed price: <b>",
    "</b>. EMA20 (gold): <b>",
    "</b>; EMA50 (purple): <b>",
    "</b>. ",
    "</p><p>Moving averages summarize past prices and can lag. The faded last candle is still forming; it does not confirm the trend.</p>"
  ],
  "t_0178b9afe3a0": "Price > EMA20 > EMA50: upward alignment.",
  "t_0ddb5987def2": "Price < EMA20 < EMA50: downward alignment.",
  "t_27b497b89f27": "These three are not aligned: the trend rule says mixed / ranging.",
  "t_46efa04c23c9": [
    "<h4>② Find the recent price boundaries</h4><p>Support <b>",
    "</b> is the lowest low of the last 20 closed hourly candles. Resistance <b>",
    "</b> is their highest high. Dashed cyan and pink lines mark them.</p><p>A touch does not prove a reversal. Breakout plans wait for a later close and retest; an immediate entry skips that confirmation.</p>"
  ],
  "t_fc0a3b3b852e": [
    "<h4>③ ",
    "</h4><p>Gold entry <b>",
    "</b>, red SL <b>",
    "</b>, green TP <b>",
    "</b>. Red shading is the price distance at risk; green is the target distance.</p><p>The shading shows price distances, not success probability. Estimated net reward/risk: <b>",
    "R</b> after your chosen costs. SL gaps can increase loss.</p>"
  ],
  "t_25146109f64f": "Follow your locked mission",
  "t_c91ead40654b": "Read your risk map before entering",
  "t_8ff52e12d18c": "<h4>③ Build a plan to reveal its risk map</h4><p>Load a suggested plan or prepare an immediate Long/Short. A valid entry, SL and TP for this coin will appear directly on the chart.</p>",
  "t_8531ce5ce766": "<p class=\"notice-text\">Chart snapshot is stale. Refresh before making a new plan.</p>",
  "t_e14ee9a436ad": [
    "Act as a patient Taglish paper-trading tutor. Analyze my attached annotated chart visually and cross-check against the supplied numbers. This is educational practice, not a request for a guaranteed signal.\n",
    "/USD, Kraken SPOT reference, 1-hour candles. Snapshot fetched ",
    "; latest completed candle ends ",
    ". Last candle is forming. ",
    "\nClosed price ",
    "; EMA20 ",
    "; EMA50 ",
    "; ATR14 ",
    "; support20 ",
    "; resistance20 ",
    "; rule-based trend ",
    ".\n",
    "\nExplain: 1) observable trend and uncertainty; 2) support/resistance with visual references; 3) Long, Short and Wait scenarios with clear invalidation; 4) entry vs confirmation, SL, TP and net reward/risk; 5) one short lesson and a comprehension question. Identify numbers you cannot read; do not invent candles, probabilities, news, backtests or order-flow data. No automatic execution. If discussing news, verify separately with current web sources and timestamps. The chart cannot predict a guaranteed winner."
  ],
  "t_7321b0eb40d5": "SNAPSHOT STALE.",
  "t_4add7741e3c7": "Data is a snapshot, not streaming ticks.",
  "t_2d1b92484f41": [
    "My ",
    " ",
    " plan: mode ",
    ", entry ",
    ", SL ",
    ", TP ",
    ", estimated net risk $",
    ", chosen round-trip costs ",
    "%, leverage ",
    "x. These are simulated levels, not a verified exchange fill."
  ],
  "t_4deef05c88fe": "locked paper",
  "t_9cfd3e6dd7f5": "No draft trade is selected.",
  "t_a81a00fb4c6b": [
    "",
    " PHT · O ",
    " · H ",
    " · L ",
    " · C ",
    "",
    ""
  ],
  "t_53b9c2904a11": " · forming, not confirmed",
  "t_960afc8ca1e8": [
    "<line x1=\"",
    "\" x2=\"",
    "\" y1=\"15\" y2=\"225\" stroke=\"#e6c78e\" stroke-dasharray=\"3 3\"/>"
  ],
  "t_8d89e827bf2a": "Prompt copied. Attach the downloaded chart in ChatGPT.",
  "t_9be41c79ff1a": "Select and copy the review prompt manually.",
  "t_f27d88d84b0a": "Load valid market data first.",
  "t_3e9743cf3b3a": "Chart image could not be created.",
  "t_b24685d24134": "bold 26px sans-serif",
  "t_f4eb80b5eac4": [
    "PaperPit · ",
    "/USD · KRAKEN SPOT · 1H"
  ],
  "t_18b5f582b677": "20px sans-serif",
  "t_71ec09372437": [
    "Snapshot ",
    " · last candle forming · paper training"
  ],
  "t_0c92828c4c9f": "Rule-based overlays · not an AI prediction · attach the copied review prompt for exact values",
  "t_0a863a8b19aa": "PNG export unavailable.",
  "t_bd89133097fb": "Annotated chart downloaded.",
  "t_528d32cd0b01": "Risk is your health budget",
  "t_428bbb9d19fa": "Collateral is money assigned to the position. Risk is the estimated loss at SL, including chosen costs. A $2 net loss on $200 is 1%, or 5 HP damage. Leverage does not directly determine the loss.",
  "t_db06bab5d077": "$2 loss on a $200 account costs…",
  "t_f192cd1d95d2": "5 HP",
  "t_8197abc12ea9": "2 HP",
  "t_d89687bb00dc": "50 HP",
  "t_fb614b344e41": "An entry is a condition, not a wish",
  "t_36028165095a": "A suggested setup is not an instruction to enter now. Breakout mode waits for an hourly close beyond the trigger and a later holding minute retest. Limit mode waits for the exact level to be touched. Enter now instead simulates an immediate fresh bid/ask reference fill after you confirm the risk; it does not wait for a breakout or retest.",
  "t_f0c75dc09bb2": "A bullish headline alone means…",
  "t_778b4f02387c": "Enter immediately",
  "t_bb167f429136": "Check the chart trigger first",
  "t_19f57ce41dcc": "Increase leverage",
  "t_0530e8865798": "Set your exits before the mission",
  "t_88ae45024311": "For a long, SL is below entry and TP is above; for a short it is the reverse. Once locked, the original plan is immutable. This version closes the whole position at TP2; TP1 is a reference only.",
  "t_a7c5f9bfc2d8": "When TP and SL are in the same minute…",
  "t_12f2f04d5a9b": "Assume TP first",
  "t_14a905d54cc0": "Assume the prettier result",
  "t_253c2eb26488": "Mark the order uncertain",
  "t_4396598d66a1": "Recovery is part of training",
  "t_3bf57166aa65": "Each loss damage returns after 72 hours from that result. A win grants EXP when profitable after costs, but never heals HP. When HP is zero or cannot cover the next planned risk, learn and review instead.",
  "t_d6f3d8ab2da3": "Does a winning trade heal HP?",
  "t_beb4c00b6f4d": "Measure decisions, not lucky streaks",
  "t_db155b6da1f8": "Discipline tracks documented plans, planned risk up to 2%, cost allowance, post-loss risk consistency and reviews. See the Discipline tab for the full formula. Profit, win rate, discipline and rank are shown separately. Trade at any hour; timing comparisons only appear after 60 verified trades on at least 20 PH dates with enough samples per window.",
  "t_e079fb4bdc36": "A historical best trading time is…",
  "t_190eae5057d1": "A guaranteed profitable schedule",
  "t_742534d0698c": "A pattern to investigate, not a prediction",
  "t_69a9cc581d4c": [
    "<article class=\"lesson-card ",
    "\"><span class=\"eyebrow\">SKILL ",
    " · ",
    "</span><h3>",
    "</h3><p>",
    "</p>",
    "</article>"
  ],
  "t_2aabb43f795d": "COMPLETE ✓",
  "t_7704bfd46b0a": "+10 EXP",
  "t_0ab443c2e567": "<span class=\"tag\">KNOWLEDGE CHECK PASSED</span>",
  "t_63eabb9f742a": [
    "<label>",
    "<select id=\"lesson-",
    "\"><option value=\"\">Choose an answer</option>",
    "</select></label><button data-lesson=\"",
    "\" class=\"ghost\">Check my answer →</button>"
  ],
  "t_1351aa0b2310": [
    "<option value=\"",
    "\">",
    "</option>"
  ],
  "t_314b2af9a16a": "Not quite. Read the explanation and try again.",
  "t_01fdde855627": "Knowledge check complete. +10 EXP.",
  "t_68609e581fb1": "◈ Moon crest",
  "t_6ebcc28d2e22": "♧ Leaf crest",
  "t_73f7c65539a1": "✧ Star crest",
  "t_0354a834ec25": [
    "<button class=\"",
    "\" data-skin=\"",
    "\" ",
    ">",
    " ",
    "</button>"
  ],
  "t_e3cb4e0a4ece": "· ",
  "t_5363b999c849": " EXP",
  "t_e8ce0e8e1359": "The price or condition at which the simulated position opens.",
  "t_6712eb43097b": "Your planned exit when the setup is wrong. Exact execution is not guaranteed.",
  "t_9824ae15d3cd": "The planned price to close for profit; costs can reduce the net result.",
  "t_c0200ca081d8": "Funds allocated to support the position, not automatically the amount you will lose.",
  "t_0fadde4f6e54": "Exposure divided by margin. It does not replace position sizing.",
  "t_bb64d905a9f1": "Net result divided by the original risk budget. −1R is one risk budget lost.",
  "t_79fdb9383db1": "A volatility measure from candle ranges; it does not predict direction.",
  "t_65264a094d6b": "Missing or ambiguous market data makes the event order unknowable.",
  "t_33061cf44583": [
    "<details><summary>",
    "</summary><p>",
    "</p></details>"
  ],
  "t_3ffcc4a20d38": "Welcome to the training grounds",
  "t_efec27e4c0fa": "This is paper trading only. Start with the Risk lesson. Your progress, balance and HP are saved on this browser.",
  "t_e003fc9de601": "Read the mission briefing",
  "t_c0940ac236dc": "Open Paper arena and select a coin. Read why the setup is bullish, bearish or waiting. A suggestion has not entered the market yet.",
  "t_5fd1ac44acce": "Choose your loadout",
  "t_e56c49772c44": "Use a suggested plan or enter your own. Check entry, SL, TP, estimated dollar loss and HP damage. Complete all three checks before locking.",
  "t_500eb57a1d84": "Let the market decide",
  "t_9ce6f822674f": "One mission at a time. The simulator watches closed minute candles. Missing history or ambiguous order gets flagged, never invented as a win.",
  "t_9c7ba70b6ab3": "Review, then level up",
  "t_a4726497551c": "After a result, write a review in Battle journal. HP recovers after 72 hours. Trade anytime; future timing insights come only from enough of your own verified history.",
  "t_6df56b21cf83": "<div class=\"guide-dots\">",
  "t_42be645aba94": [
    "<i class=\"",
    "\"></i>"
  ],
  "t_8bd214cac50b": "Go to first lesson →",
  "t_084d932cd365": "Next step →",
  "t_ddb1ddc7f485": "Not enough historical bars",
  "t_dbf70fb34325": [
    "<h3>",
    " · hidden-future exercise</h3><p class=\"caption\">Visible through ",
    " PHT. ",
    " / ",
    " future hourly bars revealed. No rewards or health effects.</p><svg class=\"replay-plot\" id=\"replayChart\" viewBox=\"0 0 840 260\" role=\"img\" aria-label=\"Historical replay chart\"></svg>",
    ""
  ],
  "t_68c7942f5f17": [
    "<p>Choose your thesis before seeing the future. Entry is simulated at the next revealed candle open; gap risk can change the fill. SL is 1.5 ATR and TP is 3 ATR from the current visible close.</p><div class=\"replay-controls\"><button class=\"primary\" id=\"replayLong\">Practice long</button><button class=\"ghost\" id=\"replayShort\">Practice short</button></div>"
  ],
  "t_da76f60dc246": [
    "<p class=\"notice-text\">",
    " · reference entry ",
    " · SL ",
    " · TP ",
    " · ",
    "</p><p>",
    "</p><button class=\"primary\" id=\"revealNext\" ",
    ">Reveal next hourly candle →</button>"
  ],
  "t_df96fc25c5ee": "simulated fill ",
  "t_abbca43bdfba": "awaiting next open",
  "t_c10348d1e046": "Plan locked. Reveal the next candle to see what happens.",
  "t_ed5cae1bac76": "Opening gap skipped the planned range. No simulated entry.",
  "t_1e1f103af7b2": "Uncertain: TP and SL are in one hourly candle. No assumed winner.",
  "t_4daa953dd19a": [
    "",
    " reached in historical exercise. Price return ",
    "% before costs. Replay only; no live performance credit."
  ],
  "t_ff7b3a10e961": "Exercise ended without an exit. An unfinished position is not a win.",
  "t_49245c2db5d8": "Could not export a valid training record: ",
  "t_f440a1f5b44c": "Backup is too large.",
  "t_a76d4a96dd81": "Starting balances differ; import refused.",
  "t_816164b56739": "Conflicting mission versions. Import refused to avoid overwriting results.",
  "t_a1db39914b85": "Missing records merged. Existing losses and timers retained.",
  "t_54a4b5a6ef6a": "Import refused: ",
  "t_4805ed562ba1": "Kraken spot, not futures execution venue",
  "t_38703ea4c5dd": "Act as my beginner-friendly crypto research coach. Use CURRENT WEB SEARCH and cite original source links with publication/event times in Asia/Manila. Explain in Taglish. Separate facts from market-impact hypotheses. Check snapshot age; ask for fresh prices if stale. Assess the conditional setup and reasons to WAIT; no promised wins. I can practice at any hour. Do not infer best trading hours without adequate personal trade history. Paper trading only.\n\n",
  "t_3fe69cf54c6e": "Copied. Paste into ChatGPT and ask for current web search.",
  "t_3423e69d4f05": "Research prompt to copy",
  "t_ab4c7b37d287": [
    "Next recovery in ",
    ""
  ],
  "t_ffb8e89d06c9": "Full health · damage recovers after 72 hours",
  "t_93bcb7ea8040": "LESSONS LEARNED",
  "t_b586d375d8ce": "REVIEWS DUE",
  "t_7f21ffcb3630": "STUDY DAYS · PHT",
  "t_36c5aa5f4dd7": "LEARNING EXP",
  "t_620ff78476bc": [
    "<div><small>",
    "</small><b>",
    "</b></div>"
  ],
  "t_82046889d2b2": [
    "",
    " / 18 lessons learned"
  ],
  "t_520ceba62841": [
    "",
    " short review",
    " ready"
  ],
  "t_64fb79795803": "Reviews: 1, 3 and 7 days · missed answers: 10 minutes",
  "t_351ed0d94250": "Continue learning →",
  "t_a1d922b7416b": "Practice what you learned →",
  "t_90571a4bd2ca": [
    "<article class=\"study-unit\"><div class=\"unit-heading\"><span class=\"unit-icon\" aria-hidden=\"true\">",
    "</span><div><span class=\"eyebrow\">UNIT ",
    " · ",
    " / ",
    " LEARNED</span><h3>",
    "</h3></div></div><p>",
    "</p><div class=\"unit-lessons\">",
    "</div><p class=\"unit-check\"><b>Checkpoint:</b> ",
    "</p></article>"
  ],
  "t_707212898059": [
    "<button type=\"button\" class=\"lesson-node ",
    " ",
    "\" data-study=\"",
    "\"><span class=\"lesson-orb\" aria-hidden=\"true\">",
    "</span><span><b>",
    "</b><small>",
    "</small></span><span aria-hidden=\"true\">→</span></button>"
  ],
  "t_fd2b1d238f5f": "Review ready",
  "t_3558053f2f93": "Learned · practice anytime",
  "t_14bf0b167e32": "YOUR NEXT STEP · +10 EXP",
  "t_196327f445f9": "2-minute lesson · +10 EXP",
  "t_569c1792902d": "A little practice, well done.",
  "t_f7345a6404be": "SESSION COMPLETE",
  "t_bdf5d59d2e9d": "<p>Your saved learning progress stays with your training record. Reviews help you recall it later. No new trade is needed.</p><a class=\"button ghost\" href=\"#discipline\" id=\"studyToDiscipline\">Explore disciplined habits →</a>",
  "t_59f293ddd998": [
    "<div class=\"recall-card\"><span class=\"eyebrow\">RECALL FIRST</span><h3>",
    "</h3><p>Try to explain it in your own words, then reveal the lesson.</p><button class=\"ghost\" type=\"button\" id=\"revealStudy\">Reveal lesson & question</button></div><div id=\"studyMaterial\" hidden><p class=\"study-explanation\">",
    "</p><h3>",
    "</h3><div class=\"quiz-choices\">",
    "</div></div>"
  ],
  "t_3b63a32e33fa": [
    "<button type=\"button\" class=\"quiz-choice\" data-choice=\"",
    "\">",
    "</button>"
  ],
  "t_16c62e6f1595": "quiz-feedback correct-text",
  "t_edc7d0430b1e": "quiz-feedback retry-text",
  "t_c1a6f191c336": "Correct — recall practice saved. ",
  "t_33dd884fb39e": "Correct — lesson learned, +10 EXP. ",
  "t_23f05150cb90": "Not yet — ",
  "t_144774fc2197": "Next question →",
  "t_95ac6ebff3a2": "Finish session ✓",
  "t_99dcb5dedecf": "Could not save this answer: ",
  "t_1e008c0a59a6": "Write entry, SL, TP and a reason before entering.",
  "t_19f98f726efe": "Do not replace a plan with a social-media tip.",
  "t_0860495c4fee": "Size from dollar risk and stop distance; consider a small practice budget.",
  "t_3090fb6b8bdf": "Do not confuse margin or collateral with the loss at SL.",
  "t_a01a0ff7f91a": "Keep original exits and accept a planned loss.",
  "t_deec14c75f8b": "Do not move an invalidation farther away just to avoid being wrong.",
  "t_3abd24df52be": "Review a loss before considering a separate setup.",
  "t_d14c1c8e20e3": "Do not double risk simply to recover what you lost.",
  "t_1edfe05aaf09": "Allow for fees, spread, slippage and venue-specific funding.",
  "t_3d9bbb73507d": "Do not treat gross targets as guaranteed net profit.",
  "t_2bdff0ff135d": "Record and review wins, losses and uncertain outcomes.",
  "t_7a87c1f6a241": "Do not erase bad results or assume the favorable candle order.",
  "t_5f5a604e4458": "Verify current platform rules and protect passwords, keys and 2FA.",
  "t_f93199076bd4": "Do not share seed phrases or trust unexpected support links.",
  "t_890bfceb6f52": "Choose liquid markets you understand and check source timestamps.",
  "t_86d91380dc1f": "Do not chase unfamiliar tokens because of hype or stale news.",
  "t_e071da109180": "Notice fatigue, distraction, FOMO and overconfidence.",
  "t_0ae31ec45af4": "Do not treat trading as an obligation; no trade is a valid choice.",
  "t_f4cf09ffef92": "Use paper practice to evaluate a repeatable process.",
  "t_1a1cb56a65da": "Do not treat EXP, streaks or a high habit score as proof of live readiness.",
  "t_1cf8072779a2": [
    "<article class=\"panel discipline-summary\"><div class=\"discipline-ring\" style=\"--score:",
    "\"><div><b>",
    "</b><span>/ 100</span></div></div><div><span class=\"eyebrow\">DOCUMENTED HABITS SCORE</span><h3>",
    "</h3><p>",
    "</p><p class=\"caption\">Current paper drawdown ",
    "% · largest recorded ",
    "%. ",
    " Not a real-time mark-to-market measure.</p></div></article>"
  ],
  "t_4ffbeb8107df": "Your record starts with your process.",
  "t_1b53c5c39a9a": "Keep reviewing the details.",
  "t_ba14e816f6ca": "Build more consistent habits.",
  "t_732a29825bb4": "Choose one habit to improve next.",
  "t_93eb5ba6cf6b": [
    "",
    " of ",
    " closed positions in this sample. ",
    " reviewed; ",
    " within the 2% planned-risk guideline."
  ],
  "t_3acfb3007cc9": "No closed paper positions yet. Study the rules and practice; there is no need to trade just to produce a score.",
  "t_296a6447ba4c": "A substantial drawdown is a reason to review the process and reduce exposure.",
  "t_70694894b7fa": "A drawdown measures decline from the recorded closed-equity peak.",
  "t_77c77f0d1d34": "Written, locked plan",
  "t_bc9c72d8ce8f": "App-enforced plan documentation, not an independent assessment of quality.",
  "t_9382c111a1ee": "Planned risk ≤ 2% of entry balance",
  "t_29a511c0e6a0": "A training guideline; gaps can exceed the planned loss.",
  "t_0248182cfd5e": "Positive trading-cost allowance",
  "t_337cc5abe0a1": "A nonzero estimate was included; it may differ from actual venue costs.",
  "t_cdfc4753ecf7": "Post-trade review saved",
  "t_d7198e30e81d": "A review is recorded, not automatically graded for insight.",
  "t_e8dbbb8b29a2": "No observed risk increase after a loss",
  "t_c325b0e594e7": "Compare risk as a percentage of balance with the most recent closed loss before entry. If none applies, these points are retained.",
  "t_71a3a9aeda3e": [
    "<div class=\"score-rule\"><b>",
    "<span>",
    " pts</span></b><p>",
    "</p></div>"
  ],
  "t_6f1b33942ca3": [
    "<article class=\"habit-pair\"><span class=\"eyebrow\">HABIT ",
    "</span><p class=\"habit-do\"><b>DO ✓</b> ",
    "</p><p class=\"habit-dont\"><b>DON’T ×</b> ",
    "</p></article>"
  ],
  "t_19bf186d2629": [
    "<div class=\"habit-record\"><div><b>",
    " · ",
    "</b><small>",
    " PHT · planned risk ",
    "% · ",
    "</small></div><strong>",
    " / 100</strong><p>",
    ".",
    "",
    "",
    "</p></div>"
  ],
  "t_7c7bf57fbfb6": "conservative outcome",
  "t_36d7cee94ffe": "candle-based outcome",
  "t_16a857500441": "Review saved",
  "t_cf7b25ed9090": "Review missing: add one in Battle journal",
  "t_06bae9bf1abf": " Planned risk exceeded the 2% guideline.",
  "t_3bef5ae7a5ae": " Planned risk % increased after the previous closed loss.",
  "t_964d9a400a45": " No positive cost allowance.",
  "t_5f8644b7d26c": "<p class=\"empty\">No closed positions to score. You can learn and review the do’s and don’ts now.</p>",
  "t_0b27aa4cb56a": "Your training dashboard",
  "t_3926125b7933": "Balance is simulated. HP measures training loss and EXP rewards learning. Account identity in the top bar tells you whether cloud sign-in is active.",
  "t_7f27533efbb5": "Learn in short lessons",
  "t_a4bb171555a0": "Start the six-unit path, reveal a recall card, then answer a short quiz. Missed questions explain the answer and return for practice. No trade is needed.",
  "t_41f170834b6a": "Choose a market",
  "t_db7a6b255b03": "Select BTC, ETH or SOL. These are Kraken spot references for a paper simulator. Check freshness; futures execution prices can differ.",
  "t_cb208da55b29": "Read the chart with a tutor",
  "t_364b6b5a2dae": "Turn on EMA and support/resistance layers, inspect a candle, and use Trend, Levels and Risk map. The built-in tutor uses transparent rules; ChatGPT review is a separate manual step.",
  "t_3300a9c4e330": "Prepare a paper entry",
  "t_230912b1325f": "Choose Limit, Breakout + retest, or Enter now. Review SL, TP, dollar risk, margin and HP. This tour never submits a trade. Immediate entries require a separate confirmation.",
  "t_4bf74b6f5bdb": "Keep an honest journal",
  "t_23e806c1c1a0": "After a closed result, save a reflection: what happened, why, and what you learned. Ambiguous market history is labeled uncertain, never invented as a win.",
  "t_8056f6f1cfc0": "Evaluate habits separately",
  "t_0066c063108d": "Your score tracks recorded plans, risk, costs, reviews and post-loss sizing consistency. Read the formula and do’s/don’ts. Profit and discipline are different measures.",
  "t_0d975d9fdc83": "Save, sign in and return",
  
  "t_17b009b2e8da": [
    "APP WALKTHROUGH · ",
    " / ",
    ""
  ],
  "t_6955b02152eb": "Finish ✓",
  "t_aa6df5704a88": "Next →",
  "t_a11ccf81826b": "Walkthrough complete. Replay it anytime from the header.",
  "t_f825ae849ba4": "Walkthrough finished; progress could not save: ",
  "t_f97e71ef5ae6": "panel home-primary",
  "t_1375660f4031": "<span class=\"eyebrow\" id=\"homeLevel\"></span><h2 id=\"homeTitle\"></h2><p id=\"homeIntro\"></p><button class=\"primary full\" id=\"homeTour\"></button><a class=\"button ghost full\" id=\"homeNext\" href=\"#beginner\"></a><button class=\"welcome-link\" type=\"button\" data-welcome></button>",
  "t_bd1f3f28690b": "panel arena-primary",
  "t_14dfbd4264cf": "<h2 id=\"practiceTitle\"></h2><p id=\"practiceExplanation\"></p><button class=\"primary full\" id=\"practiceTrade\"></button>",
  "t_436fff30a7d6": "panel concept-gate",
  "t_fe098b49cc29": "<h3 id=\"conceptGateTitle\"></h3><p id=\"conceptGateText\"></p><button class=\"ghost\" id=\"openConcepts\"></button>",
  "t_83d5d0fd0a66": "<div class=\"leverage-heading\"><b id=\"leverageHeading\">Leverage</b><output id=\"leverageValue\" for=\"leverage\"></output></div><p id=\"leverageDefinition\"></p><p id=\"leverageEffect\" class=\"leverage-warning\"></p><p id=\"leverageCap\"></p>",
  "t_ec7a7d89e00b": "<button type=\"button\" class=\"direction-long\" id=\"simpleLong\"></button><button type=\"button\" class=\"direction-short\" id=\"simpleShort\"></button>",
  "t_7bfe4af73fa1": " — ",
  "t_fc94f573c8d7": "panel feature-lock",
  "t_634c3bc1afbd": "panel risk-settings",
  "t_ab5f26c18802": "<h3 id=\"riskSettingsTitle\"></h3><p id=\"riskSettingsHelp\"></p><label id=\"riskCapLabel\" for=\"personalLeverage\"></label><select id=\"personalLeverage\"></select><label id=\"phpRateLabel\" for=\"manualPhpRate\"></label><input id=\"manualPhpRate\" type=\"number\" min=\"0.0001\" step=\"any\" inputmode=\"decimal\"><p id=\"manualRateHelp\" class=\"caption\"></p><button class=\"primary\" id=\"saveRiskSettings\"></button><p id=\"riskSettingsStatus\" role=\"status\"></p>",
  "t_9169b88bd3b6": [
    "LEVEL ",
    ""
  ],
  "t_2ece1bd20214": [
    "Level ",
    ""
  ],
  "t_95288ca12bf9": [
    "",
    "× leverage: sa parehong margin, ang 1% price move ay humigit-kumulang ",
    "% ng margin bago fees. Mas malaki ang epekto ng parehong move, hindi ang chance ng panalo."
  ],
  "t_b07266f05022": [
    "Level ",
    ": hanggang ",
    "×. Personal cap: ",
    "×. ",
    ""
  ],
  "t_e87be594109d": "Susunod na unlock sa Level ",
  "t_81e566100efc": "Enter now · paper reference",
  "t_53f49315e5e6": [
    "Limit · specific price",
    ""
  ],
  "t_fac79385168f": " · Level 1",
  "t_9991ea56abef": [
    "Breakout + retest",
    ""
  ],
  "t_c9e0b6291d5d": " · Level 3",
  "t_4eb001e9f156": [
    "<h2>",
    "</h2><p>",
    "</p>"
  ],
  "t_dc9c2bac5e5d": " · Level 2. ",
  "t_3810c9327cd4": [
    "<h2>",
    "</h2>",
    "<button type=\"button\" class=\"primary\" id=\"skillConcepts\">",
    "</button>"
  ],
  "t_5a5c0ae5f94e": [
    "<p><b>Level ",
    " · ",
    "</b><br>",
    "× cap · ",
    "",
    "",
    "</p>"
  ],
  "t_7d58517aa12d": " / ",
  "t_79aece057a7a": " · research",
  "t_74f8353087ce": " · funding info",
  "t_e922b30a9e21": [
    "<h3>",
    "</h3><p>",
    "</p><a href=\"#discipline\">",
    " →</a>"
  ],
  "t_7c9ec27ee5d0": "<button type=\"button\" class=\"close-dialog\" id=\"closeConcepts\"></button><h2 id=\"conceptTitle\"></h2><div id=\"conceptBody\"></div><p id=\"conceptFeedback\" role=\"status\"></p><button type=\"button\" class=\"primary full\" id=\"conceptNext\" hidden></button>",
  "t_29d0561d8220": "<div class=\"welcome-onboarding\"><span class=\"eyebrow\" id=\"welcomeLabel\"></span><h2 id=\"welcomeTitle\"></h2><p id=\"welcomeText\"></p><div id=\"welcomeDots\" aria-label=\"Intro progress\"></div><div class=\"actions\"><button type=\"button\" class=\"ghost\" id=\"welcomeBack\"></button><button type=\"button\" class=\"primary\" id=\"welcomeNext\"></button></div><button type=\"button\" class=\"welcome-skip\" id=\"welcomeSkip\"></button></div>",
  "t_4d3808271d9b": [
    "<span class=\"",
    "\" aria-label=\"",
    " / ",
    "\"></span>"
  ],
  "t_703f7155f795": "Checking cloud connection…",
  "t_b1f5bb017e91": "Cloud request failed",
  "t_865eb5c9ed34": "PaperPit learner",
  
  "t_8045d1137031": "Checking account…",
  
  "t_351d919f1d91": "Restoring your sign-in session",
  "t_1faf3e9603e4": "Checking session",
  "t_37a557d6c24d": "Signed in",
  "t_cc1d9f4fe8e8": "Signed in · verify email",
  
  "t_d22019cbd285": [
    "Account settings for ",
    ", ",
    ""
  ],
  "t_de5dc72f7888": "Sign in and account settings",
  "t_b59a1cd7386c": "Sync needs attention",
  "t_d2b0f2da6822": "Saving to cloud…",
  "t_db3e5a30231f": "Cloud connected",
  "t_f1830c1c4596": "Cloud sync awaits verification",
  
  "t_1e81d90b6aaa": "Neon Free · owner-only sign-in · Singapore · same-origin secure cookies",
  "t_3c06eea5ae23": "Cloud connection unavailable. Local progress is retained.",
  "t_6441411e480f": [
    "<p>Signed in as <b id=\"signedEmail\"></b>. Missions and lessons save to your private cloud record. A changed cloud revision stops stale writes.</p><div class=\"actions\"><button class=\"primary\" id=\"syncNow\">Pull & sync now</button><button class=\"ghost\" id=\"signOut\">Sign out</button></div>"
  ],
  "t_847e4894998b": [
    "<form id=\"cloudLogin\"><label>Email from your connected GitHub account<input id=\"cloudEmail\" type=\"email\" autocomplete=\"email\" required></label><label>PaperPit password (create a new one for this app)<input id=\"cloudPassword\" type=\"password\" autocomplete=\"current-password\" minlength=\"12\" maxlength=\"128\" required></label><div class=\"actions\"><button class=\"primary\" type=\"submit\">Sign in & sync</button><button class=\"ghost\" id=\"createAccount\" type=\"button\">Create PaperPit account</button></div><p class=\"caption\">Your password goes only to managed Neon Auth through this app's secure sign-in endpoint. Never use an exchange API key here. Existing local progress is merged, not erased.</p></form><details><summary>Verify email or recover account</summary><label>Email<input id=\"verifyEmail\" type=\"email\" autocomplete=\"email\"></label><div class=\"actions\"><button class=\"ghost\" id=\"sendCode\">Send verification code</button></div><label>Email verification code<input id=\"verifyCode\" inputmode=\"numeric\" autocomplete=\"one-time-code\"></label><div class=\"actions\"><button class=\"ghost\" id=\"verifyCodeButton\">Verify email</button><button class=\"ghost\" id=\"resetPassword\">Send password reset code</button></div><label>Recovery code<input id=\"resetCode\" inputmode=\"numeric\" autocomplete=\"one-time-code\"></label><label>New PaperPit password<input id=\"newCloudPassword\" type=\"password\" minlength=\"12\" autocomplete=\"new-password\"></label><button class=\"ghost\" id=\"completeReset\">Reset password with code</button></details>"
  ],
  "t_0b46a7a910a7": "Signed out. This browser keeps its local record.",
  "t_5b32096e9ad3": "Verification code requested. Check your email.",
  "t_7bdf32e832a6": "Email verified. Sign in to sync.",
  "t_10844868d5ec": "Password reset code requested.",
  "t_84c4fdb848db": "Use at least 12 characters.",
  "t_a3afc405bddd": "Password reset. Sign in with your new password.",
  "t_c46647a46c2e": "Sync paused. Local progress retained.",
  "t_435b0038bb98": " Open Save & settings and use Pull & sync now.",
  "t_ccbf0918953d": "Enter your account email and a password with at least 12 characters.",
  "t_c3865e5d4205": "Account created. Verify your email, then sign in.",
  "t_c8d4693759db": "Verify your email using the code section, then sign in.",
  "t_d0e9e91b5891": "Sign in to sync.",
  "t_1dc8c12c0026": "Cloud operation in progress. Wait a moment.",
  "t_8027800a6c19": "Checking latest cloud record…",
  "t_7ef103b12033": "Cloud up to date · revision ",
  "t_f2805d2267b8": "Cloud saved · revision ",
  "t_1f88275129f7": "Cloud not configured on this deployment. Local progress retained.",
  "t_232054d8145c": "Restoring cloud progress…",
  "t_80c8d60f27af": "Sign in below to enable cross-device save. Local training is still available.",
  "t_5464f090ab04": "Study history cannot be removed or changed.",
  "t_c77420e89b2b": "Starting balance cannot be reset.",
  "t_07e5d80672d3": "Learning progress cannot be removed.",
  "t_f0d073f04824": "Saved trades cannot be deleted.",
  "t_7fdbc8b0ac26": "Locked trade plan cannot be changed.",
  "t_6e96a97b5c79": "Completed trades cannot be reopened.",
  "t_dc7c3991fe2d": "Active positions cannot return to an unfilled state.",
  "t_dc85fbb63cd6": "Uncertain outcomes require settlement.",
  "t_338b1b2c209f": "Immediate entry fill cannot change.",
  "t_64f702261507": "Recorded outcome cannot be overwritten.",
  "t_0c0e268991a9": "Saved review cannot be overwritten.",
  "t_8c67ad6a2f9c": "Market cursor cannot move backwards.",
  "t_c35f11fee05d": "Saved event history cannot be rewritten.",
  "t_8f775aa21d65": "Starting balances differ.",
  "t_7bc5ce7e009e": "Conflicting versions of the same mission. Export both records before resolving.",
  "t_28b7faac3c6e": "Cloud sign-in is not configured.",
  "t_65695a6ec795": "Method not allowed",
  "t_ea511b8d3002": "Auth route not available",
  "t_2b616b2ac8cb": "Same-origin request required",
  "t_77c4986cd1c8": "Invalid JSON",
  "t_89f1e5a8530a": "Use the email from your connected GitHub account. This is a personal workspace.",
  "t_2ebec883730f": "Sign-in provider unavailable. Retry shortly.",
  "t_8b24cf329c57": "Cloud save is not configured.",
  "t_d85dd058c586": "This personal workspace belongs to another account.",
  "t_61ee30667c3f": "Verify your email before saving.",
  "t_c6893830e4f3": "A valid cloud revision is required.",
  "t_0541a9a9f46e": "Progress backup is too large.",
  "t_08ae11c1bce1": "Cloud changed on another device. Pull before saving.",
  "t_e22885ec4d1a": "Another device saved first. Pull before saving.",
  "t_9048cfaa345e": "Invalid JSON request.",
  "t_34d7d589b452": "Cloud save temporarily unavailable. Your local record has been retained."
};
copy.shell="\r\n<a class=\"skip\" href=\"#content\">Skip to content</a><aside class=\"sidebar\"><a href=\"#lobby\" class=\"logo\"><span>◈</span><div>PaperPit<small>TRADING ACADEMY</small></div></a><div class=\"side-label\">YOUR TRAINING GROUNDS</div><nav aria-label=\"Main navigation\"><a href=\"#lobby\" data-page=\"lobby\">⌂ <span>Trading Ground</span></a><a href=\"#arena\" data-page=\"arena\">◇ <span>Paper arena</span></a><a href=\"#replay\" data-page=\"replay\">▷ <span>Replay lab</span></a><a href=\"#beginner\" data-page=\"beginner\">✦ <span>Beginner trader</span></a><a href=\"#discipline\" data-page=\"discipline\">✓ <span>Disciplined trader</span></a><a href=\"#learn\" data-page=\"learn\">✧ <span>Skill tree</span></a><a href=\"#journal\" data-page=\"journal\">▤ <span>Battle journal</span></a><a href=\"#research\" data-page=\"research\">◎ <span>Market research</span></a><a href=\"#settings\" data-page=\"settings\">⚙ <span>Save & settings</span></a></nav><div class=\"sidebar-bottom\"><span class=\"mode-dot\"></span> PAPER TRAINING ONLY<p>Grow your skill.<br>Protect your capital.</p><small>No real funds. No live orders.</small></div></aside>\r\n<main id=\"content\"><header class=\"topbar\"><div><span class=\"eyebrow\">PERSONAL TRAINING WORKSPACE</span><h1 id=\"pageTitle\">Trading Ground</h1><button type=\"button\" class=\"tutorial-launch\" data-start-tour>▷ App walkthrough</button></div><div class=\"top-actions\"><a class=\"account-profile\" id=\"accountProfile\" href=\"#settings\" data-state=\"loading\" aria-label=\"Sign in and account settings\"><span class=\"account-avatar\" id=\"accountAvatar\" aria-hidden=\"true\">◈</span><span class=\"account-info\"><strong id=\"accountName\">Checking account…</strong><span id=\"accountEmail\">Restoring your sign-in session</span><span class=\"account-meta\"><span id=\"accountStatus\" role=\"status\">Checking session</span><span class=\"save-status\" id=\"saveStatus\">Local save</span></span></span><span class=\"account-arrow\" aria-hidden=\"true\">↗</span></a><div class=\"clock\"><b id=\"clock\"></b><small>Asia/Manila · Trade anytime</small></div></div></header>\r\n<div id=\"storageError\" class=\"alert danger\" hidden></div>\r\n<section class=\"player-strip\" aria-label=\"Training profile\"><div class=\"player-badge\" id=\"playerBadge\">◈</div><div class=\"player-name\"><small>APPRENTICE TRADER</small><b id=\"rank\">Rookie · Level 1</b><span id=\"xpText\">0 / 100 EXP</span><div class=\"bar xp\"><i id=\"xpBar\"></i></div></div><div class=\"health-block\"><div><b>♥ Training health</b><span id=\"hpText\">100 / 100 HP</span></div><div class=\"bar health\" role=\"progressbar\" aria-label=\"Training health\" aria-valuemin=\"0\" aria-valuemax=\"100\" id=\"hpProgress\"><i id=\"hpBar\"></i></div><small id=\"hpTimer\">Full health · damage recovers after 72 hours</small></div><div class=\"paper-wallet\"><small>PAPER BALANCE</small><b id=\"paperBalance\">$200.00</b><span>Simulated funds</span></div></section>\r\n<section class=\"page\" id=\"lobby\"><div class=\"welcome-grid\"><article class=\"welcome-card\"><div class=\"eyebrow\"><span class=\"mode-dot\"></span> YOUR NEXT MOVE STARTS WITH A PLAN</div><h2>Learn the market.<br><em>Master your process.</em></h2><p>Isang mission muna. Intindihin ang setup, alamin ang risk, at matuto mula sa bawat result.</p><div class=\"actions\"><button class=\"primary\" id=\"startGuide\">Start guided training <span>→</span></button><a class=\"button ghost\" href=\"#arena\">Explore paper arena</a></div><span class=\"welcome-note\">REAL MARKET DATA · SIMULATED EXECUTION · ZERO REAL MONEY</span><div class=\"sigil\" aria-hidden=\"true\"><div class=\"sigil-inner\">◈</div><span class=\"orbit one\"></span><span class=\"orbit two\"></span></div></article><article class=\"coach-card\"><div class=\"owl\" aria-hidden=\"true\"><span>◉</span><span>◉</span><i></i></div><span class=\"eyebrow\">MEET YOUR TRAINING GUIDE</span><h3>Learn the market.<br>Clear decisions.</h3><p id=\"coachText\">Hindi mo kailangang mag-trade palagi. A good plan includes knowing when to wait.</p><a href=\"#beginner\">Build your foundations ↗</a></article></div>\r\n<div class=\"section-heading\"><div><span class=\"eyebrow\">CHOOSE YOUR NEXT OBJECTIVE</span><h2>Your training path</h2></div><span class=\"tag\">PROGRESS, NOT PRESSURE</span></div><div class=\"path-grid\"><a href=\"#beginner\" class=\"path-card\"><span class=\"path-icon\">01</span><h3>Understand the basics</h3><p>Entry, TP, SL, margin at risk—explained one concept at a time.</p><span id=\"lessonCount\">0 / 5 lessons complete →</span></a><a href=\"#arena\" class=\"path-card\"><span class=\"path-icon\">02</span><h3>Prepare your mission</h3><p>Choose a coin, review a suggested setup, and lock your risk plan.</p><span>One active mission →</span></a><a href=\"#journal\" class=\"path-card\"><span class=\"path-icon\">03</span><h3>Reflect & level up</h3><p>Review the result. Earn EXP for learning and following your plan.</p><span>Make the next decision better →</span></a></div>\r\n<div class=\"section-heading\"><div><span class=\"eyebrow\">MEASURE THE PROCESS</span><h2>Your training record</h2></div></div><div class=\"metric-grid\" id=\"statsGrid\"></div><article class=\"panel timing-panel\"><div><span class=\"eyebrow\">PERSONAL PATTERNS · PHT</span><h3>When do you trade best?</h3><p id=\"timingText\">Trade anytime. We will learn from your history, not impose a schedule.</p></div><span class=\"tag\" id=\"timingTag\">COLLECTING DATA</span></article></section>\r\n<section class=\"page\" id=\"arena\" hidden><div class=\"section-heading\"><div><span class=\"eyebrow\">OBSERVE → PLAN → PRACTICE</span><h2>Choose your arena</h2><p>Rule-based scenarios from closed 1-hour candles. These are unvalidated practice ideas, not predictions.</p></div><button id=\"refreshMarket\" class=\"ghost\">↻ Refresh market</button></div><div class=\"coin-grid\" id=\"coinCards\"></div><div class=\"arena-grid\"><article class=\"panel analysis-panel\"><div class=\"section-heading\"><div><span class=\"eyebrow\">MARKET OVERVIEW</span><h2 id=\"coinTitle\">Bitcoin · BTC</h2></div><span id=\"marketStatus\" class=\"tag\">CONNECTING</span></div><div id=\"analysisSummary\"><p class=\"muted\">Loading current candles…</p></div><div class=\"chart-tools\" aria-label=\"Chart tools\"><label>Visible candles<select id=\"chartWindow\"><option value=\"30\">30 hours · zoom in</option><option value=\"60\" selected>60 hours</option><option value=\"120\">120 hours · zoom out</option></select></label><div class=\"chart-layers\"><label><input id=\"layerLevels\" type=\"checkbox\" checked> Support / resistance</label><label><input id=\"layerEma\" type=\"checkbox\" checked> EMA20 / EMA50</label><label><input id=\"layerPlan\" type=\"checkbox\" checked> My entry / SL / TP</label></div></div><div class=\"chart-wrap\"><svg id=\"chart\" viewBox=\"0 0 840 260\" aria-label=\"Selected coin candlestick chart\" role=\"img\"></svg></div><p id=\"chartNote\" class=\"caption\">Kraken spot reference · futures prices can differ</p><p id=\"candleReadout\" class=\"candle-readout\" role=\"status\">Tap a candle to inspect its price range.</p><article class=\"chart-coach\"><span class=\"eyebrow\">VISUAL CHART TUTOR · FREE · RULE-BASED</span><h3>Understand what you see</h3><div class=\"coach-tabs\" role=\"group\" aria-label=\"Chart lesson\"><button type=\"button\" class=\"ghost\" data-topic=\"trend\" aria-pressed=\"true\">1 · Trend</button><button type=\"button\" class=\"ghost\" data-topic=\"levels\" aria-pressed=\"false\">2 · Price levels</button><button type=\"button\" class=\"ghost\" data-topic=\"risk\" aria-pressed=\"false\">3 · Risk map</button></div><div id=\"chartLesson\" aria-live=\"polite\"></div><details><summary>AI chart review with ChatGPT Plus</summary><p>This tutor uses fixed chart rules, not an AI model. For an AI explanation, download the annotated chart, copy the review prompt, and attach both in ChatGPT. This is a manual handoff using your own account; no API billing or automatic AI calls.</p><div class=\"actions\"><button type=\"button\" class=\"ghost\" id=\"exportChart\">↓ Download chart PNG</button><button type=\"button\" class=\"ghost\" id=\"copyChartPrompt\">Copy AI review prompt</button><a class=\"button ghost\" href=\"https://chatgpt.com/\" target=\"_blank\" rel=\"noopener\">Open ChatGPT ↗</a></div><label>Review prompt<textarea id=\"chartPrompt\" readonly rows=\"5\"></textarea></label><p class=\"caption\">AI can misread charts. Ask it to explain uncertainty and cite verified sources for any news. It cannot guarantee a winning trade.</p><p class=\"caption\">Optional in-app AI example (pricing checked Oct 27, 2026): GPT-5.4 mini is $0.75 / 1M input tokens and $4.50 / 1M output tokens. At 10,000 total input tokens (including image) + 1,500 output tokens, estimate $0.0143 / review, or $4.28 for 300 reviews. Actual image size, reasoning, retries, web search and hosting can change the cost. No paid AI is enabled. <a href=\"https://developers.openai.com/api/docs/models/gpt-5.4-mini\" target=\"_blank\" rel=\"noopener\">Check current model pricing ↗</a></p></details></article><div id=\"suggestions\"></div><details><summary>How are these suggestions calculated?</summary><p>Trend uses EMA20/EMA50 and the last closed price. Support/resistance use 20 closed hourly candles. Volatility uses the average of 14 true ranges. Breakout entry is 0.1 ATR outside the range; SL is at least 1.5 ATR away, TP2 is 2R before costs. Wait for a future hourly close beyond the trigger and a later holding retest. No win probability is assumed.</p></details></article>\r\n<article class=\"panel planner-panel\"><span class=\"eyebrow\">YOUR PAPER PLAN</span><h2>Build a paper plan</h2><p class=\"muted\">Review every field. Original exits stay locked after the paper trade opens.</p><form id=\"planner\"><label>How do you want to enter?<select id=\"trigger\"><option value=\"limit\">Wait for my price · Limit touch</option><option value=\"breakout\">Wait for confirmation · Breakout + retest</option><option value=\"market\">Enter now · Paper market reference</option></select></label><p class=\"caption\" id=\"entryModeHint\">A limit plan waits for a future touch of your chosen price.</p><div id=\"marketEntryTools\" hidden><div class=\"actions\"><button type=\"button\" class=\"ghost\" id=\"prepareLongNow\">Prepare Long now ↗</button><button type=\"button\" class=\"ghost\" id=\"prepareShortNow\">Prepare Short now ↘</button></div><p class=\"caption\">Prepare fetches a fresh bid/ask snapshot. SL and TP start at 1.5 ATR and 2R before costs; review and edit them. You confirm the final paper entry separately.</p></div><div class=\"form-grid\"><label>Coin<select id=\"asset\"><option>BTC</option><option>ETH</option><option>SOL</option></select></label><label>Direction<select id=\"direction\"><option>Long</option><option>Short</option></select></label><label>Entry price ($)<input id=\"entry\" type=\"number\" step=\"any\" min=\"0.000001\" required></label><label>Stop-loss ($)<input id=\"stop\" type=\"number\" step=\"any\" min=\"0.000001\" required></label><label>Take-profit ($)<input id=\"target\" type=\"number\" step=\"any\" min=\"0.000001\" required></label><label>Risk budget ($)<input id=\"risk\" type=\"number\" step=\"any\" min=\"0.01\" value=\"2\" required></label></div><details class=\"advanced\"><summary>Advanced sizing & execution</summary><div class=\"form-grid\"><label>Leverage<input id=\"leverage\" type=\"number\" step=\"any\" min=\"1\" max=\"100\" value=\"1\" required></label><label>Round-trip costs (%)<input id=\"cost\" type=\"number\" step=\"any\" min=\"0\" max=\"10\" value=\"0.2\" required></label><label>Unfilled expiry (hours)<input id=\"expiry\" type=\"number\" min=\"0.1\" max=\"24\" step=\"0.1\" value=\"4\" required></label></div><p class=\"caption\">Estimated fees/slippage, not venue quotes. Funding and liquidation are not modeled. Full-position exit at TP; no split TP1 fills.</p></details><div class=\"risk-preview\" id=\"riskPreview\">Enter entry, SL and TP to see your risk and estimated HP damage.</div><label>Why this plan? What invalidates it?<textarea id=\"thesis\" minlength=\"10\" maxlength=\"3000\" required placeholder=\"My entry trigger is… The setup is invalid when…\"></textarea></label><fieldset class=\"checklist\"><legend>Pre-trade checklist</legend><label><input type=\"checkbox\" id=\"checkTrigger\" required> I understand the entry trigger.</label><label><input type=\"checkbox\" id=\"checkRisk\" required> I checked the dollar risk and HP damage.</label><label><input type=\"checkbox\" id=\"checkStop\" required> I accept the SL and will keep this plan locked.</label></fieldset><button class=\"primary full\" type=\"submit\" id=\"lockPlan\">Lock paper mission →</button><p class=\"caption\">No real orders. All paper trades use the same EXP rules, regardless of leverage or size.</p></form></article></div><article class=\"panel active-panel\" id=\"activePanel\"><span class=\"eyebrow\">LIVE TRAINING MISSION</span><div id=\"activeMission\"></div></article></section>\r\n<section class=\"page\" id=\"replay\" hidden><div class=\"section-heading\"><div><span class=\"eyebrow\">PRACTICE WITHOUT WAITING</span><h2>Historical replay lab</h2><p>Real historical candles, with future bars hidden. Separate from live missions: no EXP, HP damage or balance changes.</p></div></div><article class=\"panel\"><div class=\"actions\"><label>Practice coin<select id=\"replayCoin\"><option>BTC</option><option>ETH</option><option>SOL</option></select></label><button id=\"loadReplay\" class=\"primary\">Load practice scenario</button></div><div id=\"replayBody\"><p class=\"empty\">Choose a coin to begin a historical exercise.</p></div></article></section>\r\n<section class=\"page\" id=\"beginner\" hidden><div class=\"study-hero panel\"><div><span class=\"eyebrow\">YOUR BEGINNER LEARNING PATH</span><h2>Learn a little. Recall it. Use it.</h2><p>18 bite-sized lessons across 6 units, adapted from your beginner guide. Learn without opening a trade.</p><div class=\"actions\"><button class=\"primary\" id=\"continueStudy\">Continue learning →</button><button class=\"ghost\" id=\"reviewStudy\">Practice & review</button></div></div><div class=\"study-emblem\" aria-hidden=\"true\">✦</div></div><div class=\"study-stats\" id=\"studyStats\"></div><div class=\"panel study-progress\"><div><b id=\"studyProgressText\">0 / 18 lessons learned</b><span id=\"studyReviewText\"></span></div><progress id=\"studyProgress\" max=\"18\" value=\"0\" aria-label=\"Beginner lesson completion\"></progress><p class=\"caption\">+10 EXP once per lesson. Repeated reviews improve recall, not trading power. Missed questions never reduce trading HP.</p></div><div id=\"studyPath\" class=\"study-path\"></div><article class=\"panel\"><h3>Pocket reference</h3><div class=\"pocket-grid\"><div><b>Before entry</b><p>Know the coin, entry condition, SL, TP, costs, dollar risk and position size. Check whether you are acting from a plan or an impulse.</p></div><div><b>After a result</b><p>Keep the original record, calculate net R, describe what happened, and review both wins and losses. You do not need another trade to earn learning progress.</p></div></div><details><summary>About this learning path & sources</summary><p>Adapted and paraphrased from your Beginner Crypto Trader Guide: foundations (PDF pages 4–5), security (6–7), orders (8–9), risk (10–11), analysis (12–13), and practice (14–17). The original guide focuses on spot; PaperPit is a paper simulator with Long/Short mechanics. Lessons distinguish these products. Fixed practice durations and risk percentages are guidelines, not proof of safety or live-trading readiness.</p><p><a href=\"https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/understand_risks_of_virtual_currency.html\" target=\"_blank\" rel=\"noopener\">CFTC: crypto spot and futures risks ↗</a></p></details></article></section>\r\n<section class=\"page\" id=\"discipline\" hidden><div class=\"section-heading\"><div><span class=\"eyebrow\">MEASURE YOUR PROCESS</span><h2>Become a disciplined trader.</h2><p>A transparent score from recorded habits. A losing trade can follow the plan; a winning trade can still use poor risk.</p></div><a class=\"button ghost\" href=\"#journal\">Review my journal →</a></div><div id=\"disciplineOverview\"></div><div class=\"discipline-layout\"><article class=\"panel\"><h3>How your score works</h3><p>Average across your latest 20 closed paper positions, including conservatively settled outcomes. Pending and cancelled plans do not count. No closed positions means no score.</p><div id=\"disciplineBreakdown\"></div><p class=\"caption\">The app enforces locked exits and a written plan. It cannot verify your emotions, exchange security, or every real-world action. “No observed risk increase” is a numerical check, not a diagnosis of revenge trading. This score is not a profitability forecast or permission to trade live.</p></article><article class=\"panel\"><span class=\"eyebrow\">A MOMENT TO CHECK IN</span><h3>Am I ready for this decision?</h3><div class=\"readiness-checks\"><label><input type=\"checkbox\"> I can explain the entry and invalidation.</label><label><input type=\"checkbox\"> I accept the planned dollar loss and possible gap risk.</label><label><input type=\"checkbox\"> I am alert and not chasing a win or recovering a loss.</label><label><input type=\"checkbox\"> I am comfortable choosing “no trade.”</label></div><p class=\"caption\">Private reflection for this visit. These checks do not add score or claim to verify behavior.</p><a class=\"button ghost\" href=\"#beginner\">Practice a lesson instead →</a></article></div><div class=\"section-heading\"><div><span class=\"eyebrow\">KEEP THESE RULES CLOSE</span><h2>Trading do’s & don’ts</h2></div></div><div id=\"disciplineRules\" class=\"discipline-rules\"></div><article class=\"panel\"><h3>Recent habit records</h3><div id=\"disciplineRecords\"></div></article></section>\r\n<section class=\"page\" id=\"learn\" hidden><div class=\"section-heading\"><div><span class=\"eyebrow\">YOUR SKILL TREE</span><h2>Build skill, one decision at a time.</h2><p>Each lesson has a knowledge check. +10 EXP once per lesson. No streaks or pressure to trade.</p></div></div><div id=\"lessons\" class=\"lesson-grid\"></div><article class=\"panel\"><h3>Field glossary</h3><div id=\"glossary\" class=\"glossary\"></div></article><article class=\"panel\"><h3>Cosmetic badges</h3><p class=\"muted\">Visual rewards only. Ranks never unlock higher leverage or more risk.</p><div id=\"cosmetics\" class=\"actions\"></div></article></section>\r\n<section class=\"page\" id=\"journal\" hidden><div class=\"section-heading\"><div><span class=\"eyebrow\">RESULTS ARE FEEDBACK</span><h2>Battle journal & replays</h2><p>Immutable plans, recorded transitions, and a review for the next mission. Local records are not a verified competitive leaderboard.</p></div></div><div id=\"journalRows\"></div><article class=\"panel\"><h3>Previous journal</h3><p class=\"muted\">Older manually recorded plans are preserved separately and excluded from EXP, HP, automated performance and timing insights.</p><div id=\"legacyRows\"></div></article></section>\r\n<section class=\"page\" id=\"research\" hidden><article class=\"panel research-intro\"><span class=\"eyebrow\">CONTEXT BEFORE CONVICTION</span><h2>Understand what moved the market.</h2><p>Use your existing ChatGPT Plus plan for current web research. Copy the latest coin snapshot and ask for source-linked news, facts versus hypotheses, and reasons to wait.</p><div class=\"actions\"><button class=\"primary\" id=\"copyResearch\">Copy research prompt ↗</button><a class=\"button ghost\" href=\"https://chatgpt.com/\" target=\"_blank\" rel=\"noopener\">Open ChatGPT</a></div><p id=\"researchStatus\" role=\"status\"></p><p class=\"caption\">In-app news search is not connected. These links open source sites; no live headlines are invented.</p></article><div class=\"path-grid\"><a class=\"path-card\" href=\"https://www.coindesk.com/markets/\" target=\"_blank\" rel=\"noopener\"><span class=\"eyebrow\">MARKET REPORTING</span><h3>CoinDesk ↗</h3><p>Check when the event happened and verify the original source.</p></a><a class=\"path-card\" href=\"https://www.federalreserve.gov/newsevents/calendar.htm\" target=\"_blank\" rel=\"noopener\"><span class=\"eyebrow\">PRIMARY SOURCE</span><h3>Federal Reserve ↗</h3><p>Macro events and official announcements. Convert event times to PHT.</p></a><article class=\"path-card\"><span class=\"eyebrow\">REMEMBER</span><h3>A headline isn't an entry.</h3><p>News context and a valid chart trigger are different things.</p></article></div></section>\r\n<section class=\"page\" id=\"settings\" hidden><div class=\"settings-grid\"><article class=\"panel\"><span class=\"eyebrow\">KEEP YOUR PROGRESS</span><h2>Save & transfer</h2><button type=\"button\" class=\"ghost\" data-welcome></button><div class=\"alert\" id=\"cloudState\">Checking Neon cloud connection…</div><div id=\"cloudControls\"></div><p id=\"cloudMessage\" role=\"status\" aria-live=\"polite\"></p><p>Back up the full training record, including HP recovery timers, EXP, missions and lessons. Import adds missing records and rejects conflicts; it cannot erase losses.</p><div class=\"actions\"><button id=\"exportState\" class=\"primary\">Export training backup</button><label class=\"button ghost file-label\">Import backup<input id=\"importState\" type=\"file\" accept=\"application/json,.json\" hidden></label></div><p class=\"caption\">Browser storage can be cleared or edited. Local HP enforcement is for personal training, not tamper-proof anti-cheat. Export before changing browsers, devices or domains.</p></article><article class=\"panel\"><span class=\"eyebrow\">TRANSPARENT RULES</span><h2>How training works</h2><ul><li>100 HP. Net losing trades cost 5 HP per 1% of the balance at entry.</li><li>Each damage recovers 72 hours after its recorded close. Wins don't heal.</li><li>No new mission if remaining HP cannot cover its planned risk.</li><li>One open mission, including waiting entries and unresolved outcomes.</li><li>Verified TP profit: +50 EXP. Closed valid plan: +15. Review: +15.</li><li>Unfilled, cancelled, replay and uncertain outcomes receive no win bonus.</li><li>Closed 1-minute candles are checked while open; history is reconciled when you return. Missing history or ambiguous fills require conservative settlement.</li><li>TP and SL in one candle: no invented event order.</li><li>Anytime trading. Timing suggestions need 60 verified trades, 20 PH dates, and at least 15 trades in two different 4-hour windows.</li></ul></article></div></section>\r\n<footer><span>◈ PaperPit ACADEMY</span><span>Train the process. Trade anytime. Learn from evidence.</span></footer></main>\r\n<dialog id=\"marketEntryDialog\" aria-labelledby=\"marketEntryTitle\"><button type=\"button\" class=\"close-dialog\" id=\"closeMarketEntry\" aria-label=\"Cancel immediate entry\">×</button><span class=\"eyebrow\">SIMULATED EXECUTION ONLY</span><h2 id=\"marketEntryTitle\">Review immediate entry</h2><div id=\"marketEntrySummary\"></div><p class=\"caption\">Reference quote valid for 10 seconds. An expired quote refreshes for another review. No real exchange order is sent. Entry-minute exit touches are marked uncertain when their timing cannot be verified.</p><div class=\"actions\"><button type=\"button\" class=\"primary\" id=\"confirmMarketEntry\">Confirm paper entry</button><button type=\"button\" class=\"ghost\" id=\"cancelMarketEntry\">Go back</button></div><p id=\"marketEntryError\" class=\"notice-text\" role=\"status\"></p></dialog><dialog id=\"guideDialog\"><button class=\"close-dialog\" id=\"closeGuide\" aria-label=\"Close tutorial\">×</button><span class=\"eyebrow\">YOUR FIRST MISSION</span><h2 id=\"guideTitle\"></h2><p id=\"guideText\"></p><div id=\"guideSteps\"></div><button class=\"primary\" id=\"nextGuide\">Next step →</button></dialog><div id=\"toast\" role=\"status\" aria-live=\"polite\"></div>\r\n<nav class=\"mobile-dock\" aria-label=\"Mobile main navigation\"><a href=\"#lobby\" data-page=\"lobby\"><span aria-hidden=\"true\">⌂</span>Home</a><a href=\"#beginner\" data-page=\"beginner\"><span aria-hidden=\"true\">✦</span>Learn</a><a href=\"#arena\" data-page=\"arena\"><span aria-hidden=\"true\">◇</span>Trade</a><a href=\"#journal\" data-page=\"journal\"><span aria-hidden=\"true\">▤</span>Journal</a><button type=\"button\" id=\"mobileMoreButton\" aria-haspopup=\"dialog\"><span aria-hidden=\"true\">☰</span>More</button></nav><dialog id=\"mobileMoreDialog\" aria-labelledby=\"moreTitle\"><button class=\"close-dialog\" id=\"closeMobileMore\" aria-label=\"Close navigation\">×</button><h2 id=\"moreTitle\">Your training tools</h2><nav class=\"more-links\" aria-label=\"More pages\"><a href=\"#discipline\" data-page=\"discipline\">✓ Disciplined trader</a><a href=\"#replay\" data-page=\"replay\">▷ Replay lab</a><a href=\"#research\" data-page=\"research\">◎ Market research</a><a href=\"#learn\" data-page=\"learn\">✧ App skill tree & glossary</a><a href=\"#settings\" data-page=\"settings\">⚙ Account, save & settings</a></nav><button type=\"button\" class=\"ghost full\" data-start-tour>▷ Show app walkthrough</button></dialog><dialog id=\"studyDialog\" aria-labelledby=\"studyTitle\"><button class=\"close-dialog\" id=\"closeStudy\" aria-label=\"Close lesson\">×</button><span class=\"eyebrow\" id=\"studyRoundLabel\"></span><h2 id=\"studyTitle\"></h2><div id=\"studyRound\"></div><p id=\"studyFeedback\" role=\"status\" aria-live=\"polite\"></p><button class=\"primary full\" id=\"studyNext\" hidden>Continue →</button></dialog><aside id=\"tourCoach\" class=\"tour-coach\" aria-label=\"App walkthrough\" hidden><div class=\"tour-coach-top\"><span class=\"eyebrow\" id=\"tourCounter\"></span><button type=\"button\" id=\"endTour\" aria-label=\"Close walkthrough\">×</button></div><h3 id=\"tourHeading\"></h3><p id=\"tourDescription\"></p><div class=\"actions\"><button class=\"ghost\" type=\"button\" id=\"tourPrevious\">← Back</button><button class=\"primary\" type=\"button\" id=\"tourNext\">Next →</button></div></aside>";
copy.raw=id=>copy.legacy[id];
copy.format=(id,...args)=>copy.legacy[id].reduce((text,part,i)=>text+(i?String(args[i-1]):'')+part,'');
/* CENTRALIZED_COPY_END */

/* Taglish interface copy. Keys retain the original source text for auditability. */
copy.translations={
"t_1a440114f69a":"Foundations at mindset","t_cd66278228e4":"Protektahan muna ang capital bago humabol ng result.","t_856d5e113c48":"Ipaliwanag ang spot, derivatives, at perang kaya mong mawala.",
"t_657faadad6bd":"Accounts, wallets at security","t_c3031bf9cefd":"Alamin kung saan nakalagay ang assets at credentials.","t_818ff3324e15":"Kilalanin ang phishing at custody nang hindi nagbabahagi ng secrets.",
"t_71616be51714":"Markets at order types","t_013a8b65aeb5":"Basahin ang pair, candle, at paraan ng entry.","t_823632e0515e":"Ipaliwanag ang base/quote, limit/market, at trading costs.",
"t_ff70ac0bb3e1":"Risk at position sizing","t_3083d102fd54":"Gawing position size ang dollar risk budget.","t_fbb4d465c921":"Kuwentahin ang risk at isama ang posibleng gap.",
"t_1d59e4b8850f":"Simpleng analysis at strategies","t_92707c9e2e4b":"Ihiwalay ang nakikita sa chart sa hula.","t_47a05a46f7a4":"Ipaliwanag ang trend, levels, at limitasyon ng indicators.",
"t_72fcdaa0cb42":"Practice, journal at reflection","t_4d53f6022a7f":"Bumuo ng process nang walang pressure mag-trade.","t_f28761e3f576":"Itala ang plano, balikan ang loss, at kilalanin kung kailan maghihintay.",
"t_0b4c7ac59128":"Ano ang pag-aari mo?","t_97bf1252be5f":"Sa spot, binibili mo ang asset. Sa futures/perps, kontrata ang position, hindi ang coin mismo. Ang leverage ay exposure kumpara sa margin; mas malaki rin ang epekto ng price move at liquidation risk. Paper reference lang ang PaperPit, hindi totoong exchange execution.","t_a2c4e7647421":"Kapag bumili ka ng BTC spot, karaniwan ay…","t_768906e9ce3e":"May BTC asset balance ka","t_7ed22356a7f8":"May garantisadong profit ka","t_bf4983a771da":"Nag-open ka ng perpetual contract","t_a108fb0d9ca5":"Asset balance ang spot. Iba ang mechanics at risk ng leveraged contracts.",
"t_51c4e6163de8":"Process bago profit","t_f2ea301f9c1e":"Ano ang dapat mauna?","t_fafe81e61d57":"Unahin ang perang para sa pangangailangan. Hindi patunay ng skill ang isang win, at hindi laging pagkakamali ang planned loss. Suriin ang setup, size at pagsunod sa plano. Hindi sapat ang paper results para patunayang ready ka sa real money.","t_540044d2dfa5":"Alin ang mas malinaw na training goal?","t_e1b107160724":"Manalo sa lahat ng trade","t_c7cf969886e8":"Sundin ang documented risk process","t_a621b530adf2":"Taasan ang leverage pagkatapos manalo","t_f13cfd733a54":"Nasusuri ang process. Walang garantiyang panalo ang lahat ng trade.",
"t_ac94ead1073f":"Huwag sundan ang impulse","t_869f707c7b10":"Kailangan bang bumawi agad?","t_726e5e3422eb":"FOMO ang paghabol dahil ayaw mong maiwan. Revenge trading ang emosyonal na paghabol sa nabawas na pera. Walang obligasyong mag-trade pagkatapos ng loss. Tingnan ang pagod, attention at entry trigger. Valid na desisyon ang maghintay.","t_325897921bf9":"Pagkatapos ng loss, ang next step ay…","t_6647f40f7e41":"Doblehin ang risk para makabawi","t_9ee3356ae249":"Mag-trade agad sa kabilang direction","t_25f7e41d7313":"I-review ang result at hiwalay na suriin ang bagong setup","t_f687e582bb9c":"Kailangan ng sariling plano ang bagong trade. Puwedeng lumala ang loss kapag basta dinagdagan ang risk.",
"t_987fe85b6139":"Custody at wallets","t_daf1fca87298":"Sino ang may kontrol sa keys?","t_6b88b9fad810":"Sa exchange custody, provider ang humahawak ng assets. Sa self-custody, ikaw ang responsable sa keys. Nakakatulong ang hardware wallet na ihiwalay ang signing keys, pero hindi nito pinipigilan ang pag-approve ng scam o pagkawala ng recovery phrase.","t_be8be83b1e0c":"Ang self-custody ay…","t_c98c3dc1b225":"Ikaw ang responsable sa signing keys","t_1bcf28ed0863":"Garantisadong ire-recover ng exchange ang funds","t_7a70e41f155e":"Puwedeng i-reverse ang lahat ng transfer","t_30eac46dea24":"May responsibilidad ang kontrol. Hindi guaranteed ang recovery o reversal.",
"t_880b6b07826f":"Protektahan ang secrets","t_bc6f50994ec8":"Ano ang hindi dapat i-type rito?","t_f0cbccaa4bd4":"Huwag ibahagi ang seed phrase, private key, password o one-time code sa stranger o hindi inaasahang support message. Hindi ito hinihingi sa PaperPit lessons. Gumamit ng unique password, verified domain at matibay na multi-factor authentication kung available.","t_ccb3e916dd0e":"Humingi ng seed phrase ang support message. Ano ang gagawin?","t_885f66c66980":"Ipadala ang kalahati","t_a8c4565b137a":"Tumanggi at mag-verify sa official site","t_653dadfbffe9":"I-paste dito para ma-check","t_a6159e7301d6":"Puwedeng makontrol ang funds gamit ang seed phrase. Huwag itong ilagay sa lesson o chat.",
"t_db1ef6fdf8f1":"I-verify ang platform","t_d6c94fb263f6":"Ano ang dapat i-check ngayon?","t_363ca9127437":"I-check ang current country availability, local regulatory status, custody protections, withdrawal rules, fees at support. Hindi sapat ang kilalang brand para patunayang safe o available ito sa Pilipinas. Gumamit ng official sources at verified provider flow para sa KYC.","t_8395d949b14d":"Ang kilalang exchange name ay patunay na…","t_715dd8667717":"Licensed ito sa lahat ng bansa","t_238466b431cf":"Hindi puwedeng ma-pause ang withdrawals","t_4ed4c04ccbd5":"Hindi nito napapatunayan ang availability o risk-free custody","t_ec6d7e304e0f":"Nagbabago ang rules at protections. I-verify para sa location mo.",
"t_35737caba174":"Basahin ang trading pair","t_b14a7c0445cd":"Ano ang BTC/USD?","t_9290e93900d0":"BTC ang base asset; USD ang quote unit. Presyo ito ng isang BTC sa USD. Ibang token ang USDT kahit dinisenyo itong sumunod sa dollar. Liquidity ang dali ng pagpasok at paglabas nang hindi masyadong gumagalaw ang price.","t_4f5c194fe6cf":"Sa BTC/USD, ano ang quote unit?","t_cec4db3659ff":"Ang leverage amount","t_7388bb3d6363":"Base asset ang unang symbol. Quote unit ang pangalawa.",
"t_d2276d2120a8":"Market, limit at triggers","t_a74bfc8c9c29":"Agad o may kondisyon?","t_3a2bac0f5a93":"Market order: humahanap ng available execution price, pero hindi garantisado ang nakita mong presyo. Limit: kontrolado ang allowed price pero puwedeng hindi ma-fill. Iba-iba ang stop/TP rules bawat venue. Synthetic reference fill lang ang Enter now ng PaperPit.","t_13cf29c60ff9":"Alin ang tama?","t_48eb6ecdb660":"Guaranteed ang displayed price sa market order","t_78ae5b656732":"Puwedeng hindi ma-fill ang limit order","t_21376db14a7e":"Tinatanggal ng stop ang lahat ng loss","t_8736e3dadf64":"Magkaiba ang execution speed at price control. May slippage, gaps at liquidity risk.",
"t_8ee8501f1cb8":"Candles at trading costs","t_21b26ef99ce9":"Ano ang ipinapakita ng wick?","t_50eba869c068":"Open, high, low at close ang candle sa isang period. Extremes ang wick, hindi ang pagkakasunod ng touches. Binabawasan ng spread, fees, slippage at funding ang net result. Maker ang resting limit; puwedeng taker ang limit na agad na-fill.","t_b22ceed8fca6":"Parehong na-touch ang TP at SL sa isang candle. Ano ang napapatunayan ng OHLC?","t_afa5f30ec848":"Nauna ang TP","t_de5f6678835b":"Nauna ang SL","t_c4808be5783e":"Hindi matukoy ang nauna","t_042c4daa124d":"Range summary ang OHLC. Uncertain ang ambiguous result; hindi gagawa ng panalo ang app.",
"t_ef3f71d527ef":"Hindi margin ang risk","t_e7eec8263d0f":"Magkano ang 1% ng $200?","t_821950553cd3":"Sa $200 paper balance, $2 ang 1% at $4 ang 2%. Practice guideline lang ito, hindi guaranteed loss limit. Collateral para sa exposure ang margin; hindi ito laging katumbas ng loss sa SL. Sa PaperPit, ang $2 loss sa $200 ay 5 HP.","t_468ff1b76033":"Sa $200, ang 1% planned risk ay…","t_4821ed7a12c9":"200 × 0.01 = 2. Isama ang fees at posibleng worse fill.",
"t_1723f4199a5a":"Size mula sa stop","t_7d2e525698d2":"Bakit mahalaga ang stop distance?","t_7d1852dbed6a":"Bago costs: exposure ≈ dollar risk ÷ fractional stop distance. Halimbawa: $2 risk ÷ 2% stop = $100 exposure. Kapag may costs, mas maliit ang allowable exposure. Hindi laging mas magandang setup ang mas mahigpit na stop.","t_3574f96a9fd2":"Bago costs, $2 risk at 2% stop ay anong exposure?","t_7ce76eb91a4c":"2 ÷ 0.02 = 100. Kasama sa PaperPit sizing ang cost allowance mo.",
"t_5e3a602c6b22":"Exits, gaps at drawdown","t_ed64f8bf11c7":"Guaranteed ba ang maximum loss sa stop?","t_a8c2b7269f10":"Itakda ang entry, invalidation, TP at size bago pumasok. Sa Long, nasa ibaba ang SL at itaas ang TP; baligtad sa Short. Puwedeng lumampas ang loss kapag may gap o slippage. Bantayan ang exposure at drawdown; mag-review kapag lumalala ang process.","t_dfc85e11a177":"Ang stop-loss ay…","t_323c5a4cba8c":"Proteksiyon sa kahit anong gap","t_358f924c40e7":"Puwedeng laging ilayo kapag palugi","t_b3130d03d07c":"Planned exit na may execution uncertainty","t_a429da4d75fd":"Risk management ang stop, hindi insurance. Naka-lock ang original exits sa training.",
"t_a0729d621b2c":"Trend at moving averages","t_717e981e3e93":"Observation o prediction?","t_2714b133c7b7":"Higher highs/lows ang uptrend; lower highs/lows ang downtrend. Nakaraang prices ang moving average kaya puwedeng lagging. Closed hourly price, EMA20 at EMA50 ang gamit ng PaperPit. Forming pa ang huling faded candle.","t_09f93b116413":"Kapag nasa itaas ng dalawang moving averages ang price…","t_c5fe7281ebf4":"Observation ito na puwedeng pumalya","t_7229f175525a":"Guaranteed Long winner ito","t_1676011a2912":"Pareho na ang lahat ng timeframes","t_11a1da58b4c2":"Evidence ang trend, hindi promise. Mahalaga ang timeframe at confirmation.",
"t_87388b4679e0":"Support at resistance","t_5ac95acf9da4":"Puwede bang mabasag ang level?","t_a994c0f59fd3":"Mga zone ng dating price reactions ang support/resistance. Puwede silang mabasag. Minamarkahan ng PaperPit ang highest high at lowest low ng 20 closed hourly candles. Volatility ang ATR, hindi direction. May sariling confirmation ang breakout plan.","t_5e19149db365":"Ano ang sinusukat ng ATR?","t_5ebc95807569":"Guaranteed direction","t_f0db4ad04e8b":"Volatility mula sa price ranges","t_8d896f6e2588":"Funding fee ng exchange","t_52fec1540d26":"Ranges ang ATR. Hindi nito tiyak na sinasabi kung Long o Short.",
"t_29aa5fcabc2c":"DCA at research","t_cb372c1628eb":"Garantisado ba ang strategy?","t_3e0c18a62750":"Fixed amount sa fixed schedule ang DCA. Binabawasan nito ang pagpili ng isang entry time, pero hindi ang lahat ng loss risk. Conditional idea lang ang support/resistance swing. I-research ang purpose, supply, liquidity at current primary sources ng coin.","t_793ed7845f69":"Ang DCA ay…","t_8eacfa7dab95":"Pagbili lang kapag green ang candle","t_d93a95e98c3b":"Paggamit ng maximum leverage","t_340fe7b95632":"Fixed amount sa fixed schedule","t_03d544a0790f":"Schedule ang DCA. Puwede pa ring bumaba ang asset nang matagal.",
"t_fb3f3e220085":"Isulat ang buong story","t_a3a26a2da3ee":"Ano ang ilalagay sa review?","t_921f83b049ab":"Itala ang pair, direction, entry, SL, TP, size, risk, dahilan, net R at honest reflection sa emotions at execution. Balikan ang wins at losses. Net R = net P&L ÷ original dollar risk, kasama ang fees.","t_cdade82141af":"Ang journal ay tumutulong para…","t_3cacbb3f6c8e":"Makita ang patterns sa decisions at mistakes","t_082ec83fae39":"Tiyak na mahulaan ang next candle","t_9b7c4cdcadef":"Maitago ang losing trades","t_d2e2f221cafe":"Para sa honest evaluation ang journal. Kasama ang losses at uncertain outcomes.",
"t_0c5f357f62b1":"Paper muna, walang deadline","t_1638c5aa5254":"Patunay ba ng readiness ang calendar?","t_ecab0f413081":"Gamitin ang paper trading para subukan ang consistent process at costs. Hindi patunay ng readiness ang ilang linggo ng practice. Puwedeng magmukhang mahusay ang maliit na sample dahil sa chance. Hindi proof of profit ang EXP o habit score.","t_33b6358eaaf3":"Kapag nakapag-practice nang 30 days…","t_5f301ad27850":"Kailangan nang mag-live trading","t_ef7928e4f7ec":"Kailangan pa rin ng evidence at personal risk decision","t_bc86259dcaad":"Panalo na ang susunod na trade","t_b77d26b08c4d":"Hindi guarantee ang oras, score o certificate.",
"t_1e0bb8a5f707":"Review bago dagdag-risk","t_32bf3cc42b00":"Ano ang gagawin pagkatapos ng streak?","t_a6a4e4db322c":"Suriin ang sample size, changes sa risk at pagsunod sa rules. Huwag dagdagan ang size dahil lang sa recent wins. Puwedeng mas kaunting trade ang resulta ng review. May learning progress kahit walang bagong position.","t_47e82c8f325e":"Pagkatapos ng tatlong wins…","t_acab3751bfc0":"Doblehin lahat ng future risk","t_2dd5671985c5":"Hindi ka na matatalo","t_b04780daaed2":"Masyadong maliit ang sample para makasiguro","t_5653539d9dbe":"Puwedeng noise ang maikling streak. Ihiwalay ang process sa excitement."
};
copy.phrases={
'Trading Ground':'Trading Ground · Simula','Paper arena':'Paper Arena · Practice','Beginner trader':'Beginner trader · Matuto','Disciplined trader':'Disciplined trader · Habits','Save & settings':'Save & settings','App walkthrough':'App walkthrough',
'Saved on this browser':'Sa browser na ito lang naka-save','Local save':'Dito lang naka-save','Checking account…':'Chine-check ang account…','Restoring your sign-in session':'Kinukuha ang sign-in session','Checking session':'Chine-check ang session','Signed in':'Naka-sign in','Cloud connected':'Naka-sync sa cloud','Sync needs attention':'Kailangan i-check ang sync','Saving to cloud…':'Sine-save sa cloud…','Sign in to save across devices':'Mag-sign in para sa cloud save',
'Continue learning →':'Ituloy ang learning →','Practice & review':'Practice at review','Learn a little. Recall it. Use it.':'Matuto. Balikan. Gamitin sa practice.','Foundations & mindset':'Foundations at mindset','How your score works':'Paano kinukuwenta ang score','Your record starts with your process.':'Process muna ang sisimulan.','No closed paper positions yet. Study the rules and practice; there is no need to trade just to produce a score.':'Wala pang closed position. Hindi kailangang mag-trade para lang magkaroon ng score.',
'No active mission':'Wala pang active na position','No new mission':'Walang bagong position','Not yet checked':'Hindi pa na-check','History checked successfully':'Na-check ang available history','Waiting for market history.':'Hinihintay ang market history.','Finish your current mission first':'Tapusin muna ang current position','Lock paper mission →':'Basahin ang risk preview →','Review immediate paper entry →':'Basahin ang risk preview →','Check now':'I-check ngayon','Cancel unfilled plan':'I-cancel ang unfilled plan','Settle conservatively':'I-settle nang conservative','PLANNED RISK':'PLANNED NA RISK','INDICATIVE NET P&L · HOURLY FEED':'TANTIYANG NET P&L · HOURLY FEED',
'If SL fills at the planned price:':'Kapag na-fill ang SL sa planned price:','estimated net loss':'tantiyang net loss','Estimated full TP net':'Tantiyang net sa full TP','Exposure':'Exposure','margin':'margin','reward/risk':'reward/risk','Insufficient paper balance. ':'Kulang ang paper balance. ','Not enough HP for this risk. ':'Kulang ang HP para sa risk na ito. ','Gaps can increase loss; funding/liquidation not modeled.':'Puwedeng lumala ang loss sa gaps. Walang venue funding o liquidation execution feed.',
'LESSONS LEARNED':'NATUTUHANG LESSONS','REVIEWS DUE':'REVIEWS NA DUE','STUDY DAYS · PHT':'ARAW NG LEARNING · PHT','LEARNING EXP':'EXP SA LEARNING','Review ready':'Puwede nang i-review','Learned · practice anytime':'Natutuhan · balikan anumang oras','YOUR NEXT STEP · +10 EXP':'SUSUNOD NA STEP · +10 EXP','2-minute lesson · +10 EXP':'Maikling lesson · +10 EXP','Reveal lesson & question':'Ipakita ang lesson at tanong','RECALL FIRST':'BALIKAN MUNA','Try to explain it in your own words, then reveal the lesson.':'Subukang ipaliwanag sa sariling salita bago ipakita ang lesson.','Correct — recall practice saved. ':'Tama — na-save ang review. ','Correct — lesson learned, +10 EXP. ':'Tama — lesson complete, +10 EXP. ','Not yet — ':'Hindi pa — ','Next question →':'Susunod na tanong →','Finish session ✓':'Tapusin ang session ✓','SESSION COMPLETE':'TAPOS NA ANG SESSION','A little practice, well done.':'Tapos na ang maikling practice.',
'Understand what you see':'Unawain ang nakikita sa chart','VISUAL CHART TUTOR · FREE · RULE-BASED':'VISUAL CHART TUTOR · LIBRE · RULE-BASED','Tap a candle to inspect its price range.':'I-tap ang candle para makita ang open, high, low at close.','Visible candles':'Candles na makikita','Support / resistance':'Support / resistance','My entry / SL / TP':'Aking entry / SL / TP','1 · Trend':'1 · Trend','2 · Price levels':'2 · Price levels','3 · Risk map':'3 · Risk map','Follow your locked mission':'Sundin ang locked na plano','Read your risk map before entering':'Basahin ang risk bago pumasok',
'Build a paper plan':'Gumawa ng paper plan','YOUR PAPER PLAN':'IYONG PRACTICE PLAN','How do you want to enter?':'Paano ka papasok?','Entry price ($)':'Entry price · USD','Stop-loss ($)':'Stop-loss / SL · USD','Take-profit ($)':'Take-profit / TP · USD','Risk budget ($)':'Planned risk · USD','Round-trip costs (%)':'Cost allowance · round trip (%)','Unfilled expiry (hours)':'Expiry kung unfilled (hours)','Advanced sizing & execution':'Iba pang settings at locked order types','Why this plan? What invalidates it?':'Bakit ito ang plano? Kailan ito mali?','Pre-trade checklist':'Bago mag-trade','I understand the entry trigger.':'Naiintindihan ko ang entry condition.','I checked the dollar risk and HP damage.':'Na-check ko ang dollar risk at HP damage.','I accept the SL and will keep this plan locked.':'Tanggap ko ang SL at pananatilihing locked ang plano.',
'Estimated net loss at SL:':'Tantiyang net loss sa SL:','Paper reference fill':'Paper reference entry','Locked SL':'Locked na SL','Full TP':'Full TP','Confirm paper entry':'Kumpirmahin ang paper entry','Go back':'Balikan ang plano','SIMULATED EXECUTION ONLY':'PAPER EXECUTION LANG','Prepare Long now ↗':'Ihanda ang Long ↗','Prepare Short now ↘':'Ihanda ang Short ↘',
'Written, locked plan':'Nakasulat at locked na plano','Planned risk ≤ 2% of entry balance':'Planned risk na pasok sa guideline','Positive trading-cost allowance':'May cost allowance','Post-trade review saved':'May saved review','No observed risk increase after a loss':'Walang nakitang risk increase pagkatapos ng loss','Review saved':'Na-save ang review','Review missing: add one in Battle journal':'Wala pang review: magdagdag sa Battle journal',
'Long breakout':'Long breakout','Short breakdown':'Short breakdown','WAIT FOR CONFIRMATION':'MAGHINTAY NG CONFIRMATION','Planned entry':'Planned na entry','Stop-loss':'Stop-loss','Full exit · TP2':'Full exit · TP2','Use long plan →':'Gamitin ang Long plan →','Use short plan →':'Gamitin ang Short plan →','Refresh market':'I-refresh ang market','Practice coin':'Coin para sa practice','Load practice scenario':'Kumuha ng past-market scenario','Historical replay lab':'Practice sa past market moves — zero wallet risk','Choose a coin to begin a historical exercise.':'Pumili ng coin para sa historical exercise.',
'Copy AI review prompt':'Kopyahin ang AI review prompt','Download chart PNG':'I-download ang chart PNG','Open ChatGPT':'Buksan ang ChatGPT','Copy research prompt':'Kopyahin ang research prompt','Optional - for later':'Optional — para sa susunod','Save & transfer':'Save at backup','Export training backup':'I-export ang training backup','Import backup':'I-import ang backup','Sign in & sync':'Mag-sign in at sync','Create PaperPit account':'Gumawa ng PaperPit account','Verify email or recover account':'I-verify ang email o i-recover ang account','Send verification code':'Magpadala ng verification code','Verify email':'I-verify ang email','Send password reset code':'Magpadala ng reset code','Reset password with code':'I-reset ang password gamit ang code','Pull & sync now':'Kunin ang latest at mag-sync','Sign out':'Mag-sign out','Email from your connected GitHub account':'Email ng connected GitHub account mo','PaperPit password (create a new one for this app)':'PaperPit password · gumawa ng bago para sa app','Email verification code':'Email verification code','Recovery code':'Recovery code','New PaperPit password':'Bagong PaperPit password',
'Paper position active. No real order was placed.':'Active na ang paper position. Walang real order.','Quote refreshed. Review the updated price and risk, then confirm again.':'Na-refresh ang quote. Basahin ang updated price at risk bago mag-confirm ulit.','Fresh reference loaded. Review SL, TP, risk and checklist; then confirm separately.':'May fresh reference na. I-review ang SL, TP, risk at checklist bago confirm.','Complete every pre-trade check.':'Kumpletuhin muna ang pre-trade checklist.','Refresh current market data before starting a mission.':'I-refresh muna ang market data bago gumawa ng position.','Current quote unavailable. No paper entry was opened.':'Walang current quote. Walang position na na-open.','Invalid or delayed bid/ask quote. Try again.':'Invalid o delayed ang bid/ask quote. Subukan ulit.',
'Plan locked. Waiting for your entry conditions.':'Locked na ang plano. Hinihintay ang entry condition.','Missing records merged. Existing losses and timers retained.':'Na-merge ang records. Nananatili ang losses at recovery timers.','Cloud save temporarily unavailable. Your local record has been retained.':'Hindi available ang cloud save ngayon. Nananatili ang local record.','Sign in to sync.':'Mag-sign in para mag-sync.','Verify your email before saving.':'I-verify muna ang email bago mag-save.','Cloud changed on another device. Pull before saving.':'May bagong cloud save sa ibang device. Kunin muna ang latest.','Another device saved first. Pull before saving.':'Nauna ang save ng ibang device. Kunin muna ang latest.',
'WORKSPACE':'WORKSPACE','PERSONAL TRAINING WORKSPACE':'PERSONAL PAPER TRAINING','APPRENTICE TRADER':'BEGINNER PAPER TRADER','PAPER BALANCE':'FAKE-MONEY BALANCE','Training health':'Training HP','Simulated funds':'Fake money lang','MAIN NAVIGATION':'NAVIGATION','YOUR TRAINING GROUNDS':'IYONG TRAINING TOOLS','PAPER TRAINING ONLY':'PAPER TRAINING LANG','Grow your skill.':'Dagdagan ang kaalaman.','Protect your capital.':'Protektahan ang capital.','No real funds. No live orders.':'Walang real funds o live orders.',
'Understand the basics':'Unawain ang basics','Prepare your mission':'Ihanda ang paper plan','Reflect & level up':'Mag-reflect at matuto','MEASURE THE PROCESS':'SURIIN ANG PROCESS','Your training record':'IYONG TRAINING RECORD','Historical pattern':'Pattern sa history','Save on this browser':'Dito lang naka-save','More':'Iba pa','Home':'Simula','Learn':'Matuto','Trade':'Practice','Journal':'Journal',
'Risk is your health budget':'Risk ang budget ng HP','An entry is a condition, not a wish':'May kondisyon ang entry, hindi lang hiling','Set your exits before the mission':'Itakda ang exits bago pumasok','Recovery is part of training':'Kasama sa training ang recovery','Measure decisions, not lucky streaks':'Suriin ang decisions, hindi lucky streaks','Field glossary':'Mabilis na glossary','Cosmetic badges':'Cosmetic badges','How training works':'Paano gumagana ang training','Before entry':'Bago pumasok','After a result':'Pagkatapos ng result','Trading do’s & don’ts':'Trading do’s at don’ts','Recent habit records':'Recent na habit records','A MOMENT TO CHECK IN':'KUMUSTAHIN ANG SARILI','Am I ready for this decision?':'Handa ba ako sa decision na ito?','Review my journal →':'Balikan ang journal →','Practice a lesson instead →':'Mag-lesson muna →'
};
Object.assign(copy.translations,{
  "t_57875f5ad1b1": "Kulang ang paper balance para sa margin. Bawasan ang dollar risk.",
  "t_7f450899355a": "Hindi mabasa o ma-save ang training record. Naka-lock ang bagong trades para maprotektahan ito. I-restore ang orihinal mong backup; hindi awtomatikong ire-reset ang progress.",
  "t_bc2905382407": "Ubos ang HP. Puwede ka pa ring mag-aral at mag-review habang hinihintay ang recovery.",
  "t_dd36a87e418f": "May mission ka na. Sundin ang naka-lock na plano at balikan ang resulta bago gumawa ng bago.",
  "t_4426b4e87fe1": "Hindi kailangang mag-trade palagi. Bahagi ng magandang plano ang paghihintay.",
  "t_aaa584fbb467": "Price > EMA20 > EMA50: pataas ang alignment ng past prices. Posibleng Long continuation, pero hindi tiyak.",
  "t_ad083e61fd8d": "Hindi aligned ang price at moving averages. Puwedeng maghintay; magkahiwalay na scenario ang Long at Short.",
  "t_a5832688b483": "I-settle ang uncertain result bilang loss sa orihinal na SL? Conservative paper accounting lang ito, hindi verified na fill. Walang win bonus.",
  "t_e878d2762bd6": "Conservative o uncertain ang resulta. Hindi kasama sa performance at timing comparison.",
  "t_9f77ffbd5332": "Ano ang nangyari, at ano ang isang natutuhan mo? Isulat ang susundin o babaguhin sa susunod.",
  "t_31938f1136c4": "Market practice: bagong buy ask para sa Long o sell bid para sa Short. Basahin ang updated risk bago kumpirmahin.",
  "t_bbf931d7bedc": "Hihintay ng susunod na hourly close lampas sa entry, saka ng mas huling retest na nag-hold sa tamang side.",
  "t_1884c4a1b77c": "Limit entry: nasa o mas mababa sa current reference para sa Long; nasa o mas mataas para sa Short.",
  "t_0c92828c4c9f": "Rule-based overlays · hindi AI prediction · isama ang review prompt para sa eksaktong values",
  "t_428bbb9d19fa": "Margin ang collateral para sa position. Risk ang tantiyang net loss sa SL, kasama ang chosen costs. Halimbawa: $2 sa $200 ay 1%. Hindi leverage lang ang basehan ng loss.",
  "t_36028165095a": "Scenario ang suggested setup. Ang breakout ay naghihintay ng hourly close at mas huling retest. Ang limit ay naghihintay ng price touch. Ang market practice ay bagong bid/ask reference pagkatapos ng risk review; puwedeng piliing huwag pumasok.",
  "t_88ae45024311": "Long: SL sa ibaba at TP sa taas ng entry. Short: kabaligtaran. Naka-lock ang original plan. Buong position ang kino-close sa TP2; reference lang ang TP1.",
  "t_3bf57166aa65": "Bawat HP damage ay may sariling recovery time. Ang profitable TP ay may EXP, pero hindi nagpapagaling ng HP. Kapag kulang ang HP para sa bagong plano, mag-lesson o review muna.",
  "t_6712eb43097b": "Nakaplanong exit kapag mali na ang setup; hindi guaranteed ang fill price.",
  "t_9824ae15d3cd": "Nakaplanong exit sa target; bawas pa ang costs sa net result.",
  "t_c0200ca081d8": "Collateral na nakalaan sa position; hindi awtomatikong katumbas ng planned loss.",
  "t_bb64d905a9f1": "Net result ÷ orihinal na dollar risk. Ang −1R ay isang risk budget na nawala.",
  "t_79fdb9383db1": "ATR: sukat ng recent price ranges o volatility; hindi prediction ng direction.",
  
  "t_e56c49772c44": "Suriin ang entry, SL, TP, dollar risk at HP. Kumpletuhin ang checks at basahin ang review bago i-lock.",
  "t_9ce6f822674f": "Isang mission lang bawat oras. Closed minute candles ang basehan; uncertain ang missing o malabong history, hindi awtomatikong panalo.",
  "t_816164b56739": "Magkasalungat ang dalawang version ng mission. Hindi in-import para maiwasang mapatungan ang resulta.",
  "t_0860495c4fee": "I-base ang size sa dollar risk at stop distance; magsimula sa maliit na practice budget.",
  "t_1a1cb56a65da": "Ang EXP, streak o habit score ay hindi patunay na ready ka na sa real money.",
  "t_296a6447ba4c": "Kapag malaki ang drawdown, balikan ang proseso at bawasan ang exposure.",
  "t_bc9c72d8ce8f": "Na-document ang plano; hindi ito independent assessment ng kalidad.",
  "t_337cc5abe0a1": "May cost estimate; puwedeng iba ito sa totoong venue fees at slippage.",
  "t_c325b0e594e7": "Ihambing ang risk percentage sa pinakahuling closed loss bago ang entry. Kapag walang ganitong loss, nananatili ang puntos.",
  
  "t_1e81d90b6aaa": "Neon Free · private cloud record · sariling PaperPit sign-in",
  "t_80c8d60f27af": "Mag-sign in para ma-sync sa ibang device. Puwede pa rin ang local training.",
  "t_7bc5ce7e009e": "Magkasalungat ang versions ng mission. I-export muna ang parehong records bago ayusin.",
  "t_89f1e5a8530a": "Gamitin ang email ng connected GitHub account mo para sa personal workspace na ito.",
  "t_644ae74f0da1": [
    "",
    " ",
    ": market paper reference entry. Suriin ang ",
    " hourly context; mali ang plano sa original SL. Walang breakout confirmation sa custom market entry."
  ]
});
Object.assign(copy.phrases,{
  "Asia/Manila · Practice anytime": "Asia/Manila · Trade anytime",
  "Skip to content": "Pumunta sa content",
  "Sign in and account settings": "Account at save settings",
  "Train the process. Practice anytime. Matuto from evidence.": "Aralin ang proseso. Practice anumang oras. Matuto sa sariling records.",
  "Full health · damage recovers after 72 hours": "Full HP · bawat bawas ay may sariling recovery time",
  "Check entry, SL, TP, risk, leverage and cost values.": "Ilagay ang entry, SL, TP, dollar risk, leverage at cost estimate.",
  "Closed 1-minute candles determine events; no fabricated tick-by-tick path.": "Closed minute candles ang basehan ng events; hindi iniimbento ang intraminute sequence.",
  "Active positions keep SL/TP until settled. Checks pause while closed; available history is reconciled on return.": "Nananatili ang SL/TP hanggang ma-settle. Hihinto ang checks kapag sarado ang app; susuriin ang available history pagbalik.",
  "WAIT FOR CONFIRMATION": "HINTAYIN ANG CONFIRMATION",
  "Explain trigger, TP1 & expiry": "Paliwanag ng trigger, TP1 at expiry",
  "Wait for a future hourly close": "Maghintay ng susunod na hourly close",
  "and a later 1-minute retest touching entry and closing on the holding side. TP1 reference:": "at mas huling minute retest na humipo sa entry at nagsara sa tamang side. TP1 reference:",
  "; simulator exits fully at TP2. Cancel before entry if SL is touched. Unfilled snapshot expires": "; buong position ang lalabas sa TP2. I-cancel bago entry kapag nahipo ang SL. Expiry ng unfilled plan:",
  "PHT. Refresh replaces unsaved suggestions.": "PHT. Napapalitan ng refresh ang unsaved suggestions.",
  "Full exit · TP2": "Buong exit · TP2",
  "Use ": "Gamitin ang ",
  " plan →": " na plano →",
  "immediate paper reference entry. Review the": "market paper entry. Suriin ang",
  "① Follow the gold and purple lines": "① Sundan ang gold at purple na linya",
  "Last closed price:": "Huling closed price:",
  "Moving averages summarize past prices and can lag. The faded last candle is still forming; it does not confirm the trend.": "Buod ng past prices ang moving averages at puwedeng mahuli sa galaw. Forming pa ang faded last candle; hindi iyon trend confirmation.",
  "② Find the recent price boundaries": "② Hanapin ang recent price boundaries",
  "is the lowest low of the last 20 closed hourly candles. Resistance": "ang pinakamababang low ng recent closed hourly candles. Ang resistance",
  "is their highest high. Dashed cyan and pink lines mark them.": "ang pinakamataas na high nila. Cyan at pink dashed lines ang markers.",
  "A touch does not prove a reversal. Breakout plans wait for a later close and retest; an immediate entry skips that confirmation.": "Hindi proof ng reversal ang isang touch. Naghihintay ng close at retest ang breakout; walang ganitong confirmation ang market entry.",
  "Gold entry": "Gold na entry",
  "Red shading is the price distance at risk; green is the target distance.": "Red shading ang distance sa SL; green ang distance sa target.",
  "The shading shows price distances, not success probability. Estimated net reward/risk:": "Price distance ang shading, hindi success probability. Tantiyang net reward/risk:",
  "after your chosen costs. SL gaps can increase loss.": "pagkatapos ng chosen costs. Puwedeng mas lumaki ang loss sa gap.",
  "Choose your thesis before seeing the future. Entry is simulated at the next revealed candle open; gap risk can change the fill. SL is 1.5 ATR and TP is 3 ATR from the current visible close.": "Piliin muna ang direction bago makita ang susunod na candle. Simulated fill sa next candle open; puwedeng mabago ng gap. Rule-based ATR distances ang SL at TP.",
  "Try to explain it in your own words, then reveal the lesson.": "Ipaliwanag muna sa sarili mong salita, saka buksan ang lesson.",
  "Reveal lesson & question": "Buksan ang lesson at tanong",
  "RECALL FIRST": "BALIKAN MUNA",
  "LEARNED": "NATUTUHAN",
  "hidden-future exercise": "practice na nakatago ang susunod na candles",
  "Visible through": "Data hanggang",
  "future hourly bars revealed. No rewards or health effects.": "susunod na hourly candles ang nabuksan. Walang EXP o HP effect.",
  "Current paper drawdown": "Kasalukuyang paper drawdown",
  "largest recorded": "pinakamalaking recorded drawdown",
  "Not a real-time mark-to-market measure.": "Closed results lang ang basehan, hindi live unrealized P&L.",
  "Signed in as": "Naka-sign in bilang",
  "Missions and lessons save to your private cloud record. A changed cloud revision stops stale writes.": "Sa private cloud record mo naka-save ang missions at lessons. Pinipigilan ang stale writes kapag nagbago ang cloud revision.",
  "Your password goes only to managed Neon Auth through this app's secure sign-in endpoint. Never use an exchange API key here. Existing local progress is merged, not erased.": "Managed Neon Auth ang tumatanggap ng password sa secure sign-in endpoint. Huwag maglagay ng exchange API key dito. Pinagsasama ang progress; hindi binubura ang local records.",
  "Email from your connected GitHub account": "Email ng connected GitHub account mo",
  "PaperPit password (create a new one for this app)": "PaperPit password · gumawa ng sarili para sa app na ito",
  "Verify email or recover account": "I-verify ang email o i-recover ang account",
  "DOCUMENTED HABITS SCORE": "SCORE NG DOCUMENTED HABITS",
  "Opening-minute exit touch may predate the immediate entry; timing cannot be verified.": "Puwedeng nauna sa entry ang exit touch sa opening minute; hindi ma-verify ang sequence.",
  "Practice using past market moves": "Practice gamit ang past market moves",
  "No win bonus.": "Walang win bonus.",
  "Planned loss": "Planned na loss",
  "LIVE TRAINING MISSION": "KASALUKUYANG PAPER MISSION",
  "Past price movement": "Galaw ng past prices",
  "zero risk": "fake money lang",
  "Trade history": "Mga dating trades",
  "advanced filters": "karagdagang filters"
});
Object.assign(copy.phrases,{'Choose a setup above. You can trade at any hour; one mission at a time.':'Gumawa ng plano sa itaas. Puwede anumang oras; isang mission muna bago ang susunod.','Sign in and account settings':'Account at save settings','Live teaching overlay':'Visual guide sa chart','No trades yet':'Wala pang trades','above':'sa taas ng','below':'sa ibaba ng'});
Object.assign(copy.phrases,{'Refresh chart data before preparing an entry.':'Hintayin o i-refresh muna ang chart data bago maghanda ng entry.'});
Object.assign(copy.phrases,{
  "YOUR BEGINNER LEARNING PATH": "IYONG BEGINNER LEARNING PATH",
  "About this learning path & sources": "Tungkol sa lessons at sources",
  "PRACTICE WITHOUT WAITING": "PRACTICE SA PAST DATA",
  "MEASURE YOUR PROCESS": "BALIKAN ANG PROSESO",
  "Become a disciplined trader.": "Sanayin ang disiplina sa trading.",
  "RESULTS ARE FEEDBACK": "MATUTO SA BAWAT RESULTA",
  "Battle journal & replays": "Journal at mga dating plano",
  "Previous journal": "Mas lumang journal",
  "No legacy plans found on this browser.": "Walang mas lumang manual plans sa browser na ito.",
  "KEEP YOUR PROGRESS": "INGATAN ANG PROGRESS",
  "TRANSPARENT RULES": "MALINAW NA TRAINING RULES",
  "KEEP THESE RULES CLOSE": "BALIKAN ANG MGA HABITS",
  "A drawdown measures decline from the recorded closed-equity peak.": "Drawdown ang pagbaba mula sa pinakamataas na recorded closed balance.",
  "A training guideline; gaps can exceed the planned loss.": "Practice guideline lang; puwedeng lumampas ang gap loss sa plano.",
  "A review is recorded, not automatically graded for insight.": "Naka-save ang reflection; hindi awtomatikong sinusukat ang lalim ng sagot.",
  "No closed positions to score. You can learn and review without opening a trade.": "Wala pang closed result para sa score. Puwedeng mag-lesson at review kahit walang trade.",
  "Write entry, SL, TP and a reason before entering.": "Isulat muna ang entry, SL, TP at dahilan bago pumasok.",
  "Do not replace a plan with a social-media tip.": "Huwag palitan ang plano dahil lang sa social-media tip.",
  "Do not confuse margin or collateral with the loss at SL.": "Ihiwalay ang margin sa planned loss sa SL.",
  "Keep original exits and accept a planned loss.": "Sundin ang original exits at tanggapin ang planned loss.",
  "Do not move an invalidation farther away just to avoid being wrong.": "Huwag ilayo ang SL para lang maiwasang tanggapin ang mali.",
  "Review a loss before considering a separate setup.": "Balikan muna ang loss bago mag-isip ng hiwalay na setup.",
  "Do not double risk simply to recover what you lost.": "Huwag doblehin ang risk para lang bumawi.",
  "Allow for fees, spread, slippage and venue-specific funding.": "Maglaan para sa fees, spread, slippage at venue-specific funding.",
  "Do not treat gross targets as guaranteed net profit.": "Hindi guaranteed net profit ang gross target.",
  "Record and review wins, losses and uncertain outcomes.": "Itala at balikan ang wins, losses at uncertain results.",
  "Do not erase bad results or assume the favorable candle order.": "Huwag burahin ang losses o ipagpalagay ang paborableng candle sequence.",
  "Verify current platform rules and protect passwords, keys and 2FA.": "I-verify ang current platform rules at protektahan ang passwords, keys at 2FA.",
  "Do not share seed phrases or trust unexpected support links.": "Huwag mag-share ng seed phrase o basta magtiwala sa support links.",
  "Choose liquid markets you understand and check source timestamps.": "Pumili ng market na naiintindihan mo at may sapat na liquidity; i-check ang oras ng data.",
  "Do not chase unfamiliar tokens because of hype or stale news.": "Huwag humabol sa hindi kilalang token dahil sa hype o lumang news.",
  "Notice fatigue, distraction, FOMO and overconfidence.": "Pansinin kung pagod, distracted, takot maiwan o sobrang kumpiyansa.",
  "Do not treat trading as an obligation; no trade is a valid choice.": "Hindi obligasyon ang trading. Valid ang piliing maghintay.",
  "Gamitin ang paper practice to evaluate a repeatable process.": "Gamitin ang paper practice para suriin ang prosesong kaya mong ulitin.",
  "DO ✓": "GAWIN ✓",
  "DON’T ×": "IWASAN ×",
  "Plan locked": "Naka-lock ang plano",
  "Entry pending": "Hintay entry",
  "Position active": "May open position",
  "Result / review": "Resulta / review",
  "Immediate entry": "Market paper entry",
  "Signed in as": "Naka-sign in bilang",
  "Dollar risk": "Risk sa USD",
  "R multiple": "R multiple · result ÷ risk",
  "Notional": "Notional · exposure",
  "Act as a patient Taglish paper-trading tutor. Analyze my attached annotated chart visually and cross-check against the supplied numbers. This is educational practice, not a request for a guaranteed signal.": "Maging mahinahong Taglish paper-trading tutor. Suriin ang attached annotated chart at i-cross-check sa ibinigay na numbers. Practice ito; walang hinihinging guaranteed signal.",
  "Explain: 1) observable trend and uncertainty; 2) support/resistance with visual references; 3) Long, Short and Wait scenarios with clear invalidation; 4) entry vs confirmation, SL, TP and net reward/risk; 5) one short lesson and a comprehension question. Identify numbers you cannot read; do not invent candles, probabilities, news, backtests or order-flow data. No automatic execution. If discussing news, verify separately with current web sources and timestamps. The chart cannot predict a guaranteed winner.": "Ipaliwanag: 1) nakikitang trend at uncertainty; 2) support/resistance na may visual references; 3) Long, Short at Wait scenarios at kailan mali ang plano; 4) entry vs confirmation, SL, TP at net reward/risk; 5) isang maikling lesson at tanong. Sabihin kung hindi mabasa ang number; huwag mag-imbento ng candles, probabilities, news, backtests o order flow. Walang automatic execution. I-verify nang hiwalay ang news gamit ang current sources at timestamps. Walang guaranteed winner sa chart."
});
copy.translations.t_e477528a4ac1='Naka-lock ang plano. Hindi mababago ang risk at exits.';copy.translations.t_83e7a9ba0bc9='Paper market entry sa reference ';
Object.assign(copy.phrases,{
  "← Back": "← Bumalik",
  "Next →": "Susunod →",
  "Finish ✓": "Tapos na ✓",
  "Close walkthrough": "Isara ang walkthrough",
  "Checking Neon cloud connection…": "Chine-check ang cloud connection…",
  "OBSERVE → PLAN → PRACTICE": "SURIIN → MAGPLANO → MAG-PRACTICE",
  "Choose your arena": "Piliin ang coin na aaralin",
  "MARKET OVERVIEW": "CONTEXT NG CHART",
  "These three are not aligned: the trend rule says mixed / ranging.": "Hindi aligned ang tatlo: mixed o ranging ang rule-based trend.",
  "AI chart review with ChatGPT Plus": "Manual chart review gamit ang ChatGPT Plus",
  "How are these suggestions calculated?": "Paano kinukuwenta ang scenarios?",
  "Last candle still forming. Swipe chart on phone.": "Forming pa ang last candle. I-swipe ang chart sa phone.",
  "Selected coin candlestick chart": "Candlestick chart ng napiling coin",
  "Chart tools": "Mga chart tools",
  "Chart lesson": "Lesson tungkol sa chart"
});
Object.assign(copy.translations,{
t_7704bfd46b0a:'+'+contentRules.rewards.lesson+' EXP',t_01fdde855627:'Tapos ang knowledge check. +'+contentRules.rewards.lesson+' EXP.',t_14bf0b167e32:'SUSUNOD NA STEP · +'+contentRules.rewards.lesson+' EXP',t_196327f445f9:'Maikling lesson · +'+contentRules.rewards.lesson+' EXP',t_33dd884fb39e:'Tama — tapos ang lesson, +'+contentRules.rewards.lesson+' EXP. ',t_9792712a1fd1:'+'+contentRules.rewards.profitableTp+' win EXP · ',t_8da3728eee69:' · +'+contentRules.rewards.review+' review EXP',t_e7c9608f164d:'I-save ang review · +'+contentRules.rewards.review+' EXP',t_281439363889:'Na-save ang review. +'+contentRules.rewards.review+' EXP.',t_ba8df2fc6758:'Full HP · bawat damage ay bumabalik matapos ang '+contentRules.health.regenHours+' hours',t_06bae9bf1abf:' Lampas sa '+contentRules.risk.warnFraction*100+'% practice guideline ang planned risk.',t_832dfa187311:'Kailangan muna ng '+contentRules.timing.minimumTrades+' trades sa '+contentRules.timing.minimumDays+' PH dates bago magkumpara ng oras.',t_e6fedacf84b3:'Kailangan ng '+contentRules.timing.minimumBinTrades+' trades sa bawat isa ng '+contentRules.timing.minimumBins+' magkakaibang '+contentRules.timing.binHours+'-hour PH windows.'});
Object.assign(copy.translations,{
  "t_08500a38d4af": "Kulang ang HP para sa planned SL damage. Bawasan ang dollar risk.",
  "t_65264a094d6b": "Hindi matukoy ang event sequence kapag kulang o malabo ang market data.",
  "t_c0940ac236dc": "Buksan ang Paper Arena at pumili ng coin. Basahin ang chart context; hindi pa pumapasok sa market ang scenario.",
  "t_ff7b3a10e961": "Natapos ang exercise nang walang exit. Hindi panalo ang unfinished position.",
  "t_3926125b7933": "Simulated ang balance. Training loss ang basehan ng HP at learning ang gantimpala ng EXP. Nasa header ang account at save status.",
  "t_a4bb171555a0": "Magsimula sa learning path. Balikan muna ang tanong, saka buksan ang lesson at quiz. May paliwanag at retry ang maling sagot; hindi kailangan ng trade.",
  "t_db7a6b255b03": "Pumili ng BTC, ETH o SOL. Kraken spot reference ang gamit sa paper simulator. I-check ang freshness; puwedeng iba ang futures fill.",
  "t_364b6b5a2dae": "Gamitin ang EMA, support/resistance at candle inspection para matuto. Rule-based ang built-in tutor; hiwalay at manual ang ChatGPT review.",
  "t_230912b1325f": "Pumili ng unlocked entry mode at basahin ang SL, TP, dollar risk, margin at HP. Hindi nag-o-open ng trade ang tour; kailangan ng hiwalay na consent.",
  "t_23e806c1c1a0": "Pagkatapos ng closed result, isulat ang nangyari at natutuhan. Uncertain ang hindi malinaw na history; hindi iyon awtomatikong win.",
  "t_0066c063108d": "Recorded plans, risk, costs, reviews at post-loss sizing ang score. Basahin ang formula at habits. Magkaiba ang profit at discipline.",
  
  "t_f1830c1c4596": "I-verify muna ang email para sa cloud sync",
  "t_74adf6a7ddec": [
    "Sa history mo, ",
    ":00–",
    ":00 PHT ang may pinakamataas na average net R (",
    "R sa ",
    " trades). Descriptive lang; hindi prediction. Puwede pa ring mag-trade anumang oras."
  ],
  "t_4daa953dd19a": [
    "",
    " ang naabot sa historical exercise. Price return ",
    "% bago costs. Replay lang; walang live performance credit."
  ],
  "t_93eb5ba6cf6b": [
    "",
    " sa ",
    " closed positions ang sample. ",
    " may review; ",
    " pasok sa configured practice risk guideline."
  ]
});
Object.assign(copy.phrases,{'These are simulated levels, not a verified exchange fill.':'Simulated levels lang ito, hindi verified exchange fill.'});
Object.assign(copy.phrases,{"Learn the market.":"Aralin ang market.","Matuto the market.":"Aralin ang market.","Master your process.":"Sanayin ang proseso.","YOUR NEXT MOVE STARTS WITH A PLAN":"PLANO MUNA BAGO PUMASOK","MEET YOUR TRAINING GUIDE":"IYONG TRAINING GUIDE","CHOOSE YOUR NEXT OBJECTIVE":"PILIIN ANG SUSUNOD NA STEP","Your training path":"IYONG LEARNING PATH","Clear decisions.":"Malinaw na desisyon.","Start guided training":"Simulan ang guided practice","Explore paper arena":"Buksan ang Paper Arena","Build your foundations":"Palalimin ang basics","VERIFIED MISSIONS":"NA-VERIFY NA MISSIONS","Uncertain results excluded":"Hiwalay ang uncertain results","After configured cost estimates":"Bawas na ang chosen cost allowance","Observed results, not a prediction":"Past results, hindi prediction","Documented habits · see Discipline":"Recorded habits · tingnan ang Discipline","PERSONAL PATTERNS · PHT":"SARILING PATTERNS · PHT","When do you trade best?":"May pattern ba sa oras ng trades mo?","Current sample:":"Kasalukuyang sample:","trades across":"trades sa","COLLECTING DATA":"KINOKOLEKTA PA ANG DATA","One active mission":"Isang mission muna bago ang susunod","lessons complete":"basic checks ang tapos"});
const originalTranslations=Object.fromEntries(Object.entries(copy.translations).map(([id,text])=>[copy.legacy[id],text]));
const sortedPhrases=Object.entries(copy.phrases).sort((a,b)=>b[0].length-a[0].length);
copy.internal=id=>copy.legacy[id];
copy.userText=text=>{text=String(text??'');const exact=originalTranslations[text];if(exact)return exact;for(const [from,to] of sortedPhrases)if(from!==to&&!text.includes(to))text=text.split(from).join(to);return text};
copy.markup=text=>text.split(/(<[^>]+>)/g).map((part,i)=>i%2?part.replace(/(aria-label|title|placeholder)="([^"]*)"/g,(_,attr,value)=>attr+'="'+copy.userText(value)+'"'):copy.userText(part)).join('');
copy.raw=id=>{const value=copy.translations[id]||copy.legacy[id];return typeof value==='string'?copy.markup(value):value};
copy.format=(id,...args)=>(copy.translations[id]||copy.legacy[id]).reduce((text,part,i)=>text+(i?String(args[i-1]):'')+copy.markup(part),'');

copy.shellOverrides={
'REAL MARKET DATA':'REAL PRICES · PAPER EXECUTION · WALANG REAL MONEY',
'Entry, TP, SL, margin':'Entry, SL, TP at margin — tig-isang simpleng paliwanag.',
'Choose a coin, review':'Pumili ng coin, basahin ang scenario at itakda ang risk.',
'Review the result. Earn':'Balikan ang result. May EXP sa learning at honest review.',
'Trade anytime. We will':'Puwedeng mag-practice anumang oras. Walang pinipilit na trading schedule.',
'Rule-based scenarios from':'Scenarios mula sa closed hourly candles. Practice ideas lang, hindi prediction o validated strategy.',
'This tutor uses fixed':'Rules ang gamit ng tutor, hindi AI model. Para sa AI review: i-download ang annotated chart, kopyahin ang prompt at i-attach sa ChatGPT. Manual handoff ito; walang automatic API charge.',
'AI can misread charts.':'Puwedeng mali ang basa ng AI sa chart. Humingi ng paliwanag, uncertainty at verified sources sa news. Walang garantiyang panalo.',
'Optional in-app AI example':'Optional API example, checked Oct 27, 2026: GPT-5.4 mini ay $0.75/1M input at $4.50/1M output tokens. Sa halimbawang 10,000 input kasama image + 1,500 output, nasa $0.0143/review o $4.28/300 reviews. Puwedeng madagdagan sa actual tokens, reasoning, retries, search at hosting. Walang paid AI na naka-enable. ',
'Trend uses EMA20/EMA50':'Closed hourly trend, recent support/resistance at ATR ang basehan ng rule-based scenarios. May sariling confirmation at retest ang breakout mode. Walang win probability na ipinapangako.',
'Review every field.':'Basahin ang bawat field. Naka-lock ang original plan kapag nagsimula ang position.',
'A limit plan waits':'Hinihintay ng limit plan ang future touch sa napiling price.',
'Prepare fetches a fresh':'Kumukuha ng fresh bid/ask reference ang Prepare. Practice levels ang initial SL at TP; i-review ang risk bago ang hiwalay na confirmation.',
'Estimated fees/slippage':'Cost allowance lang ang fees/slippage. Estimate lang ang liquidation; walang mark-price o funding execution feed. Full-position exit ang TP.',
'Enter entry, SL':'Ilagay ang entry, SL at TP para makita ang planned risk at HP damage.',
'No real orders.':'Walang real order. Pareho ang learning rules; hindi pinapataas ng leverage ang win probability.',
'Real historical candles':'Real past candles, nakatago ang future bars. Hiwalay ito sa positions: walang EXP, HP damage o balance change.',
'18 bite-sized lessons':'May 18 maiikling lessons sa 6 units. Matuto nang hindi nagbubukas ng trade.',
'+10 EXP once per lesson.':'Isang beses lang ang EXP sa bagong lesson. Para sa recall ang reviews. Hindi nababawasan ang HP sa maling quiz answer.',
'Know the coin, entry':'Alamin ang coin, entry condition, SL, TP, costs, risk at size. Suriin kung plano o impulse ang basehan.',
'Keep the original record':'Panatilihin ang original record, kuwentahin ang net R at balikan ang wins at losses. Hindi kailangan ng bagong trade para matuto.',
'Adapted and paraphrased':'Inangkop mula sa ibinigay mong Beginner Crypto Trader Guide. Spot ang focus ng reference; futures/perps paper mechanics ang PaperPit. Guidelines lang ang practice periods at risk percentages, hindi proof ng safety o live readiness.',
'A transparent score from':'Recorded habits ang score. Puwedeng disiplinado ang isang planned loss at mahina ang risk ng isang winning trade.',
'Average across your latest':'Average ng recent closed positions, kasama ang conservative outcomes. Hindi kasama ang pending/cancelled plans. Walang score kung wala pang closed position.',
'The app enforces locked':'Naka-lock ang exits at may written plan. Hindi kayang i-verify ng app ang emotions, exchange security o lahat ng real-world behavior. Ang score ay hindi prediction o permission na mag-live.',
'Private reflection for':'Reflection lang sa visit na ito. Walang dagdag score ang mga checkbox at hindi nito vine-verify ang behavior.',
'Each lesson has a knowledge':'May knowledge check bawat lesson. Isang beses lang ang learning EXP. Walang pressure na mag-trade.',
'Visual rewards only.':'Cosmetic lang ang badges. Configured levels ang may feature caps; hindi proof of skill o safety ang unlock.',
'Immutable plans, recorded':'Nananatili ang original plans, events at reflection. Hindi ito verified competitive leaderboard.',
'Older manually recorded':'Nananatiling hiwalay ang older manual plans. Hindi sila kasama sa EXP, HP, automated stats o timing insights.',
'Use your existing ChatGPT':'Gamitin ang ChatGPT Plus para sa manual current-web research. Kopyahin ang coin snapshot at humingi ng linked sources, facts, hypotheses at reasons to wait.',
'In-app news search':'Walang automatic in-app news search. Source sites ang binubuksan; hindi gumagawa ng pekeng headlines.',
'Check when the event':'I-check ang event time at original source.',
'Macro events and official':'Official macro announcements. I-convert ang event time sa PHT.',
'News context and a valid':'Magkaiba ang news context at valid entry condition.',
'Back up the full':'I-backup ang trades, HP timers, EXP at lessons. Dinadagdag ng import ang missing records; hindi nito binubura ang losses.',
'Browser storage can':'Puwedeng ma-clear o ma-edit ang browser storage. Personal training ito, hindi tamper-proof competition. Mag-export bago lumipat ng browser o device.',
'100 HP. Net losing':'Nababawasan ang HP base sa net loss bilang bahagi ng balance sa entry. Makikita ang configured rules sa risk settings.',
'Each damage recovers':'Bawat bawas sa HP ay may sariling recovery timer. Hindi nagpapagaling ng HP ang win.',
'No new mission if':'Walang bagong position kung hindi kayang takpan ng HP ang planned risk.',
'One open mission':'Isang open position o pending plan lang, kasama ang uncertain outcomes.',
'Verified TP profit:':'May hiwalay na EXP para sa closed plan, profitable TP, learning at review. Hindi katumbas ng trading skill ang EXP.',
'Unfilled, cancelled':'Walang win bonus ang unfilled, cancelled, replay o uncertain outcomes.',
'Closed 1-minute candles':'Closed minute candles ang basehan. Available history ang chine-check sa pagbalik. Uncertain ang missing o ambiguous data.',
'TP and SL in one':'Hindi iniimbento ang touch order kapag sabay sa isang candle ang TP at SL.',
'Anytime trading. Timing':'Anytime ang practice. Sapat na personal history muna bago magkaroon ng timing observations; hindi ito prediction.',
'Reference quote valid':'Maikli lang ang validity ng reference quote. Kapag expired, bagong preview at confirmation ang kailangan. Walang real exchange order. Uncertain ang ambiguous entry-minute exit.',
'I can explain':'Kaya kong ipaliwanag ang entry at invalidation.',
'I accept the planned':'Tanggap ko ang dollar risk at posibleng gap.',
'I am alert':'Alert ako at hindi humahabol ng win o bumabawi ng loss.',
'I am comfortable':'Okay sa akin ang piliing huwag mag-trade.'
};
copy.shell=copy.shell.replace(/>([^<>]+)</g,(whole,text)=>{const match=Object.entries(copy.shellOverrides).find(([prefix])=>text.trim().startsWith(prefix));return match?'>'+match[1]+'<':whole});

copy.shell=copy.markup(copy.shell);

/* BILINGUAL_CONTENT_START — all display copy stays in this file. */
copy.localeUI={cannotSave:'Hindi ma-save nang ligtas ang wika at draft. I-check ang browser storage at subukan ulit.',label:'Language / Wika',title:'Wika ng app',help:'Piliin ang Tagalog o English. Pareho ang lessons, progress at trading rules.',apply:'I-save ang wika',saving:'Sine-save ang wika…',browser:'Naka-save ang wika sa browser na ito.',cloud:'Naka-save ang wika sa account mo.',fallback:'Sa browser muna naka-save ang wika. I-save ulit dito kapag available na ang cloud.',invalid:'Piliin ang Tagalog o English.',titleText:'PaperPit: Trading Academy'};
copy.arena={currentPrice:asset=>'Kasalukuyang '+asset+' price',priceSource:'Kraken spot reference · maaaring iba ang futures price',priceUpdated:time=>'Na-update '+time+' PHT',priceStale:'Luma na ang reference. I-refresh bago magdesisyon.',priceUnavailable:'Walang available na current price. I-check muli.',market:'Market details',tutor:'Chart Tutor: Paano basahin ang chart na ito',contextLabel:'Account, oras at practice reminder',suggested:'Suggested plan',disclaimer:'Suggestion lang ito, hindi garantiya.',explain:'Tingnan ang paliwanag',why:'Bakit ito ang plan?',use:'Gamitin ang suggested plan',empty:'Wala pang valid scenario. I-refresh ang market; huwag manghula ng levels.',source:'Rule-based ang source: closed hourly candles, EMA trend, recent support/resistance at ATR. Walang live AI call.',direction:d=>d==='Long'?'Long · kung mag-confirm pataas':'Short · kung mag-confirm pababa',entry:p=>'Entry idea: breakout + retest sa '+p,exits:(s,t)=>'SL idea: '+s+' · TP idea: '+t,context:(trend,s,r,atr)=>'Trend: '+trend+' · Support '+s+' · Resistance '+r+' · ATR '+atr+'.',confirmation:(d,e,t)=>'Hintayin ang closed-hour confirmation at retest '+(d==='Long'?'sa ibabaw':'sa ilalim')+' ng '+e+'. TP1 reference '+t+'; full exit ang TP2. Hindi ito enter-now order.',mission:'Live Training Mission',missions:'Mga ongoing paper mission',bubble:n=>'May '+n+' open trades. Buksan ang Live Training Mission',bubbleTitle:'Buksan ang missions',back:'Bumalik sa Paper Arena'};
copy.manualExit={choose:'Pumili ng dahilan',result:(p,h,x)=>'Manual quote exit · Net '+p+' · '+h+' HP damage · +'+x+' EXP',reviewAction:x=>'I-save ang review · +'+x+' EXP',open:'Isara ang paper trade ngayon',title:'I-review ang manual close',reason:'Dahilan ng pag-exit',note:min=>'Maikling paliwanag (hindi bababa sa '+min+' characters)',consent:'Nabasa ko ang net P&L, HP damage at EXP. Isara ang buong simulated position.',confirm:'Kumpirmahin ang close',cancel:'Panatilihing bukas ang trade',refresh:'I-refresh ang exit preview',loading:'Sinusuri ang history at fresh exit quote…',noClose:'Walang manual close na ginawa. Tingnan ang mission status at i-refresh kung kailangan.',saved:'Na-save ang manual paper close.',reference:p=>'Exit reference: '+p,net:p=>'Net paper P&L pagkatapos ng cost allowance: '+p,damage:h=>'HP damage mula sa actual net loss: '+h,exp:(p,r)=>'Close EXP: '+p+' · Maaaring journal-review EXP: '+r,policy:(max,seconds)=>'Manual profit bonus: proportional sa net gain laban sa planned net TP reward, hanggang '+max+' EXP. Kailangan ng '+seconds+'s hold para sa EXP; puwedeng magsara bago nito. Walang automatic completion o TP-hit EXP. Walang EXP na ibabawas dahil sa maagang cut loss.',model:'Long closes sa sell bid; Short sa buy ask. Spot reference at configured cost allowance lang ito, hindi totoong exchange fill. Hindi mababago ang original entry, SL at TP.',journal:(reason,note)=>'Manual close · '+reason+' · '+note,event:(reason,price)=>'Manual paper close: '+reason+' at '+price+'.',reasons:{'take-profit':'Kunin ang profit nang maaga','cut-loss':'Bawasan ang lugi','setup-invalidated':'Hindi na valid ang setup','reduce-risk':'Bawasan ang exposure / tapusin ang session'},errors:{active:'Active at filled na position lang ang puwedeng i-manual close. Tingnan ang updated mission status.',quote:'Expired o invalid ang exit quote. I-refresh ang preview at tanggapin ulit.',history:'Hindi pa ligtas ang manual exit: may kulang na history, TP/SL touch o updated mission status. I-check ang mission; hindi io-override ang naunang exit.',reason:'Pumili ng exit reason at magsulat ng maikling paliwanag.',save:'Hindi available ang save. Subukan ulit kapag maayos ang storage/cloud sync.',record:'Invalid ang manual-close record.'}};
copy.bubble={settings:'Posisyon ng open-trades bubble',help:'I-drag para ilipat. Tap, Enter o Space para buksan ang missions. Kapag naka-focus, arrow keys ang panglipat.',local:'Sa browser/device na ito lang naka-save ang posisyon. Hindi nito binabago ang trades o cloud progress.',reset:'I-reset ang posisyon',saved:'Na-save ang posisyon sa browser na ito.',unsaved:'Dito muna sa session ang posisyon; hindi available ang browser save.'};
copy.header={accountHelp:{attention:'Subukan ang Retry. Kung hindi pa rin ma-save, buksan ang Save & settings para makita ang detalye.',verify:'Buksan ang Save & settings para i-verify ang email.',checking:'Sandali habang kinukuha ang account status.',syncing:'Hinihintay ang kumpirmasyon ng cloud save.',saved:'Naka-sync ang paper training progress sa account.'},group:'Paper account at learning progress',balance:'Paper balance',fake:'Fake money',level:'Trader level',exp:'EXP progress',balanceDefinition:'USD paper cash ito: starting balance + realized net P/L. Hindi kasama ang unrealized P/L.',available:'Available balance · estimate',margin:'Simulated margin na naka-lock',unrealized:'Unrealized net P/L · estimate',availableDefinition:'Available estimate = paper balance minus margin ng filled open positions. Hindi ito kapalit ng balance na gamit sa risk sizing.',pnlDefinition:'Indicative spot-reference net P/L, kasama ang configured cost allowance. Hindi equity ang balance. Ang ₱ sa risk preview ay conversion lang ng USD.',unavailable:'Hindi available: i-check ang price/history',ranks:{rookie:'Rookie',scout:'Scout',strategist:'Strategist'},balanceAria:(amount,currency)=>'Paper balance: '+amount+' '+currency+'. Fake money.',levelValue:(n,rank)=>'Lv '+n+' · '+rank,progress:(x,y)=>x+'/'+y+' EXP',levelAria:(n,rank,x,y,max)=>'Level '+n+', '+rank+'. '+(max?'Max practice tier.':x+' sa '+y+' EXP.'),total:x=>'Kabuuang earned EXP: '+x,max:'Max practice tier',maxUnlock:'Naabot na ang pinakamataas na practice tier sa kasalukuyang rules. Hindi ito patunay ng readiness sa real money.',unlock:(n,leverage,extras)=>'Sa Lv '+n+': hanggang '+leverage+'× leverage cap'+(extras?' · '+extras:'')+'.',orders:{market:'market entry',limit:'limit entry',breakout:'breakout + retest'},research:'market research',funding:'funding information',separator:' · ',account:'Account at cloud save',checkingName:'Chine-check ang account…',retry:'Retry cloud save',sync:'I-sync ngayon',settings:'Buksan ang Save & settings',status:{checking:'Chine-check ang sign-in at cloud save…',verify:'I-verify ang email para ma-enable ang cloud save.',syncing:'Sine-save sa cloud…',attention:'Hindi pa na-save sa cloud. I-tap ang Retry.',saved:'Cloud saved'},accountAria:(name,status)=>name+'. '+status+'. Buksan ang account details.'};
const filipinoContent=Object.fromEntries(['safety','reminder','welcome','common','glossary','errors','concepts','risk','ui','walkthrough','localeUI','arena','manualExit','bubble','header'].map(key=>[key,copy[key]]));
const englishContent={
 header:{accountHelp:{attention:'Try Retry. If saving still fails, open Save & settings for details.',verify:'Open Save & settings to verify your email.',checking:'Please wait while account status loads.',syncing:'Waiting for cloud-save confirmation.',saved:'Your paper training progress is synced to this account.'},group:'Paper account and learning progress',balance:'Paper balance',fake:'Fake money',level:'Trader level',exp:'EXP progress',balanceDefinition:'USD paper cash: starting balance + realized net P/L. Unrealized P/L is excluded.',available:'Available balance · estimate',margin:'Simulated margin reserved',unrealized:'Unrealized net P/L · estimate',availableDefinition:'Available estimate = paper balance minus margin on filled open positions. It does not replace the balance used for risk sizing.',pnlDefinition:'Indicative spot-reference net P/L includes the configured cost allowance. Balance is not equity. PHP in the risk preview is a USD display conversion.',unavailable:'Unavailable: check price/history',ranks:{rookie:'Rookie',scout:'Scout',strategist:'Strategist'},balanceAria:(amount,currency)=>'Paper balance: '+amount+' '+currency+'. Fake money.',levelValue:(n,rank)=>'Lv '+n+' · '+rank,progress:(x,y)=>x+'/'+y+' EXP',levelAria:(n,rank,x,y,max)=>'Level '+n+', '+rank+'. '+(max?'Maximum practice tier.':x+' of '+y+' EXP.'),total:x=>'Total earned EXP: '+x,max:'Max practice tier',maxUnlock:'You reached the highest practice tier under the current rules. This does not establish real-money readiness.',unlock:(n,leverage,extras)=>'At Lv '+n+': leverage cap up to '+leverage+'×'+(extras?' · '+extras:'')+'.',orders:{market:'market entry',limit:'limit entry',breakout:'breakout + retest'},research:'market research',funding:'funding information',separator:' · ',account:'Account and cloud save',checkingName:'Checking account…',retry:'Retry cloud save',sync:'Sync now',settings:'Open Save & settings',status:{checking:'Checking sign-in and cloud save…',verify:'Verify your email to enable cloud save.',syncing:'Saving to cloud…',attention:'Not saved to cloud. Tap Retry.',saved:'Cloud saved'},accountAria:(name,status)=>name+'. '+status+'. Open account details.'},

 bubble:{settings:'Open-trades bubble position',help:'Drag to move. Tap, Enter or Space to open missions. When focused, use arrow keys to move.',local:'Position is saved on this browser/device only. Trades and cloud progress are unchanged.',reset:'Reset bubble position',saved:'Position saved on this browser.',unsaved:'Position kept for this session; browser saving is unavailable.'},
 manualExit:{choose:'Choose an exit reason',result:(p,h,x)=>'Manual quote exit · Net '+p+' · '+h+' HP damage · +'+x+' EXP',reviewAction:x=>'Save review · +'+x+' EXP',open:'Close paper trade now',title:'Review manual close',reason:'Exit reason',note:min=>'Brief explanation (at least '+min+' characters)',consent:'I reviewed net P&L, HP damage and EXP. Close the entire simulated position.',confirm:'Confirm close',cancel:'Keep trade open',refresh:'Refresh exit preview',loading:'Checking history and a fresh exit quote…',noClose:'No manual close was made. Check the mission status and refresh if needed.',saved:'Manual paper close saved.',reference:p=>'Exit reference: '+p,net:p=>'Net paper P&L after cost allowance: '+p,damage:h=>'HP damage from actual net loss: '+h,exp:(p,r)=>'Close EXP: '+p+' · Eligible journal-review EXP: '+r,policy:(max,seconds)=>'Manual profit bonus scales with net gain relative to planned net TP reward, up to '+max+' EXP. A '+seconds+'s hold is required for EXP; you may close sooner. No automatic completion or TP-hit EXP. Cutting a loss early does not subtract EXP.',model:'Long exits at the sell bid; Short at the buy ask. Spot reference plus configured cost allowance only, not an exchange fill. Original entry, SL and TP remain unchanged.',journal:(reason,note)=>'Manual close · '+reason+' · '+note,event:(reason,price)=>'Manual paper close: '+reason+' at '+price+'.',reasons:{'take-profit':'Take profit early','cut-loss':'Cut the loss','setup-invalidated':'Setup invalidated','reduce-risk':'Reduce exposure / end session'},errors:{active:'Only an active filled position can close manually. Check its updated status.',quote:'Exit quote is expired or invalid. Refresh the preview and accept again.',history:'Manual exit is not safe yet: incomplete history, a TP/SL touch or an updated mission status. Check the mission; an earlier exit cannot be overridden.',reason:'Choose an exit reason and write a brief explanation.',save:'Saving is unavailable. Retry when local/cloud storage is working.',record:'Invalid manual-close record.'}},

 arena:{currentPrice:asset=>'Current '+asset+' price',priceSource:'Kraken spot reference · futures prices can differ',priceUpdated:time=>'Updated '+time+' PHT',priceStale:'Stale reference. Refresh before making a decision.',priceUnavailable:'Current price unavailable. Check again.',market:'Market details',tutor:'Chart Tutor: How to read this chart',contextLabel:'Account, time and practice reminder',suggested:'Suggested plan',disclaimer:'A suggestion only. No outcome is guaranteed.',explain:'View explanation',why:'Why this plan?',use:'Use suggested plan',empty:'No valid scenario yet. Refresh the market; do not invent levels.',source:'Rule-based source: closed hourly candles, EMA trend, recent support/resistance and ATR. No live AI call.',direction:d=>d==='Long'?'Long · if upward confirmation occurs':'Short · if downward confirmation occurs',entry:p=>'Entry idea: breakout + retest at '+p,exits:(s,t)=>'SL idea: '+s+' · TP idea: '+t,context:(trend,s,r,atr)=>'Trend: '+trend+' · Support '+s+' · Resistance '+r+' · ATR '+atr+'.',confirmation:(d,e,t)=>'Wait for closed-hour confirmation and a retest '+(d==='Long'?'above':'below')+' '+e+'. TP1 reference '+t+'; TP2 exits the full position. This is not an enter-now order.',mission:'Live Training Mission',missions:'Ongoing paper missions',bubble:n=>n+' open trades. Open Live Training Mission',bubbleTitle:'Open missions',back:'Back to Paper Arena'},
 reminder:'Practice funds only. No trade is guaranteed to win.',
 localeUI:{cannotSave:'The language and draft could not be saved safely. Check browser storage and try again.',label:'Language / Wika',title:'App language',help:'Choose Tagalog or English. Your lessons, progress and trading rules stay the same.',apply:'Save language',saving:'Saving your language…',browser:'Language saved on this browser.',cloud:'Language saved to your account.',fallback:'Language saved on this browser for now. Save it again here when cloud sync is available.',invalid:'Choose Tagalog or English.',titleText:'PaperPit: Trading Academy'},
 welcome:{label:'WHY PaperPit?',skip:'Skip for now',back:'Back',next:'Next',finish:'Start the first lesson',reopen:'Why PaperPit? Revisit the introduction',slides:[
 {title:'Practice before risking real money',text:'PaperPit combines paper trading and lessons. Prices are real references, but the funds are simulated. No real money or orders are sent to an exchange.'},
 {title:'Why start with paper trading?',text:'Make mistakes using practice funds. Learn to write a plan, set exits and control risk before using real money.'},
 {title:'What are futures and perpetuals?',text:'You trade a contract rather than the coin itself. Go Long when you expect a rise, or Short when you expect a fall. Leverage increases exposure relative to margin. A position can be liquidated when its margin is insufficient.'},
 {title:'Practice only. No promised wins.',text:'Many people lose money with leveraged trading. Lessons, EXP and habit scores do not prove readiness for real money. Start by understanding the risk.'}
 ]},
 common:{close:'Close',more:'Learn more',locked:'Locked',continue:'Continue',back:'Back',wait:'Wait',loading:'Loading data…',signedIn:'Signed in',cloud:'Saved to cloud',local:'Queued for cloud save',unavailable:'Session could not be verified',primaryTour:'App walkthrough — open walkthrough',pages:{lobby:'Trading Ground · Home',arena:'Paper Arena · Practice trade',replay:'Replay Lab · Past market moves',beginner:'Beginner trader · Learn',discipline:'Disciplined trader · Habits',learn:'Skill tree · Risk skills',journal:'Battle journal · Review your plan',research:'Market research · For later',settings:'Save & settings'}},
 glossary:{Leverage:'Exposure relative to your margin; a larger ratio increases the effect of price moves and liquidation risk.',Margin:'Simulated collateral set aside to support a position.',BidAsk:'The bid is the sell reference; the ask is the buy reference. Neither guarantees a futures fill.',EMA:'An average of past prices that gives more weight to recent prices; it can lag behind the market.',ATR:'A measure of recent candle ranges or volatility, not a prediction of direction.',Liquidation:'A forced close when margin no longer meets the venue’s maintenance requirements.',Long:'A position that can profit when price rises and lose when it falls.',Short:'A position that can profit when price falls and lose when it rises.',SL:'Stop-loss: a planned exit when a setup is wrong; its fill price is not guaranteed.',TP:'Take-profit: a planned target exit; costs reduce the net result.',HP:'Health points decrease after closed paper losses. Each damage recovers after '+contentRules.health.regenHours+' hours.',Funding:'A periodic payment between Long and Short holders in perpetual contracts; it can be a cost or a credit.'},
 errors:{update:'Safety rules have changed. Refresh the app before creating a new trade.',concepts:'Finish the five risk concepts before your first trade.',leverage:'This exceeds your level or personal leverage cap.',order:'This order type is locked at your current level.',stop:'A valid Stop Loss is required before continuing.',risk:'Planned risk has reached or exceeded the hard limit. Reduce the dollar risk.',cooldown:'Take a short break after a loss. You can study or review while waiting.',preview:'Open and accept an updated risk preview first.',liqStop:'Move the SL closer to entry: it must precede the liquidation estimate with a buffer.',balance:'There is not enough paper balance for the margin, or not enough HP. Reduce dollar risk and check the position details.',expired:'The quote or risk review has expired. Refresh it and review the new values.'},
 concepts:[
 {title:'1 · Long vs Short',text:'Long means you expect price to rise. Short means you expect it to fall. Either position can lose if price moves against it.',question:'You are Short and the price rises. What happens before costs?',options:['The position loses value','A win is guaranteed','There is no effect']},
 {title:'2 · Leverage',text:'Exposure divided by margin is leverage. With the same margin, higher leverage magnifies the effect of a price move. It does not improve the chance of choosing the right direction.',question:'Higher leverage means…',options:['A higher probability of winning','More exposure and greater liquidation risk','Free extra money']},
 {title:'3 · Margin',text:'Margin is collateral for a position. It is not the same as the planned SL loss. Dollar risk also depends on position size, stop distance and costs.',question:'Margin and the planned SL loss are…',options:['Always equal','Unrelated to position size','Different concepts']},
 {title:'4 · Liquidation',text:'A venue may forcibly close a position when its margin becomes insufficient. Mark price, maintenance tiers, fees, funding and margin mode affect liquidation. PaperPit only estimates it; place the SL before the estimate.',question:'PaperPit’s liquidation estimate is…',options:['A practice estimate, not an exact exchange trigger','A guaranteed exit price','The same as a Stop Loss']},
 {title:'5 · Risk per trade',text:'Planned dollar loss divided by balance is the risk percentage. PaperPit includes your chosen cost allowance in sizing. Gaps or slippage can make the actual loss larger.',question:'On a $200 balance, $2 of planned risk is…',options:['10%','1%','20%']}
 ].map((content,i)=>({...filipinoContent.concepts[i],...content})),
 risk:{heading:'READ THE RISK FIRST',title:'If the SL is reached',planned:'Estimated net loss at the planned SL',notGuaranteed:'The loss limit is not guaranteed: gaps or slippage can worsen the fill.',liquidation:'Liquidation estimate · practice model',liquidationUnavailable:'At 1× Long, the model has no positive liquidation price. You can still lose money.',liquidationNote:'An isolated linear model only. Actual mark prices, tiers, fees, funding and cross-margin rules differ by exchange.',warning:'Warning: this exceeds the practice risk guideline.',accept:'I have read the risk, SL and liquidation estimate. I accept the simulated loss.',confirm:'Confirm paper trade',refresh:'Refresh and review again',cancel:'Back to the plan',estimate:'Estimate only',fxMissing:'No valid PHP rate is available. The ledger uses USD; no conversion will be invented.',fxManual:'Manual PHP display rate — not a live FX quote.'},
 ui:{savedBalance:'Simulated balance',savedXp:'Total training EXP',homeTitle:'Your training.',homeText:'One lesson or one practice decision at a time. You do not need to trade every day.',firstLesson:'Start the five risk concepts',nextLesson:'Continue the beginner lessons',goArena:'Go to the Paper Arena',statusTitle:'Level and training health',practice:'Practice trade',long:'Long · expect a rise',short:'Short · expect a fall',riskMap:'Review risk before confirming',conceptTitle:'Five concepts before your first trade',conceptAction:'Learn the five concepts',conceptDone:'All five concepts completed',lockedSkills:'Upcoming unlocks',introSettings:'Revisit the welcome introduction',settingsRisk:'Personal risk settings',maxLeverage:'Your personal maximum leverage',phpRate:'Optional manual PHP per USD display rate',saveSettings:'Save risk settings',details:'More details',advanced:'Advanced tools · explore when ready',researchLock:'Optional — for later',journalHint:'Habit score measures consistency of documented habits, not whether you win.',reflection:'What is one thing you learned from this trade?',levelHint:'Your level reflects learning progress. It is not proof of trading skill or readiness for real money.',cooldown:'Post-loss break',funding:'Funding information · a possible cost or credit',fundingUnavailable:'There is no live funding feed here. Check the actual rate and schedule at your venue.',walkthrough:'Risk first, then the feature tour',next:'Next',done:'Done',incorrect:'Not quite. Read the explanation and try again.',correct:'Correct. This concept has been saved.',saveFailed:'Could not save. Please try again before continuing.'},
 walkthrough:[
 ['lobby','.home-primary','Understand practice mode first','Your balance is simulated and no real exchange order is sent. Start with risk concepts rather than chasing wins.'],
 ['arena','#conceptGate','Direction, leverage, margin, liquidation and risk','Complete five short checks before your first trade. Wrong answers do not reduce HP.'],
 ['arena','#leverageSafety','Check your leverage cap','Your level and personal setting limit leverage. More exposure magnifies price moves; it does not make a win more likely.'],
 ['arena','#riskPreview','SL and liquidation estimate first','A Stop Loss is required. Review the planned loss and liquidation estimate before confirming. Neither is a guaranteed exchange fill.'],
 ['arena','#planner','Prepare without rushing','Choose a direction and an unlocked entry mode. Read the updated preview and accept it before confirming. This walkthrough never submits a trade.'],
 ['beginner','.study-hero','Learn in short sessions','Use recall cards, quizzes and scheduled reviews. There is no need to open a position just to make progress.'],
 ['discipline','#disciplineOverview','Review habits as well as results','The score describes recorded habits, not a prediction. Losses and uncertain outcomes remain in the journal.'],
 ['settings','#cloudState','Know where your progress is saved',"Account training · cloud sync"]
 ],
 safety:{
 maxProgress:(level,xp)=>`Level ${level} · current highest practice tier · ${xp} total EXP. You can keep learning and reviewing.`,scenarioLock:level=>`Breakout scenarios unlock at Level ${level}. You can study the chart and use an unlocked entry mode in the planner.`,simulatedFill:'. Simulated quote fill only; no order was sent to an exchange.',backup:'Backup and import · learn more',progressText:(done,total)=>`${done} / ${total} lessons learned`,reviewSchedule:(days,retry)=>`Review after ${days.join(', ')} days · retry a missed answer after ${retry} minutes`,marketWaiting:'Chart data is loading or needs refreshing. Wait for a recent reference before preparing an entry.',marketReady:'A recent spot reference is available. You can prepare a plan; this is not a trade recommendation.',xpText:(xp,step)=>`${xp%step} / ${step} EXP · ${xp} total`,hpValue:(hp,max)=>`${hp.toFixed(1)} / ${max} HP`,practiceIntro:'Choose Long or Short, check the SL and TP, then review the risk.',reviewClock:seconds=>seconds?`Fresh review: ${seconds}s remaining. Refresh and accept the new values after expiry.`:'The quote expired. Read without pressure, then refresh before confirming.',cap:(level,cap)=>`Level ${level}: up to ${cap}× under your current risk setting. `,related:'Explore the related beginner lesson',orderName:(type,level,unlocked)=>({market:'Market · fresh reference entry',limit:'Basic limit · wait for the entry price',breakout:'Breakout + retest · wait for confirmation'}[type]+(unlocked?'':` · Locked until Level ${level}`)),maxTier:'This is the highest current practice tier. Higher leverage is not necessary for learning.',footer:'◈ PaperPit ACADEMY · Train your process. Practice anytime. Learn from your own records.',hpShort:hours=>`HP = health points · losses reduce HP; each damage recovers after ${hours}h`,update:'Safety rules have changed. Refresh the app before creating a new trade.',preparing:'Fetching a fresh quote and risk review…',review:'Read the risk before continuing',loss:(usd,php,pct)=>`If filled at the planned SL: estimated loss ${usd}${php?' / '+php:''} (${pct}% of your balance).`,liquidation:v=>`Liquidation estimate: ${v}`,exposure:leverage=>`${leverage}× leverage: with the same margin, a price move has roughly ${leverage}× the effect before costs. It does not increase the chance of winning. With fixed dollar risk, size and stop distance determine the planned loss.`,limits:(warn,block)=>`Warning above ${warn}%; blocked at ${block}% or more.`,unlock:(level,cap)=>`Higher leverage is locked. Level ${level}: up to ${cap}×. Earn EXP through lessons and reviews.`,orders:(limit,breakout)=>`Basic limit: Level ${limit}. Breakout confirmation: Level ${breakout}.`,fx:date=>`PHP display: daily Frankfurter reference, ${date}. Not a live FX quote.`,fxManual:'PHP display: your manual rate from Settings.',details:'Position details',margin:'Margin set aside',exposureLabel:'Notional · total exposure',reward:'Target net reward · estimate',stop:'Stop Loss · planned exit if wrong',target:'Take Profit · planned target',entry:'Entry · simulated reference price',plan:'Plan',cooldown:time=>`Post-loss break: ${time}. You can study while waiting.`,risk:pct=>`Planned risk: ${pct}% of balance`,locked:'Finish the five concepts first. You can inspect the plan while learning.',quote:'Spot-reference paper fill only; there is no actual futures order or liquidation execution engine.',expiry:'The review expired or the plan changed. Open and accept a fresh preview.',acceptFirst:'Read the risk and complete the checks first.',confirmed:'Paper plan saved. No real-money order was sent.',conceptLegacy:'You have an existing trade record. You can revisit the five concepts anytime.',clock:'Asia/Manila · Trade anytime',available:'Practice anytime. Timing suggestions appear only after sufficient personal history.',replay:'Practice with past market moves — simulated funds only.',reflection:'What did you learn? Separate following the plan from the result.',progress:(level,next)=>`Level ${level} → Level ${next} · learning progress, not proof of skill`,hp:hours=>`HP means health points. Each closed-loss damage recovers after ${hours} hours.`,points:'Points from documented habits',remaining:(xp,step)=>`${xp} EXP to the next level · ${step} EXP per level`,noFunding:'Funding is a periodic payment in perpetuals. This practice model has no live funding feed.'
 }
};
const englishLegacy={
 t_4426b4e87fe1:'You do not need to trade constantly. Waiting is part of a good plan.',t_aaa584fbb467:'Price > EMA20 > EMA50: upward trend alignment. Long continuation is a possible scenario.',t_dbb78155e12e:'Price < EMA20 < EMA50: downward trend alignment. Short continuation is a possible scenario.',t_ad083e61fd8d:'Price and moving averages are not aligned. Consider waiting; Long and Short breakouts are separate scenarios, not simultaneous trades.',t_95288ca12bf9:['','× leverage: with the same margin, a 1% price move has roughly a ','% effect on margin before fees. It magnifies the price move, not the chance of winning.'],
 t_1e81d90b6aaa:'Free plan · private cloud record · use your PaperPit sign-in',t_703f7155f795:'Checking cloud connection…',t_7704bfd46b0a:'+'+contentRules.rewards.lesson+' EXP',t_01fdde855627:'Knowledge check complete. +'+contentRules.rewards.lesson+' EXP.',t_14bf0b167e32:'NEXT STEP · +'+contentRules.rewards.lesson+' EXP',t_196327f445f9:'Short lesson · +'+contentRules.rewards.lesson+' EXP',t_33dd884fb39e:'Correct — lesson complete, +'+contentRules.rewards.lesson+' EXP. ',t_9792712a1fd1:'+'+contentRules.rewards.profitableTp+' win EXP · ',t_8da3728eee69:' · +'+contentRules.rewards.review+' review EXP',t_e7c9608f164d:'Save review · +'+contentRules.rewards.review+' EXP',t_281439363889:'Review saved. +'+contentRules.rewards.review+' EXP.',t_ba8df2fc6758:'Full HP · each damage recovers after '+contentRules.health.regenHours+' hours',t_06bae9bf1abf:' Planned risk exceeded the '+contentRules.risk.warnFraction*100+'% practice guideline.',t_832dfa187311:'Timing comparisons need '+contentRules.timing.minimumTrades+' trades across '+contentRules.timing.minimumDays+' PH dates.',t_e6fedacf84b3:'Need '+contentRules.timing.minimumBinTrades+' trades in each of '+contentRules.timing.minimumBins+' different '+contentRules.timing.binHours+'-hour PH windows.'
};
englishLegacy.t_e14ee9a436ad=copy.legacy.t_e14ee9a436ad.map((part,i)=>i===0?part.replace('patient Taglish','patient English-speaking'):part);englishLegacy.t_38703ea4c5dd=copy.legacy.t_38703ea4c5dd.replace('Explain in Taglish.','Explain in English.');
const filipinoShell=copy.shell;
const englishShell="\n<a class=\"skip\" href=\"#content\">Skip to content</a><aside class=\"sidebar\"><a href=\"#lobby\" class=\"logo\"><span>◈</span><div>PaperPit<small>TRADING ACADEMY</small></div></a><div class=\"side-label\">YOUR TRAINING GROUNDS</div><nav aria-label=\"Main navigation\"><a href=\"#lobby\" data-page=\"lobby\">⌂ <span>Trading Ground</span></a><a href=\"#arena\" data-page=\"arena\">◇ <span>Paper arena</span></a><a href=\"#replay\" data-page=\"replay\">▷ <span>Replay lab</span></a><a href=\"#beginner\" data-page=\"beginner\">✦ <span>Beginner trader</span></a><a href=\"#discipline\" data-page=\"discipline\">✓ <span>Disciplined trader</span></a><a href=\"#learn\" data-page=\"learn\">✧ <span>Skill tree</span></a><a href=\"#journal\" data-page=\"journal\">▤ <span>Battle journal</span></a><a href=\"#research\" data-page=\"research\">◎ <span>Market research</span></a><a href=\"#settings\" data-page=\"settings\">⚙ <span>Save & settings</span></a></nav><div class=\"sidebar-bottom\"><span class=\"mode-dot\"></span> PAPER TRAINING ONLY<p>Grow your skill.<br>Protect your capital.</p><small>No real funds. No live orders.</small></div></aside>\n<main id=\"content\"><header class=\"topbar\"><div><span class=\"eyebrow\">PERSONAL TRAINING WORKSPACE</span><h1 id=\"pageTitle\">Trading Ground</h1><button type=\"button\" class=\"tutorial-launch\" data-start-tour>▷ App walkthrough</button></div><div class=\"top-actions\"><a class=\"account-profile\" id=\"accountProfile\" href=\"#settings\" data-state=\"loading\" aria-label=\"Sign in and account settings\"><span class=\"account-avatar\" id=\"accountAvatar\" aria-hidden=\"true\">◈</span><span class=\"account-info\"><strong id=\"accountName\">Checking account…</strong><span id=\"accountEmail\">Restoring your sign-in session</span><span class=\"account-meta\"><span id=\"accountStatus\" role=\"status\">Checking session</span><span class=\"save-status\" id=\"saveStatus\">Local save</span></span></span><span class=\"account-arrow\" aria-hidden=\"true\">↗</span></a><div class=\"clock\"><b id=\"clock\"></b><small>Asia/Manila · Trade anytime</small></div></div></header>\n<div id=\"storageError\" class=\"alert danger\" hidden></div>\n<section class=\"player-strip\" aria-label=\"Training profile\"><div class=\"player-badge\" id=\"playerBadge\">◈</div><div class=\"player-name\"><small>APPRENTICE TRADER</small><b id=\"rank\">Rookie · Level 1</b><span id=\"xpText\">0 / 100 EXP</span><div class=\"bar xp\"><i id=\"xpBar\"></i></div></div><div class=\"health-block\"><div><b>♥ Training health</b><span id=\"hpText\">100 / 100 HP</span></div><div class=\"bar health\" role=\"progressbar\" aria-label=\"Training health\" aria-valuemin=\"0\" aria-valuemax=\"100\" id=\"hpProgress\"><i id=\"hpBar\"></i></div><small id=\"hpTimer\">Full health · damage recovers after 72 hours</small></div><div class=\"paper-wallet\"><small>PAPER BALANCE</small><b id=\"paperBalance\">$200.00</b><span>Simulated funds</span></div></section>\n<section class=\"page\" id=\"lobby\"><div class=\"welcome-grid\"><article class=\"welcome-card\"><div class=\"eyebrow\"><span class=\"mode-dot\"></span> YOUR NEXT MOVE STARTS WITH A PLAN</div><h2>Learn the market.<br><em>Master your process.</em></h2><p>One practice decision at a time. Understand the setup, define your risk and learn from each result.</p><div class=\"actions\"><button class=\"primary\" id=\"startGuide\">Start guided training <span>→</span></button><a class=\"button ghost\" href=\"#arena\">Explore paper arena</a></div><span class=\"welcome-note\">REAL MARKET DATA · SIMULATED EXECUTION · ZERO REAL MONEY</span><div class=\"sigil\" aria-hidden=\"true\"><div class=\"sigil-inner\">◈</div><span class=\"orbit one\"></span><span class=\"orbit two\"></span></div></article><article class=\"coach-card\"><div class=\"owl\" aria-hidden=\"true\"><span>◉</span><span>◉</span><i></i></div><span class=\"eyebrow\">MEET YOUR TRAINING GUIDE</span><h3>Learn the market.<br>Clear decisions.</h3><p id=\"coachText\">You do not need to trade constantly. Waiting is part of a good plan.</p><a href=\"#beginner\">Build your foundations ↗</a></article></div>\n<div class=\"section-heading\"><div><span class=\"eyebrow\">CHOOSE YOUR NEXT OBJECTIVE</span><h2>Your training path</h2></div><span class=\"tag\">PROGRESS, NOT PRESSURE</span></div><div class=\"path-grid\"><a href=\"#beginner\" class=\"path-card\"><span class=\"path-icon\">01</span><h3>Understand the basics</h3><p>Entry, TP, SL, margin at risk—explained one concept at a time.</p><span id=\"lessonCount\">0 / 5 lessons complete →</span></a><a href=\"#arena\" class=\"path-card\"><span class=\"path-icon\">02</span><h3>Prepare your mission</h3><p>Choose a coin, review a suggested setup, and lock your risk plan.</p><span>One active mission →</span></a><a href=\"#journal\" class=\"path-card\"><span class=\"path-icon\">03</span><h3>Reflect & level up</h3><p>Review the result. Earn EXP for learning and following your plan.</p><span>Make the next decision better →</span></a></div>\n<div class=\"section-heading\"><div><span class=\"eyebrow\">MEASURE THE PROCESS</span><h2>Your training record</h2></div></div><div class=\"metric-grid\" id=\"statsGrid\"></div><article class=\"panel timing-panel\"><div><span class=\"eyebrow\">PERSONAL PATTERNS · PHT</span><h3>When do you trade best?</h3><p id=\"timingText\">Trade anytime. We will learn from your history, not impose a schedule.</p></div><span class=\"tag\" id=\"timingTag\">COLLECTING DATA</span></article></section>\n<section class=\"page\" id=\"arena\" hidden><div class=\"section-heading\"><div><span class=\"eyebrow\">OBSERVE → PLAN → PRACTICE</span><h2>Choose your arena</h2><p>Rule-based scenarios from closed 1-hour candles. These are unvalidated practice ideas, not predictions.</p></div><button id=\"refreshMarket\" class=\"ghost\">↻ Refresh market</button></div><div class=\"coin-grid\" id=\"coinCards\"></div><div class=\"arena-grid\"><article class=\"panel analysis-panel\"><div class=\"section-heading\"><div><span class=\"eyebrow\">MARKET OVERVIEW</span><h2 id=\"coinTitle\">Bitcoin · BTC</h2></div><span id=\"marketStatus\" class=\"tag\">CONNECTING</span></div><div id=\"analysisSummary\"><p class=\"muted\">Loading current candles…</p></div><div class=\"chart-tools\" aria-label=\"Chart tools\"><label>Visible candles<select id=\"chartWindow\"><option value=\"30\">30 hours · zoom in</option><option value=\"60\" selected>60 hours</option><option value=\"120\">120 hours · zoom out</option></select></label><div class=\"chart-layers\"><label><input id=\"layerLevels\" type=\"checkbox\" checked> Support / resistance</label><label><input id=\"layerEma\" type=\"checkbox\" checked> EMA20 / EMA50</label><label><input id=\"layerPlan\" type=\"checkbox\" checked> My entry / SL / TP</label></div></div><div class=\"chart-wrap\"><svg id=\"chart\" viewBox=\"0 0 840 260\" aria-label=\"Selected coin candlestick chart\" role=\"img\"></svg></div><p id=\"chartNote\" class=\"caption\">Kraken spot reference · futures prices can differ</p><p id=\"candleReadout\" class=\"candle-readout\" role=\"status\">Tap a candle to inspect its price range.</p><article class=\"chart-coach\"><span class=\"eyebrow\">VISUAL CHART TUTOR · FREE · RULE-BASED</span><h3>Understand what you see</h3><div class=\"coach-tabs\" role=\"group\" aria-label=\"Chart lesson\"><button type=\"button\" class=\"ghost\" data-topic=\"trend\" aria-pressed=\"true\">1 · Trend</button><button type=\"button\" class=\"ghost\" data-topic=\"levels\" aria-pressed=\"false\">2 · Price levels</button><button type=\"button\" class=\"ghost\" data-topic=\"risk\" aria-pressed=\"false\">3 · Risk map</button></div><div id=\"chartLesson\" aria-live=\"polite\"></div><details><summary>AI chart review with ChatGPT Plus</summary><p>This tutor uses fixed chart rules, not an AI model. For an AI explanation, download the annotated chart, copy the review prompt, and attach both in ChatGPT. This is a manual handoff using your own account; no API billing or automatic AI calls.</p><div class=\"actions\"><button type=\"button\" class=\"ghost\" id=\"exportChart\">↓ Download chart PNG</button><button type=\"button\" class=\"ghost\" id=\"copyChartPrompt\">Copy AI review prompt</button><a class=\"button ghost\" href=\"https://chatgpt.com/\" target=\"_blank\" rel=\"noopener\">Open ChatGPT ↗</a></div><label>Review prompt<textarea id=\"chartPrompt\" readonly rows=\"5\"></textarea></label><p class=\"caption\">AI can misread charts. Ask it to explain uncertainty and cite verified sources for any news. It cannot guarantee a winning trade.</p><p class=\"caption\">Optional in-app AI example (pricing checked Oct 27, 2026): GPT-5.4 mini is $0.75 / 1M input tokens and $4.50 / 1M output tokens. At 10,000 total input tokens (including image) + 1,500 output tokens, estimate $0.0143 / review, or $4.28 for 300 reviews. Actual image size, reasoning, retries, web search and hosting can change the cost. No paid AI is enabled. <a href=\"https://developers.openai.com/api/docs/models/gpt-5.4-mini\" target=\"_blank\" rel=\"noopener\">Check current model pricing ↗</a></p></details></article><div id=\"suggestions\"></div><details><summary>How are these suggestions calculated?</summary><p>Trend uses EMA20/EMA50 and the last closed price. Support/resistance use 20 closed hourly candles. Volatility uses the average of 14 true ranges. Breakout entry is 0.1 ATR outside the range; SL is at least 1.5 ATR away, TP2 is 2R before costs. Wait for a future hourly close beyond the trigger and a later holding retest. No win probability is assumed.</p></details></article>\n<article class=\"panel planner-panel\"><span class=\"eyebrow\">YOUR PAPER PLAN</span><h2>Build a paper plan</h2><p class=\"muted\">Review every field. Original exits stay locked after the paper trade opens.</p><form id=\"planner\"><label>How do you want to enter?<select id=\"trigger\"><option value=\"limit\">Wait for my price · Limit touch</option><option value=\"breakout\">Wait for confirmation · Breakout + retest</option><option value=\"market\">Enter now · Paper market reference</option></select></label><p class=\"caption\" id=\"entryModeHint\">A limit plan waits for a future touch of your chosen price.</p><div id=\"marketEntryTools\" hidden><div class=\"actions\"><button type=\"button\" class=\"ghost\" id=\"prepareLongNow\">Prepare Long now ↗</button><button type=\"button\" class=\"ghost\" id=\"prepareShortNow\">Prepare Short now ↘</button></div><p class=\"caption\">Prepare fetches a fresh bid/ask snapshot. SL and TP start at 1.5 ATR and 2R before costs; review and edit them. You confirm the final paper entry separately.</p></div><div class=\"form-grid\"><label>Coin<select id=\"asset\"><option>BTC</option><option>ETH</option><option>SOL</option></select></label><label>Direction<select id=\"direction\"><option>Long</option><option>Short</option></select></label><label>Entry price ($)<input id=\"entry\" type=\"number\" step=\"any\" min=\"0.000001\" required></label><label>Stop-loss ($)<input id=\"stop\" type=\"number\" step=\"any\" min=\"0.000001\" required></label><label>Take-profit ($)<input id=\"target\" type=\"number\" step=\"any\" min=\"0.000001\" required></label><label>Risk budget ($)<input id=\"risk\" type=\"number\" step=\"any\" min=\"0.01\" value=\"2\" required></label></div><details class=\"advanced\"><summary>Advanced sizing & execution</summary><div class=\"form-grid\"><label>Leverage<input id=\"leverage\" type=\"number\" step=\"any\" min=\"1\" max=\"100\" value=\"1\" required></label><label>Round-trip costs (%)<input id=\"cost\" type=\"number\" step=\"any\" min=\"0\" max=\"10\" value=\"0.2\" required></label><label>Unfilled expiry (hours)<input id=\"expiry\" type=\"number\" min=\"0.1\" max=\"24\" step=\"0.1\" value=\"4\" required></label></div><p class=\"caption\">Estimated fees/slippage, not venue quotes. Funding and liquidation are not modeled. Full-position exit at TP; no split TP1 fills.</p></details><div class=\"risk-preview\" id=\"riskPreview\">Enter entry, SL and TP to see your risk and estimated HP damage.</div><label>Why this plan? What invalidates it?<textarea id=\"thesis\" minlength=\"10\" maxlength=\"3000\" required placeholder=\"My entry trigger is… The setup is invalid when…\"></textarea></label><fieldset class=\"checklist\"><legend>Pre-trade checklist</legend><label><input type=\"checkbox\" id=\"checkTrigger\" required> I understand the entry trigger.</label><label><input type=\"checkbox\" id=\"checkRisk\" required> I checked the dollar risk and HP damage.</label><label><input type=\"checkbox\" id=\"checkStop\" required> I accept the SL and will keep this plan locked.</label></fieldset><button class=\"primary full\" type=\"submit\" id=\"lockPlan\">Lock paper mission →</button><p class=\"caption\">No real orders. All paper trades use the same EXP rules, regardless of leverage or size.</p></form></article></div><article class=\"panel active-panel\" id=\"activePanel\"><span class=\"eyebrow\">LIVE TRAINING MISSION</span><div id=\"activeMission\"></div></article></section>\n<section class=\"page\" id=\"replay\" hidden><div class=\"section-heading\"><div><span class=\"eyebrow\">PRACTICE WITHOUT WAITING</span><h2>Historical replay lab</h2><p>Real historical candles, with future bars hidden. Separate from live missions: no EXP, HP damage or balance changes.</p></div></div><article class=\"panel\"><div class=\"actions\"><label>Practice coin<select id=\"replayCoin\"><option>BTC</option><option>ETH</option><option>SOL</option></select></label><button id=\"loadReplay\" class=\"primary\">Load practice scenario</button></div><div id=\"replayBody\"><p class=\"empty\">Choose a coin to begin a historical exercise.</p></div></article></section>\n<section class=\"page\" id=\"beginner\" hidden><div class=\"study-hero panel\"><div><span class=\"eyebrow\">YOUR BEGINNER LEARNING PATH</span><h2>Learn a little. Recall it. Use it.</h2><p>18 bite-sized lessons across 6 units, adapted from your beginner guide. Learn without opening a trade.</p><div class=\"actions\"><button class=\"primary\" id=\"continueStudy\">Continue learning →</button><button class=\"ghost\" id=\"reviewStudy\">Practice & review</button></div></div><div class=\"study-emblem\" aria-hidden=\"true\">✦</div></div><div class=\"study-stats\" id=\"studyStats\"></div><div class=\"panel study-progress\"><div><b id=\"studyProgressText\">0 / 18 lessons learned</b><span id=\"studyReviewText\"></span></div><progress id=\"studyProgress\" max=\"18\" value=\"0\" aria-label=\"Beginner lesson completion\"></progress><p class=\"caption\">+10 EXP once per lesson. Repeated reviews improve recall, not trading power. Missed questions never reduce trading HP.</p></div><div id=\"studyPath\" class=\"study-path\"></div><article class=\"panel\"><h3>Pocket reference</h3><div class=\"pocket-grid\"><div><b>Before entry</b><p>Know the coin, entry condition, SL, TP, costs, dollar risk and position size. Check whether you are acting from a plan or an impulse.</p></div><div><b>After a result</b><p>Keep the original record, calculate net R, describe what happened, and review both wins and losses. You do not need another trade to earn learning progress.</p></div></div><details><summary>About this learning path & sources</summary><p>Adapted and paraphrased from your Beginner Crypto Trader Guide: foundations (PDF pages 4–5), security (6–7), orders (8–9), risk (10–11), analysis (12–13), and practice (14–17). The original guide focuses on spot; PaperPit is a paper simulator with Long/Short mechanics. Lessons distinguish these products. Fixed practice durations and risk percentages are guidelines, not proof of safety or live-trading readiness.</p><p><a href=\"https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/understand_risks_of_virtual_currency.html\" target=\"_blank\" rel=\"noopener\">CFTC: crypto spot and futures risks ↗</a></p></details></article></section>\n<section class=\"page\" id=\"discipline\" hidden><div class=\"section-heading\"><div><span class=\"eyebrow\">MEASURE YOUR PROCESS</span><h2>Become a disciplined trader.</h2><p>A transparent score from recorded habits. A losing trade can follow the plan; a winning trade can still use poor risk.</p></div><a class=\"button ghost\" href=\"#journal\">Review my journal →</a></div><div id=\"disciplineOverview\"></div><div class=\"discipline-layout\"><article class=\"panel\"><h3>How your score works</h3><p>Average across your latest 20 closed paper positions, including conservatively settled outcomes. Pending and cancelled plans do not count. No closed positions means no score.</p><div id=\"disciplineBreakdown\"></div><p class=\"caption\">The app enforces locked exits and a written plan. It cannot verify your emotions, exchange security, or every real-world action. “No observed risk increase” is a numerical check, not a diagnosis of revenge trading. This score is not a profitability forecast or permission to trade live.</p></article><article class=\"panel\"><span class=\"eyebrow\">A MOMENT TO CHECK IN</span><h3>Am I ready for this decision?</h3><div class=\"readiness-checks\"><label><input type=\"checkbox\"> I can explain the entry and invalidation.</label><label><input type=\"checkbox\"> I accept the planned dollar loss and possible gap risk.</label><label><input type=\"checkbox\"> I am alert and not chasing a win or recovering a loss.</label><label><input type=\"checkbox\"> I am comfortable choosing “no trade.”</label></div><p class=\"caption\">Private reflection for this visit. These checks do not add score or claim to verify behavior.</p><a class=\"button ghost\" href=\"#beginner\">Practice a lesson instead →</a></article></div><div class=\"section-heading\"><div><span class=\"eyebrow\">KEEP THESE RULES CLOSE</span><h2>Trading do’s & don’ts</h2></div></div><div id=\"disciplineRules\" class=\"discipline-rules\"></div><article class=\"panel\"><h3>Recent habit records</h3><div id=\"disciplineRecords\"></div></article></section>\n<section class=\"page\" id=\"learn\" hidden><div class=\"section-heading\"><div><span class=\"eyebrow\">YOUR SKILL TREE</span><h2>Build skill, one decision at a time.</h2><p>Each lesson has a knowledge check. +10 EXP once per lesson. No streaks or pressure to trade.</p></div></div><div id=\"lessons\" class=\"lesson-grid\"></div><article class=\"panel\"><h3>Field glossary</h3><div id=\"glossary\" class=\"glossary\"></div></article><article class=\"panel\"><h3>Cosmetic badges</h3><p class=\"muted\">Visual rewards only. Ranks never unlock higher leverage or more risk.</p><div id=\"cosmetics\" class=\"actions\"></div></article></section>\n<section class=\"page\" id=\"journal\" hidden><div class=\"section-heading\"><div><span class=\"eyebrow\">RESULTS ARE FEEDBACK</span><h2>Battle journal & replays</h2><p>Immutable plans, recorded transitions, and a review for the next mission. Local records are not a verified competitive leaderboard.</p></div></div><div id=\"journalRows\"></div><article class=\"panel\"><h3>Previous journal</h3><p class=\"muted\">Older manually recorded plans are preserved separately and excluded from EXP, HP, automated performance and timing insights.</p><div id=\"legacyRows\"></div></article></section>\n<section class=\"page\" id=\"research\" hidden><article class=\"panel research-intro\"><span class=\"eyebrow\">CONTEXT BEFORE CONVICTION</span><h2>Understand what moved the market.</h2><p>Use your existing ChatGPT Plus plan for current web research. Copy the latest coin snapshot and ask for source-linked news, facts versus hypotheses, and reasons to wait.</p><div class=\"actions\"><button class=\"primary\" id=\"copyResearch\">Copy research prompt ↗</button><a class=\"button ghost\" href=\"https://chatgpt.com/\" target=\"_blank\" rel=\"noopener\">Open ChatGPT</a></div><p id=\"researchStatus\" role=\"status\"></p><p class=\"caption\">In-app news search is not connected. These links open source sites; no live headlines are invented.</p></article><div class=\"path-grid\"><a class=\"path-card\" href=\"https://www.coindesk.com/markets/\" target=\"_blank\" rel=\"noopener\"><span class=\"eyebrow\">MARKET REPORTING</span><h3>CoinDesk ↗</h3><p>Check when the event happened and verify the original source.</p></a><a class=\"path-card\" href=\"https://www.federalreserve.gov/newsevents/calendar.htm\" target=\"_blank\" rel=\"noopener\"><span class=\"eyebrow\">PRIMARY SOURCE</span><h3>Federal Reserve ↗</h3><p>Macro events and official announcements. Convert event times to PHT.</p></a><article class=\"path-card\"><span class=\"eyebrow\">REMEMBER</span><h3>A headline isn't an entry.</h3><p>News context and a valid chart trigger are different things.</p></article></div></section>\n<section class=\"page\" id=\"settings\" hidden><div class=\"settings-grid\"><article class=\"panel\"><span class=\"eyebrow\">KEEP YOUR PROGRESS</span><h2>Save & transfer</h2><button type=\"button\" class=\"ghost\" data-welcome>Why PaperPit? Revisit the introduction</button><div class=\"alert\" id=\"cloudState\">Checking Neon cloud connection…</div><div id=\"cloudControls\"></div><p id=\"cloudMessage\" role=\"status\" aria-live=\"polite\"></p><p>Back up the full training record, including HP recovery timers, EXP, missions and lessons. Import adds missing records and rejects conflicts; it cannot erase losses.</p><div class=\"actions\"><button id=\"exportState\" class=\"primary\">Export training backup</button><label class=\"button ghost file-label\">Import backup<input id=\"importState\" type=\"file\" accept=\"application/json,.json\" hidden></label></div><p class=\"caption\">Browser storage can be cleared or edited. Local HP enforcement is for personal training, not tamper-proof anti-cheat. Export before changing browsers, devices or domains.</p></article><article class=\"panel\"><span class=\"eyebrow\">TRANSPARENT RULES</span><h2>How training works</h2><ul><li>Closed net losses reduce HP in proportion to the balance at entry. See the practice risk preview and configured training rules.</li><li>Each damage recovers 72 hours after its recorded close. Wins don't heal.</li><li>No new mission if remaining HP cannot cover its planned risk.</li><li>One open mission, including waiting entries and unresolved outcomes.</li><li>EXP rewards closed plans, profitable take-profits, lessons and reviews. EXP does not establish trading skill.</li><li>Unfilled, cancelled, replay and uncertain outcomes receive no win bonus.</li><li>Closed 1-minute candles are checked while open; history is reconciled when you return. Missing history or ambiguous fills require conservative settlement.</li><li>TP and SL in one candle: no invented event order.</li><li>Practice at any hour. Timing observations require sufficient personal trade history and do not predict future returns.</li></ul></article></div></section>\n<footer><span>◈ PaperPit ACADEMY</span><span>Train the process. Trade anytime. Learn from evidence.</span></footer></main>\n<dialog id=\"marketEntryDialog\" aria-labelledby=\"marketEntryTitle\"><button type=\"button\" class=\"close-dialog\" id=\"closeMarketEntry\" aria-label=\"Cancel immediate entry\">×</button><span class=\"eyebrow\">SIMULATED EXECUTION ONLY</span><h2 id=\"marketEntryTitle\">Review immediate entry</h2><div id=\"marketEntrySummary\"></div><p class=\"caption\">The paper reference quote has a short validity window. Refresh and accept a new preview when it expires. No real exchange order is sent. Ambiguous opening-minute exits remain uncertain.</p><div class=\"actions\"><button type=\"button\" class=\"primary\" id=\"confirmMarketEntry\">Confirm paper entry</button><button type=\"button\" class=\"ghost\" id=\"cancelMarketEntry\">Go back</button></div><p id=\"marketEntryError\" class=\"notice-text\" role=\"status\"></p></dialog><dialog id=\"guideDialog\"><button class=\"close-dialog\" id=\"closeGuide\" aria-label=\"Close tutorial\">×</button><span class=\"eyebrow\">YOUR FIRST MISSION</span><h2 id=\"guideTitle\"></h2><p id=\"guideText\"></p><div id=\"guideSteps\"></div><button class=\"primary\" id=\"nextGuide\">Next step →</button></dialog><div id=\"toast\" role=\"status\" aria-live=\"polite\"></div>\n<nav class=\"mobile-dock\" aria-label=\"Mobile main navigation\"><a href=\"#lobby\" data-page=\"lobby\"><span aria-hidden=\"true\">⌂</span>Home</a><a href=\"#beginner\" data-page=\"beginner\"><span aria-hidden=\"true\">✦</span>Learn</a><a href=\"#arena\" data-page=\"arena\"><span aria-hidden=\"true\">◇</span>Trade</a><a href=\"#journal\" data-page=\"journal\"><span aria-hidden=\"true\">▤</span>Journal</a><button type=\"button\" id=\"mobileMoreButton\" aria-haspopup=\"dialog\"><span aria-hidden=\"true\">☰</span>More</button></nav><dialog id=\"mobileMoreDialog\" aria-labelledby=\"moreTitle\"><button class=\"close-dialog\" id=\"closeMobileMore\" aria-label=\"Close navigation\">×</button><h2 id=\"moreTitle\">Your training tools</h2><nav class=\"more-links\" aria-label=\"More pages\"><a href=\"#discipline\" data-page=\"discipline\">✓ Disciplined trader</a><a href=\"#replay\" data-page=\"replay\">▷ Replay lab</a><a href=\"#research\" data-page=\"research\">◎ Market research</a><a href=\"#learn\" data-page=\"learn\">✧ App skill tree & glossary</a><a href=\"#settings\" data-page=\"settings\">⚙ Account, save & settings</a></nav><button type=\"button\" class=\"ghost full\" data-start-tour>▷ Show app walkthrough</button></dialog><dialog id=\"studyDialog\" aria-labelledby=\"studyTitle\"><button class=\"close-dialog\" id=\"closeStudy\" aria-label=\"Close lesson\">×</button><span class=\"eyebrow\" id=\"studyRoundLabel\"></span><h2 id=\"studyTitle\"></h2><div id=\"studyRound\"></div><p id=\"studyFeedback\" role=\"status\" aria-live=\"polite\"></p><button class=\"primary full\" id=\"studyNext\" hidden>Continue →</button></dialog><aside id=\"tourCoach\" class=\"tour-coach\" aria-label=\"App walkthrough\" hidden><div class=\"tour-coach-top\"><span class=\"eyebrow\" id=\"tourCounter\"></span><button type=\"button\" id=\"endTour\" aria-label=\"Close walkthrough\">×</button></div><h3 id=\"tourHeading\"></h3><p id=\"tourDescription\"></p><div class=\"actions\"><button class=\"ghost\" type=\"button\" id=\"tourPrevious\">← Back</button><button class=\"primary\" type=\"button\" id=\"tourNext\">Next →</button></div></aside>";
const bilingualPairs=new Map();
function addLanguagePairs(fil,en){if(typeof fil==='string'&&typeof en==='string'&&fil!==en)bilingualPairs.set(fil,en);else if(Array.isArray(fil)&&Array.isArray(en))fil.forEach((v,i)=>addLanguagePairs(v,en[i]));else if(fil&&en&&typeof fil==='object'&&typeof en==='object')Object.keys(fil).forEach(key=>addLanguagePairs(fil[key],en[key]))}
addLanguagePairs(filipinoContent,englishContent);
for(const[id,value]of Object.entries(copy.translations))addLanguagePairs(value,englishLegacy[id]??copy.legacy[id]);
copy.languages=['fil','en'];copy.languageNames={fil:'Tagalog',en:'English'};copy.localeData={fil:filipinoContent,en:englishContent};
copy.validLocale=p=>!!p&&copy.languages.includes(p.language)&&Number.isFinite(p.updatedAt)&&p.updatedAt>=0;
copy.chooseLocale=(browser,account)=>{const a=copy.validLocale(browser)?browser:null,b=copy.validLocale(account)?account:null;return b&&(!a||b.updatedAt>a.updatedAt)?b:a||{language:'fil',updatedAt:0}};
copy.setLanguage=language=>{
 if(!copy.languages.includes(language))throw Error(filipinoContent.localeUI.invalid);
 copy.language=language;const content=language==='en'?englishContent:filipinoContent;Object.assign(copy,content);
 copy.userText=language==='en'?text=>bilingualPairs.get(String(text??''))||String(text??''):filipinoUserText;
 copy.raw=id=>{const value=language==='en'?(englishLegacy[id]??copy.legacy[id]):(copy.translations[id]??copy.legacy[id]);return typeof value==='string'?copy.markup(value):value};
 copy.format=(id,...args)=>{const parts=language==='en'?(englishLegacy[id]??copy.legacy[id]):(copy.translations[id]??copy.legacy[id]);return parts.reduce((text,part,i)=>text+(i?String(args[i-1]):'')+copy.markup(part),'')};
 copy.shell=language==='en'?englishShell:filipinoShell;return copy;
};
copy.translateDisplay=(text,from)=>{if(from===copy.language)return text;let direct;const find=(a,b)=>{if(direct!==undefined)return;if(typeof a==='string'&&typeof b==='string'&&a===String(text)){direct=b;return}if(a&&b&&typeof a==='object'&&typeof b==='object')for(const key of Object.keys(a))find(a[key],b[key])};find(copy.localeData[from],copy.localeData[copy.language]);if(direct!==undefined)return direct;let output=String(text);for(const[fil,en]of bilingualPairs)if(output===(copy.language==='en'?fil:en))return copy.language==='en'?en:fil;const pairs=[...bilingualPairs.entries()].filter(([fil,en])=>fil.length>8&&en.length>8).sort((a,b)=>Math.max(b[0].length,b[1].length)-Math.max(a[0].length,a[1].length));for(const[fil,en]of pairs)output=output.split(copy.language==='en'?fil:en).join(copy.language==='en'?en:fil);return output};

filipinoContent.v3={"auth": {"headline": "Mag-training bago mag-risk ng totoong pera", "pitch": "Practice muna. Fake money lang. Walang card o bayad na kailangan.", "login": "Mag-log in", "signup": "Gumawa ng account", "email": "Email", "password": "Password", "show": "Ipakita ang password", "hide": "Itago ang password", "forgot": "Nakalimutan ang password?", "required": "Mag-log in para magpatuloy. Nasa account cache pa ang pending progress mo.", "loading": "Sinusuri ang account…", "restoring": "Kinukuha ang training profile sa cloud…", "retry": "Subukan ulit", "logout": "Mag-log out", "verify": "I-verify ang email", "code": "Verification code", "send": "Ipadala ang verification code", "confirm": "I-verify at magpatuloy", "reset": "Reset password", "newPassword": "New password", "sent": "Tingnan ang email para sa code at ilagay ito rito.", "invalid": "Suriin ang email at password, pagkatapos subukan ulit.", "duplicate": "Posibleng may account na ang email. Subukan ang Log in o password reset.", "weak": "Gumamit ng hindi bababa sa 12 character sa password.", "offline": "Hindi makakonekta. Suriin ang internet at subukan ulit.", "unavailable": "Hindi maabot ang account service. Subukan ulit mamaya.", "success": "Na-update ang password. Mag-log in gamit ang bago.", "verifyHint": "Gamitin ang verification email/code mula sa PaperPit. Puwedeng mag-resend sa ibaba.", "back": "Bumalik sa Log in"}, "nav": {"lobby": "Trading Ground", "arena": "Trade", "beginner": "Learn", "settings": "Settings", "missions": "Live Training Mission", "journal": "Journal", "learn": "App Skill Tree & Glossary", "replay": "Replay", "research": "Market research", "discipline": "Disciplined trader", "back": "Back to Settings", "homeBack": "Back to Trading Ground"}, "account": "Account", "appearance": "Itsura", "language": "Wika", "help": "Tulong", "helpSummary": "App Walkthrough at PaperPit Introduction", "name": "Display name (opsyonal)", "save": "I-save ang pangalan", "avatar": "Default trader avatar", "saved": "Naka-save sa cloud", "syncing": "Nagse-save sa background…", "pending": "Hindi pa na-save sa cloud. I-tap para subukan ulit.", "offlineQueue": "Nakapila ang progress sa device na ito. Kumonekta at subukan ulit.", "errorDot": "Kailangang i-retry ang cloud save", "retry": "Subukan ulit ang cloud save", "resetBubble": "I-reset ang posisyon ng floating button", "theme": "Theme", "dark": "Dark", "light": "Light", "habit": "Habit score", "habitHint": "Habit score = consistency, hindi kung panalo ka.", "noScore": "Wala pang scored trades", "money": "Paper money", "totalXp": "Kabuuang training EXP", "record": "Trading record", "learnTitle": "Aralin ang market", "master": "Sanayin ang proseso mo", "foundations": "Buuin ang pundasyon mo", "how": "Paano gumagana ang training", "howText": ["May EXP sa lessons at reviews. Nagbubukas ng practice tools ang levels.", "Nababawasan ang training HP sa loss; bumabalik ang bawat damage pagkalipas ng 72 oras.", "Proseso ang sinusukat ng habit score, hiwalay sa kita at win rate.", "Simulated ang lahat ng pondo. Walang garantiyang panalo."], "optional": "Opsyonal — para sa susunod", "snapshot": "coin na may kasalukuyang chart reference", "researchHint": "Aralin ang market context kapag handa ka na.", "open": "Buksan", "noTrades": "Walang open trades. Gumawa ng paper plan sa Trade.", "entries": "entries", "skills": "skills na bukas", "replayHint": "Mag-practice sa nakaraang galaw ng market", "glossary": "Glossary", "walkthrough": "App Walkthrough", "introduction": "PaperPit Introduction", "dontShow": "Huwag nang ipakita sa susunod", "proceed": "Magpatuloy sa App Walkthrough", "skip": "Laktawan muna", "nextLesson": "Susunod na Lesson", "retryLesson": "Subukan ulit", "lastLesson": "Bumalik sa Trading Ground", "lesson": "Lesson", "of": "sa", "locked": "Tapusin ang naunang lesson para mabuksan ito.", "allDone": "Tapos na ang lahat ng lesson. Mag-practice sa Trade.", "saveFailure": "Hindi ma-save sa device. Panatilihing bukas ang page at subukan ulit.", "serverConflict": "May ibang trade update mula sa ibang device. Pinanatili ang cloud history; nasa recovery cache ang lokal mong draft.", "openTrades": "open trades", "unlock": "Bubukas sa Level", "close": "Close", "rules": "Transparent rules", "homeCaption": "Fake money lang. Walang garantiya ng panalo."};
englishContent.v3={"auth": {"headline": "Train before risking real money", "pitch": "Practice first. Fake money only. No card or payment needed.", "login": "Log in", "signup": "Create account", "email": "Email", "password": "Password", "show": "Show password", "hide": "Hide password", "forgot": "Forgot password?", "required": "Log in to continue. Your pending progress stays in your account cache.", "loading": "Checking your account…", "restoring": "Loading your cloud training profile…", "retry": "Try again", "logout": "Log out", "verify": "Verify your email", "code": "Verification code", "send": "Send verification code", "confirm": "Verify and continue", "reset": "Reset password", "newPassword": "New password", "sent": "Check your email for the code, then enter it here.", "invalid": "Check your email and password, then try again.", "duplicate": "This email may already have an account. Try Log in or reset your password.", "weak": "Use at least 12 characters for your password.", "offline": "Cannot connect. Check your internet, then try again.", "unavailable": "Account service is unavailable. Try again shortly.", "success": "Password updated. Log in with your new password.", "verifyHint": "Use the verification email/code from PaperPit. You can resend it below.", "back": "Back to log in"}, "nav": {"lobby": "Trading Ground", "arena": "Trade", "beginner": "Learn", "settings": "Settings", "missions": "Live Training Mission", "journal": "Journal", "learn": "App Skill Tree & Glossary", "replay": "Replay", "research": "Market research", "discipline": "Disciplined trader", "back": "Back to Settings", "homeBack": "Back to Trading Ground"}, "account": "Account", "appearance": "Appearance", "language": "Language", "help": "Help", "helpSummary": "App Walkthrough and PaperPit Introduction", "name": "Display name (optional)", "save": "Save name", "avatar": "Default trader avatar", "saved": "Saved to cloud", "syncing": "Saving in background…", "pending": "Not saved to cloud yet. Tap to retry.", "offlineQueue": "Progress is queued on this device. Reconnect and retry.", "errorDot": "Cloud save needs attention", "retry": "Retry cloud save", "resetBubble": "Reset floating button position", "theme": "Theme", "dark": "Dark", "light": "Light", "habit": "Habit score", "habitHint": "Habit score = consistency, not whether you win.", "noScore": "No scored trades yet", "money": "Paper money", "totalXp": "Total training EXP", "record": "Trading record", "learnTitle": "Learn the market", "master": "Master your process", "foundations": "Build your foundations", "how": "How training works", "howText": ["Lessons and reviews earn EXP. Levels unlock practice tools.", "Losses reduce training HP; each damage recovers after 72 hours.", "Habit score measures your process, separately from profit and win rate.", "All funds are simulated. No win is guaranteed."], "optional": "Optional — for later", "snapshot": "coins with current chart references", "researchHint": "Study market context when you are ready.", "open": "Open", "noTrades": "No open trades. Create a paper plan in Trade.", "entries": "entries", "skills": "skills unlocked", "replayHint": "Practice using past market moves", "glossary": "Glossary", "walkthrough": "App Walkthrough", "introduction": "PaperPit Introduction", "dontShow": "Don't show next time", "proceed": "Proceed to App Walkthrough", "skip": "Skip for now", "nextLesson": "Next Lesson", "retryLesson": "Retry lesson", "lastLesson": "Return to Trading Ground", "lesson": "Lesson", "of": "of", "locked": "Complete the previous lesson to unlock this one.", "allDone": "All lessons completed. Continue practicing in Trade.", "saveFailure": "Could not save on this device. Keep this page open and retry.", "serverConflict": "Another device saved a different trade update. Cloud trade history was kept; your local draft remains in the recovery cache.", "openTrades": "open trades", "unlock": "Unlock at Level", "close": "Close", "rules": "Transparent rules", "homeCaption": "Fake money only. No win is guaranteed."};

// v4 copy stays beside the existing bilingual content.
filipinoContent.v4={"fieldInvalid":"Suriin ang value na ito at ang risk preview.","portfolio": "Practice portfolio mo", "overall": "Kabuuang realized P/L", "cashHint": "Cash = panimulang paper balance + lahat ng closed net results. Hindi kasama ang open positions.", "history": "Cash history · closed trades lang", "emptyHistory": "Wala pang closed trade. Mag-practice sa Paper Arena.", "practice": "Mag-practice Trade", "continue": "Ituloy ang aralin", "watchlist": "Market watchlist", "watchSource": "Kraken spot · hourly reference · PHT", "change": "24h change", "changeHelp": "Kinukumpara ang pinakabagong hourly reference sa candle eksaktong 24 oras bago nito. Nakaraang galaw ito, hindi prediction. Forming pa ang huling candle.", "missingChange": "Walang sapat na 24h history", "delayed": "Delayed data", "failed": "Hindi ma-load ang presyo. Subukan ulit.", "retry": "Subukan ulit ang presyo", "loading": "Kinukuha ang market reference…", "progress": "Training progress mo", "allDone": "Tapos na ang lessons · puwedeng mag-review", "progressHint": "Level mo ay progreso sa pag-aaral, hindi patunay ng galing sa trading.", "expHint": "Training EXP mula sa recorded lessons, plans at reviews.", "recordHint": "Closed trades lang; kasama ang modeled costs sa wins, losses at flat results.", "positions": "Open positions", "upnl": "Indicative net unrealized P/L", "upnlHint": "Fresh hourly spot reference, kasama ang modeled round-trip costs. Hindi live futures quote. Walang unrealized result ang pending entry.", "unavailable": "Unavailable hanggang bumalik ang fresh data", "openMissions": "Buksan ang Live Training Mission", "ready": "Handa nang mag-practice?", "startPractice": "Simulan ang practice trade", "practiceHint": "Pumili ng Long o Short. Stop Loss (SL) ang planned exit kapag mali; Take Profit (TP) ang target. Basahin ang risk bago magkumpirma.", "planHint": "Suriin ang bawat field. Naka-lock ang original exits kapag bukas na ang paper trade.", "stop": "Stop Loss (SL) · $", "target": "Take Profit (TP) · $", "bullish": "Bullish", "bearish": "Bearish", "neutral": "Mixed / ranging", "capHint": "Mas mataas na limits mula sa lessons at reviews. Hindi goal ang mas malaking leverage.", "leverageHint": "Sa parehong margin, pinalalaki ng leverage ang gains at losses; hindi ang chance ng panalo. Sa fixed-dollar risk, size at stop distance pa rin ang basehan.", "howLink": "Paano gumagana ang training", "habit": "Habit score", "habitHint": "Consistency ng recorded process, hindi win rate. Buksan ang discipline review para sa detalye.", "habitReview": "Suriin ang trading habits", "sync": "Cloud save status", "saved": "Naka-save sa cloud", "saving": "Nagse-save sa background…", "syncError": "Kailangang i-retry ang cloud save. Buksan ang Account.", "noScore": "Wala pang scored trades", "closed": "Closed trades", "wins": "panalo", "losses": "talo", "flat": "tabla", "next": "Susunod", "back": "Bumalik", "screen": "Screen", "of": "sa", "optional": "Opsyonal — para sa susunod", "health": "Training health", "learning": "Lesson progress", "completed": "natutuhan", "introTitles": ["Practice muna bago mag-risk ng real money", "Bakit paper trading muna?", "Ano ang futures (perps)?", "Practice lang ito. Walang garantiya ng panalo."], "introText": [["PaperPit = paper trading + lessons. Real prices, pero fake money lang. Walang totoong order sa exchange."], ["Libre ang magkamali.", "Matutong magplano, mag-set ng exit at mag-control ng risk.", "Bumuo ng good habits bago humawak ng totoong pera."], ["Contract ang itinitrade mo, hindi ownership ng coin.", "Long = inaasahang tataas. Short = inaasahang bababa.", "Pinalalaki ng leverage ang exposure kumpara sa margin, pati gains at losses.", "Puwedeng isara ng liquidation ang position kapag kulang na ang margin sa maintenance requirement."], ["Maraming nalulugi sa leveraged trading. Ang lessons, EXP at habit score ay hindi patunay na handa ka na sa totoong pera."]], "exampleLabel": "Halimbawa · bago costs", "exampleEnd": "Hindi ito exact liquidation estimate."};
englishContent.v4={"fieldInvalid":"Check this value and the risk preview.","portfolio": "Your practice portfolio", "overall": "Overall realized P/L", "cashHint": "Cash = starting paper balance + all closed net results. Open positions are excluded.", "history": "Cash history · closed trades only", "emptyHistory": "No closed trades yet. Practice in Paper Arena.", "practice": "Practice Trade", "continue": "Continue lesson", "watchlist": "Market watchlist", "watchSource": "Kraken spot · hourly reference · PHT", "change": "24h change", "changeHelp": "Compares the latest hourly reference with the candle exactly 24 hours earlier. It is past performance, not a prediction. The last candle is still forming.", "missingChange": "24h change unavailable", "delayed": "Delayed data", "failed": "Could not load prices. Try again.", "retry": "Retry prices", "loading": "Loading market references…", "progress": "Your training progress", "allDone": "All lessons completed · review anytime", "progressHint": "Your level is learning progress, not proof of trading skill.", "expHint": "Training EXP comes from recorded lessons, plans and reviews.", "recordHint": "Closed trades only; wins, losses and flat results include modeled costs.", "positions": "Open positions", "upnl": "Indicative net unrealized P/L", "upnlHint": "Fresh hourly spot reference, including modeled round-trip costs. Not a live futures quote. Pending entries have no unrealized result.", "unavailable": "Unavailable until fresh data returns", "openMissions": "Open Live Training Mission", "ready": "Ready to practice?", "startPractice": "Start practice trade", "practiceHint": "Choose Long or Short. Stop Loss (SL) is your planned exit if wrong; Take Profit (TP) is your target. Review risk before confirming.", "planHint": "Review each field. Original exits stay locked after the paper trade opens.", "stop": "Stop Loss (SL) · $", "target": "Take Profit (TP) · $", "bullish": "Bullish", "bearish": "Bearish", "neutral": "Mixed / ranging", "capHint": "Higher limits unlock through lessons and reviews. Bigger leverage is not a learning goal.", "leverageHint": "With the same margin, leverage magnifies gains and losses; it does not improve the chance of winning. Fixed-dollar risk still depends on size and stop distance.", "howLink": "How training works", "habit": "Habit score", "habitHint": "Recorded process consistency, not win rate. Open the discipline review for details.", "habitReview": "Review trading habits", "sync": "Cloud save status", "saved": "Saved to cloud", "saving": "Saving in background…", "syncError": "Cloud save needs attention. Open Account to retry.", "noScore": "No scored trades yet", "closed": "Closed trades", "wins": "wins", "losses": "losses", "flat": "flat", "next": "Next", "back": "Back", "screen": "Screen", "of": "of", "optional": "Optional — for later", "health": "Training health", "learning": "Lesson progress", "completed": "learned", "introTitles": ["Practice before risking real money", "Why paper trading first?", "What are futures (perps)?", "Practice only. No promised wins."], "introText": [["PaperPit = paper trading + lessons. Real prices, fake money. No real order is sent to an exchange."], ["Make mistakes without risking money.", "Learn to plan, choose exits and control risk.", "Build good habits before using real money."], ["You trade a contract, not ownership of the coin.", "Long = expecting a rise. Short = expecting a fall.", "Leverage expands exposure relative to margin, magnifying both gains and losses.", "Liquidation can close a position when margin falls below maintenance requirements."], ["Many people lose money in leveraged trading. Lessons, EXP and habit scores do not prove readiness for real money."]], "exampleLabel": "Example · before costs", "exampleEnd": "This is not an exact liquidation estimate."};
for(const [language,content]of [['fil',filipinoContent],['en',englishContent]]){
 content.safety.exposure=n=>content.v4.leverage(n);
 content.arena.direction=direction=>language==='en'?`${direction} · wait for confirmation`:`${direction} · hintay confirmation`;
 content.arena.entry=price=>`Entry ${price} · retest`;
 content.arena.exits=(stop,target)=>`SL ${stop} · TP ${target}`;
 content.v4.count=(n,one,many)=>`${n} ${new Intl.PluralRules(language).select(n)==='one'?one:many}`;
 content.v4.openTrades=n=>language==='en'?content.v4.count(n,'open trade','open trades'):`${n} open trades`;
 content.v4.entries=n=>language==='en'?content.v4.count(n,'entry','entries'):`${n} entry`;
 content.v4.record=(wins,losses,flat)=>language==='en'?`${content.v4.count(wins,'win','wins')} / ${content.v4.count(losses,'loss','losses')}${flat?' / '+content.v4.count(flat,'flat result','flat results'):''}`:`${wins} panalo / ${losses} talo${flat?' / '+flat+' tabla':''}`;
 content.v4.snapshots=n=>language==='en'?content.v4.count(n,'coin with chart reference','coins with chart references'):`${n} coin na may chart reference`;
 content.arena.bubble=n=>language==='en'?`${content.v4.openTrades(n)}. Open Live Training Mission`:`May ${n} open trades. Buksan ang Live Training Mission`;
 content.v4.skills=count=>{const category=new Intl.PluralRules(language).select(count);return language==='en'?`${count} ${category==='one'?'skill':'skills'} unlocked`:`${count} kasanayang bukas`};
 content.v4.lesson=(n,total)=>`${content.v3.lesson} ${n} ${content.v4.of} ${total}`;
 content.v4.leverage=n=>language==='en'?`${n}×: with the same margin, price moves have roughly ${n}× the effect before costs. Gains and losses both grow.`:`${n}×: sa parehong margin, humigit-kumulang ${n}× ang epekto ng price move bago costs. Pinalalaki ang gains at losses.`;
 content.v4.example=(margin,leverage,move)=>{const position=margin*leverage,loss=position*move/100;return language==='en'?`$${margin} margin × ${leverage}× = $${position} position. A ${move}% price fall in a Long loses $${loss}, or ${loss/margin*100}% of margin.`:`$${margin} margin × ${leverage}× = $${position} position. Sa Long na bumaba ng ${move}%, lugi ang $${loss}, o ${loss/margin*100}% ng margin.`};
}
addLanguagePairs(filipinoContent.v4,englishContent.v4);

// Dedicated bilingual auth flow copy.
filipinoContent.authUI={"verifyTitle": "I-verify ang email mo", "sentTo": "Ilagay ang code na ipinadala sa", "latestCode": "Gamitin ang pinakabagong code sa email. Puwedeng i-paste ang buong code sa kahit anong box.", "changeEmail": "Bumalik sa login / palitan ang email", "resend": "Ipadala ulit ang code", "working": "Sandali lang…", "or": "O magpatuloy gamit ang", "sessionMissing": "Walang session na nabuo sa sign-in. Payagan ang cookies at subukan ulit. Hindi kailangang mag-verify ulit maliban kung hiningi.", "verificationNeeded": "Tingnan ang verification code sa email mo. Gamitin ang Resend code kung kailangan.", "verificationPending": "Hindi pa kumpirmado ang verification. Suriin ang code o humingi ng bago.", "verified": "Verified na ang email. Mag-log in gamit ang parehong email at password.", "resetSuccess": "Na-update ang password. Mag-log in gamit ang bago.", "codeSent": "Naipadala ang bagong code sa email na nasa itaas.", "invalidCode": "Mali o expired ang code. Gamitin ang pinakabago o mag-resend.", "rateLimited": "Masyadong maraming attempt. Maghintay sandali bago subukan ulit.", "providerUnavailable": "Hindi pa configured ang sign-in provider o callback domain. Email login muna ang gamitin.", "redirecting": "Binubuksan ang sign-in provider…", "profileTitle": "Signed in — kinukuha ang progress mo", "profileUnavailable": "Tagumpay ang sign-in pero hindi ma-load ang training profile. I-retry nang hindi inuulit ang password.", "oauthError": "Hindi natapos ang social sign-in. Subukan ulit o gamitin ang email login."};
filipinoContent.authUI.digit=(n,total)=>`Digit ${n} sa ${total} ng code`;
filipinoContent.authUI.resendIn=seconds=>`Puwedeng mag-resend sa ${seconds}s`;
filipinoContent.authUI.social=provider=>`Magpatuloy gamit ang ${provider==='google'?'Google':'GitHub'}`;
englishContent.authUI={"verifyTitle": "Verify your email", "sentTo": "Enter the code sent to", "latestCode": "Use the latest code from your email. You can paste the full code into any box.", "changeEmail": "Back to login / change email", "resend": "Resend code", "working": "Please wait…", "or": "Or continue with", "sessionMissing": "Sign-in did not create a session. Allow cookies, then try again. You do not need to verify again unless asked.", "verificationNeeded": "Check your email for the verification code. Use Resend code if needed.", "verificationPending": "Your verification is not confirmed yet. Check the code or try a new code.", "verified": "Email verified. Log in with the same email and password.", "resetSuccess": "Password updated. Log in with your new password.", "codeSent": "A new code was sent to the email shown above.", "invalidCode": "The code is incorrect or expired. Try the latest code or resend.", "rateLimited": "Too many attempts. Wait a moment before trying again.", "providerUnavailable": "This sign-in provider or callback domain is not configured yet. Use email login for now.", "redirecting": "Opening your sign-in provider…", "profileTitle": "Signed in — loading your progress", "profileUnavailable": "Your sign-in succeeded, but your training profile could not load. Retry without entering your password again.", "oauthError": "Social sign-in could not finish. Try again or use email login."};
englishContent.authUI.digit=(n,total)=>`Code digit ${n} of ${total}`;
englishContent.authUI.resendIn=seconds=>`Resend in ${seconds}s`;
englishContent.authUI.social=provider=>`Continue with ${provider==='google'?'Google':'GitHub'}`;

filipinoContent.startup={loading:'Inihahanda ang PaperPit…',eyebrow:'ANG PRACTICE GROUND MO',title:'Matutong mag-trade. Isang desisyon muna.',description:'Unawain ang chart, gumawa ng plano, at matuto sa bawat paper trade.',start:'Magsimula',more:'Kilalanin ang PaperPit',funds:'Simulated funds',fundsText:'Practice gamit ang paper money.',plan:'Planuhin ang risk',planText:'Alamin ang entry, Stop Loss at Take Profit.',learn:'Matuto sa bawat trade',learnText:'Lessons, EXP at journal para sa mas maayos na proseso.',note:'Paper trading lang. Walang real order. Walang garantisadong panalo.'};
englishContent.startup={loading:'Getting PaperPit ready…',eyebrow:'YOUR PRACTICE GROUND',title:'Learn to trade. One decision at a time.',description:'Understand the chart, build a plan, and learn from every paper trade.',start:'Get started',more:'Explore PaperPit',funds:'Simulated funds',fundsText:'Practice with paper money.',plan:'Plan your risk',planText:'Understand entry, Stop Loss and Take Profit.',learn:'Learn with every trade',learnText:'Lessons, EXP and a journal to build your process.',note:'Paper trading only. No real orders. No win is guaranteed.'};
filipinoContent.marketUI={unavailable:'Hindi makuha ang market data ngayon. Subukan ulit pagkalipas ng ilang sandali.'};
englishContent.marketUI={unavailable:'Market data is unavailable right now. Try again in a moment.'};
addLanguagePairs(filipinoContent.startup,englishContent.startup);
addLanguagePairs(filipinoContent.marketUI,englishContent.marketUI);

addLanguagePairs(filipinoContent.authUI,englishContent.authUI);
addLanguagePairs(filipinoContent.v3,englishContent.v3);
const filipinoUserText=copy.userText;
let initialLocale={language:typeof navigator!=='undefined'&&/^fil|^tl/i.test(navigator.language)?'fil':'en',updatedAt:0};

copy.setLanguage(initialLocale.language);
copy.localePreference=initialLocale;
/* BILINGUAL_CONTENT_END */
if(typeof module!=='undefined'&&module.exports)module.exports=copy;if(typeof window==='undefined'||typeof module==='undefined'||!module.exports)root.BantayCopy=copy;
})(typeof globalThis!=='undefined'?globalThis:this);
