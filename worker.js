const prices={
  "آيفون 16 برو ماكس (iPhone 16 Pro Max 256GB)": 5299,
  "سامسونج جالكسي S25 الترا (Samsung S25 Ultra 512GB)": 4999,
  "ماك بوك اير 15 إنش M3 (MacBook Air M3)": 5499,
  "لابتوب ألعاب اسوس روج (ASUS ROG Zephyrus G16)": 6499,
  "ايباد برو 11 إنش مع شريحة M4 (iPad Pro M4)": 4199,
  "ايباد اير الجيل السادس M2 (iPad Air 11\" M2)": 2699,
  "سوني بلايستيشن 5 برو (PlayStation 5 Pro 2TB)": 3399
};
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const reply=(status,data={ok:false})=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
export default {
 async fetch(req,env){
  const url=new URL(req.url),path=url.pathname;
  if(!path.startsWith('/api/'))return env.ASSETS.fetch(req);
  if(!['/api/event','/api/order'].includes(path))return reply(404);
  if(req.method!=='POST')return reply(405);
  if(req.headers.get('origin')!==url.origin || !['alktrotok.com','www.alktrotok.com'].includes(url.hostname))return reply(403);
  if(req.headers.get('content-type')?.split(';')[0]!=='application/json'||Number(req.headers.get('content-length'))>4096)return reply(400);
  let b; try{const raw=await req.text();if(raw.length>2048)return reply(400);b=JSON.parse(raw)}catch{return reply(400)}
  if(typeof b?.sid!=='string'||!uuid.test(b.sid)||b.website)return reply(400);
  const time=new Date(Date.now()+10800000).toISOString().slice(0,19)+'+03:00';
  const order=path==='/api/order', event=order?'start':b.event;
  if(!['visit','start','whatsapp'].includes(event))return reply(400);
  try{
   const visit=env.DB.prepare('INSERT INTO visits(sid,day,started,whatsapp) VALUES(?,?,?,?) ON CONFLICT(sid) DO UPDATE SET started=max(started,excluded.started), whatsapp=max(whatsapp,excluded.whatsapp)').bind(b.sid,time.slice(0,10),Number(event==='start'),Number(event==='whatsapp'));
   if(!order){await visit.run();return reply(200,{ok:true})}
   const {name,phone,amount,service,device,request_id:id}=b;
   if(typeof id!=='string'||!uuid.test(id)||b.consent!==true||typeof name!=='string'||!/^\p{L}[\p{L}\p{M} ]{1,39}$/u.test(name)||typeof phone!=='string'||!/^05[0-9]{8}$/.test(phone)||!Number.isInteger(amount))return reply(400);
   if(service==='تقسيط أجهزة'){
    if(typeof device!=='string'||prices[device]!==amount)return reply(400);
   }else if(!['تابي','تمارا','إمكان','ميس بي','مهلة للراتب'].includes(service)||amount<300||amount>3000||device)return reply(400);
   const ref='SLF-'+crypto.randomUUID().replaceAll('-','').slice(0,14).toUpperCase();
   const insert=env.DB.prepare('INSERT INTO orders(ref,request_id,sid,created_at,name,phone,service,amount,device) VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(request_id) DO NOTHING').bind(ref,id,b.sid,time,name,phone,service,amount,device||null);
   const lookup=env.DB.prepare('SELECT ref FROM orders WHERE request_id=? AND sid=? AND phone=? AND amount=? AND service=? AND name=? AND device IS ?').bind(id,b.sid,phone,amount,service,name,device||null);
   const result=await env.DB.batch([visit,insert,lookup]);
   const saved=result[2].results[0]?.ref;
   return saved?reply(200,{ref:saved}):reply(409);
  }catch{return reply(503)}
 }
};