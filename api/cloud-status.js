const {configured,send}=require('../lib/neon-auth.cjs');
module.exports=(req,res)=>send(res,200,{configured:configured(),provider:'Neon',mode:'owner-only',auth:'same-origin managed session cookies'});
