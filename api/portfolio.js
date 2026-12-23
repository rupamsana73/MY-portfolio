const {get,put,list}=require('@vercel/blob');
const {createHmac,randomUUID}=require('node:crypto');
const options={access:'private',addRandomSuffix:false,contentType:'application/json'};
async function board(){
 const item=await get('arcade/top.json',{access:'private',useCache:false});
 return item?{rows:await new Response(item.stream).json(),etag:item.blob.etag}:{rows:[]};
}
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 const fail=(code,error)=>res.status(code).json({error});
 if(!process.env.BLOB_READ_WRITE_TOKEN)return fail(503,'Storage unavailable. Please use email.');
 try{
 if(req.method==='GET'){
 const {rows}=await board();
 res.setHeader('Cache-Control','public, s-maxage=30');
 return res.json({rows})
 }
 if(req.method!=='POST')return fail(405,'Use POST');
 if(req.headers['sec-fetch-site']==='cross-site'||!req.headers['content-type']?.startsWith('application/json'))return fail(403,'Use the portfolio form.');
 const body=req.body;
 if(!body||JSON.stringify(body).length>5500||body.botcheck)return fail(400,'Invalid request');
 const {kind,alias,score,name,email,message,when}=body;
 const ip=req.headers['x-vercel-forwarded-for']||req.headers['x-real-ip']||req.socket.remoteAddress;
 const tag=createHmac('sha256',process.env.BLOB_READ_WRITE_TOKEN).update(String(ip)).digest('hex').slice(0,20);
 const time=new Date().toISOString();
 if(kind==='score'){
 if(typeof alias!=='string'||!/^[-a-zA-Z0-9_]{2,16}$/.test(alias)||!Number.isInteger(score)||score<1||score>100000)return fail(400,'Enter a short nickname and finish a game.');
 for(let i=0;i<3;i++){
 const {rows,etag}=await board();
 if(rows.some(x=>x.alias===alias&&x.score===score))return res.json({rows});
 const next=[...rows,{alias,score}].sort((a,b)=>b.score-a.score).slice(0,10);
 if(next.every((x,i)=>x===rows[i]))return res.json({rows});
 try{
 await put('arcade/top.json',JSON.stringify(next),{...options,...(etag?{allowOverwrite:true,ifMatch:etag}:{})});
 return res.json({rows:next})
 }catch(err){if(i===2)throw err}
 }
 }
 if(!['contact','interview'].includes(kind)||![name,email,message].every(v=>typeof v==='string'&&v.trim())||name.length>100||message.length>2500||email.length>254||!/^\S+@\S+\.\S+$/.test(email))return fail(400,'Check your contact details.');
 if(kind==='interview'&&(!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(when)||!(Date.parse(when+'+05:30')>Date.now())))return fail(400,'Choose a future date and time in India.');
 const prefix='inbox/'+time.slice(0,10)+'/'+tag+'/';
 const existing=await list({prefix,limit:6});
 if(existing.blobs.length>=6)return fail(429,'Message limit reached. Please email Rupam.');
 await put(prefix+kind+'-'+randomUUID()+'.json',JSON.stringify({kind,time,name,email,message,when:kind==='interview'?when+'+05:30':null}),options);
 return res.status(201).json({saved:true});
 }catch(e){console.error('Portfolio storage error',e.name);return fail(503,'Service temporarily unavailable. Please retry.')}
}
