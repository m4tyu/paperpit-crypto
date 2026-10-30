/* COPY_BOOTSTRAP */ if(typeof module!=='undefined'&&module.exports)require('../dist/app-copy.js');
function configured(){return !!(process.env.NEON_AUTH_BASE_URL&&process.env.NEON_AUTH_COOKIE_SECRET&&process.env.DATABASE_URL)}
function origin(req){const host=req.headers.host||'localhost:3000';return `${host.startsWith('localhost')||host.startsWith('127.0.0.1')?'http':'https'}://${host}`}
function sameOrigin(req){try{return new URL(req.headers.origin).origin===origin(req)}catch{return false}}
async function authFor(req,res){const toolkit=await import('@neondatabase/auth/server');return toolkit.createAuthServer({baseUrl:process.env.NEON_AUTH_BASE_URL,cookieSecret:process.env.NEON_AUTH_COOKIE_SECRET,sessionDataTtl:60,sameSite:'lax',context:()=>({getCookies:()=>toolkit.extractNeonAuthCookies(req.headers.cookie||''),setCookie:(name,value,options)=>{const previous=res.getHeader('Set-Cookie')||[];res.setHeader('Set-Cookie',[...(Array.isArray(previous)?previous:[previous]),toolkit.serializeSetCookie({name,value,...options})])},getHeader:name=>req.headers[name.toLowerCase()]||null,getOrigin:()=>origin(req),getFramework:()=> 'vercel-node'})})}
function send(res,status,data){res.statusCode=status;res.setHeader('Content-Type','application/json');res.setHeader('Cache-Control','no-store');res.end(JSON.stringify(data))}
const loadAuthToolkit=()=>import('@neondatabase/auth/server');
module.exports={configured,origin,sameOrigin,authFor,send,loadAuthToolkit};
