const R=require('../dist/tradingRules.config.js'),C=require('../dist/app-copy.js');
// Public market data only: fixed provider, fixed pairs, no user-controlled URLs.
function createMarketHandler({fetchImpl=fetch,now=Date.now}={}){
 return async(req,res)=>{
  const reply=(status,data)=>{res.statusCode=status;res.setHeader('Content-Type','application/json');res.setHeader('Cache-Control','no-store');res.end(JSON.stringify(data))};
  if(req.method!=='GET'){res.setHeader('Allow','GET');return reply(405,{error:C.marketUI.unavailable})}
  const query=new URL(req.url,'https://paperpit.vercel.app').searchParams;
  const asset=query.get('asset'),kind=query.get('kind'),interval=Number(query.get('interval'));
  if(!Object.hasOwn(R.marketData.pairs,asset)||!['bars','quote'].includes(kind)||kind==='bars'&&!R.marketData.intervals.includes(interval)||[...query.keys()].some(k=>!['asset','kind','interval'].includes(k)))return reply(400,{error:C.marketUI.unavailable});
  const endpoint=kind==='bars'?'OHLC':'Ticker',url=new URL('https://api.kraken.com/0/public/'+endpoint);
  url.searchParams.set('pair',R.marketData.pairs[asset]);if(kind==='bars')url.searchParams.set('interval',interval);
  try{
   const response=await fetchImpl(url,{cache:'no-store',signal:AbortSignal.timeout(R.marketData.timeoutMs),redirect:'error'});
   if(!response.ok)throw Error();const data=await response.json();
   if(!data||!Array.isArray(data.error)||data.error.length||!data.result||typeof data.result!=='object')throw Error();
   const value=Object.entries(data.result).find(([key])=>key!=='last')?.[1];
   if(kind==='bars'&&(!Array.isArray(value)||!value.length)||kind==='quote'&&!(Number(value?.b?.[0])>0&&Number(value?.a?.[0])>=Number(value?.b?.[0])))throw Error();
   data._paperpit={receivedAt:now(),provider:'Kraken'};
   res.statusCode=200;res.setHeader('Content-Type','application/json');res.setHeader('Cache-Control',kind==='quote'?'no-store':`public, max-age=0, s-maxage=${R.marketData.chartCacheSeconds}`);res.setHeader('X-Content-Type-Options','nosniff');res.end(JSON.stringify(data));
  }catch{return reply(502,{error:C.marketUI.unavailable})}
 };
}
module.exports={createMarketHandler};
