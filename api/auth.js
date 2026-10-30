/* COPY_BOOTSTRAP */ if(typeof module!=='undefined'&&module.exports)require('../dist/app-copy.js');
const {configured,origin,sameOrigin,send,loadAuthToolkit}=require('../lib/neon-auth.cjs');
const {hostCookies,socialBody}=require('../lib/auth-proxy.cjs');
const {sessionUser}=require('../lib/auth-flow.cjs');
const allowed=new Set(['get-session','sign-in/email','sign-in/social','sign-up/email','sign-out','token','email-otp/send-verification-otp','email-otp/verify-email','email-otp/check-verification-otp','email-otp/reset-password','request-password-reset','reset-password','callback']);
module.exports=async function(req,res){
 if(!configured())return send(res,503,{error:globalThis.BantayCopy.raw('t_28b7faac3c6e')});
 if(!['GET','POST'].includes(req.method))return send(res,405,{error:globalThis.BantayCopy.raw('t_65695a6ec795')});
 const url=new URL(req.url,origin(req)),path=String(req.query?.path||url.searchParams.get('path')||url.pathname.replace(/^\/api\/auth\/?/,'')).replace(/^\/+|\/+$/g,'');
 if(!allowed.has(path))return send(res,404,{error:globalThis.BantayCopy.raw('t_ea511b8d3002')});
 if(req.method==='POST'&&!sameOrigin(req))return send(res,403,{error:globalThis.BantayCopy.raw('t_2b616b2ac8cb')});
 let body=req.body;if(Buffer.isBuffer(body))body=body.toString('utf8');if(typeof body==='string'){try{body=JSON.parse(body)}catch{return send(res,400,{error:globalThis.BantayCopy.raw('t_77c4986cd1c8')})}}
 if(path==='sign-in/social'){body=socialBody(body,url.origin);if(!body)return send(res,400,{error:globalThis.BantayCopy.authUI.providerUnavailable})}
 try{
  const toolkit=await loadAuthToolkit();url.searchParams.delete('path');const callback=path==='callback';if(callback){if(req.method!=='GET')return send(res,405,{error:globalThis.BantayCopy.raw('t_65695a6ec795')});url.searchParams.set('disableCookieCache','true')}
  const init={method:req.method,headers:new Headers(Object.entries(req.headers).filter(([,v])=>typeof v==='string'))};
  if(req.method==='POST'){init.body=JSON.stringify(body||{});init.duplex='half';init.headers.set('content-type','application/json');init.headers.delete('content-length')}
  const response=await toolkit.handleAuthProxyRequest({request:new Request(url,init),path:callback?'get-session':path,baseUrl:process.env.NEON_AUTH_BASE_URL,cookieSecret:process.env.NEON_AUTH_COOKIE_SECRET,sessionDataTtl:60,sameSite:'lax'});
  res.setHeader('Set-Cookie',hostCookies(response.headers,toolkit));res.setHeader('Cache-Control','no-store');
  if(callback){const data=await response.json().catch(()=>null),account=sessionUser(data);res.statusCode=303;res.setHeader('Location',response.ok&&account?'/'+'#lobby':'/?auth_error=oauth#lobby');return res.end()}
  res.statusCode=response.status;for(const[k,v]of response.headers)if(!['set-cookie','cache-control'].includes(k.toLowerCase()))res.setHeader(k,v);res.end(Buffer.from(await response.arrayBuffer()));
 }catch{return send(res,502,{error:globalThis.BantayCopy.raw('t_2ebec883730f')})}
};
