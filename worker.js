const receiptHook="https://alktrotok.app.n8n.cloud/webhook/09f16055-2cfc-4102-b374-8182c7f596c1";
const newTicket=()=>crypto.randomUUID()+crypto.randomUUID();
async function dispatchReceipt(ticket,db){
 let status='network';
 try{const response=await fetch(receiptHook,{method:'POST',redirect:'manual',headers:{'Content-Type':'application/json'},body:JSON.stringify({ticket})});status='http_'+response.status;}catch(e){status='network_'+e.name+' '+String(e.message).replace(/https?:[^ ]+/g,'service').slice(0,100)}
 await db.prepare("UPDATE order_receipts SET provider_id=? WHERE token=? AND state='pending'").bind(status,ticket).run();
}
async function handleReceipt(req,db){
 if(req.method!=='POST'||req.headers.get('content-type')?.split(';')[0]!=='application/json'||Number(req.headers.get('content-length'))>1024)return reply(400);
 const {ticket,action,provider}=await req.json();
 if(typeof ticket!=='string'||!(/^[a-f0-9-]{72}$/).test(ticket))return reply(403);
 if(action==='claim'){
  const r=await db.prepare("UPDATE order_receipts SET state='checking',updated_utc=CURRENT_TIMESTAMP WHERE token=? AND state='pending' AND consent_utc>datetime('now','-12 hours') AND ref IN (SELECT ref FROM orders WHERE status='جديد') RETURNING ref").bind(ticket).first();
  if(!r)return reply(200,{ok:false});
  const order=await db.prepare('SELECT phone,ref FROM orders WHERE ref=?').bind(r.ref).first();
  return reply(200,order);
 }
 const gate=['ready','hold'].includes(action);
 if(!gate&&!['accepted','failed'].includes(action))return reply(400);
 const id=typeof provider==='string'?provider.slice(0,120):null;
 const result=await db.prepare("UPDATE order_receipts SET state=?,provider_id=?,updated_utc=CURRENT_TIMESTAMP WHERE token=? AND state=? AND (? != 'ready' OR ref IN (SELECT ref FROM orders WHERE status='جديد' AND phone <> '0500000000'))").bind(action,id,ticket,gate?'checking':'ready',action).run();
 return reply(200,{ready:action==='ready'&&result.meta.changes>0});
}
async function recheck(db){
 const jobs=await db.prepare("SELECT r.ref FROM order_receipts r JOIN orders o ON o.ref=r.ref WHERE o.status='جديد' AND r.state IN ('pending','hold','checking') AND r.consent_utc>datetime('now','-12 hours') AND r.updated_utc<datetime('now','-45 minutes') ORDER BY r.updated_utc LIMIT 5").all();
 for(const row of jobs.results){const ticket=newTicket();const lock=await db.prepare("UPDATE order_receipts SET token=?,state='pending',updated_utc=CURRENT_TIMESTAMP WHERE ref=? AND state IN ('pending','hold','checking') AND updated_utc<datetime('now','-45 minutes')").bind(ticket,row.ref).run();if(lock.meta.changes)await dispatchReceipt(ticket,db).catch(()=>{});}
}
const agents=['ساره العبلان','زهرا'];
const states=['جديد','جارٍ التواصل','بانتظار رد العميل','مكتمل','ملغي'];
async function staffApi(req,db,b){
 const digest=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),x=>x.toString(16).padStart(2,'0')).join('');
 const key='__Host-slfStaff';
 const cookie=(req.headers.get('Cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(key+'='))?.slice(key.length+1);
 const hash=cookie?await digest(cookie):'';
 const device=hash?await db.prepare("SELECT code,agent,approved FROM staff_devices WHERE token_hash=? AND expires_utc>CURRENT_TIMESTAMP AND (approved=1 OR requested_utc>datetime('now','-30 minutes'))").bind(hash).first():null;
 if(b.action==='logout'){
  if(hash)await db.prepare('DELETE FROM staff_devices WHERE token_hash=?').bind(hash).run();
  return Response.json({ok:true},{headers:{'Set-Cookie':key+'=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0','Cache-Control':'no-store'}});
 }
 if(!device && b.action==='pair' && agents.includes(b.agent)){
  const token=crypto.randomUUID()+crypto.randomUUID(),code=crypto.randomUUID().replaceAll('-','').slice(0,12).toUpperCase();
  const ins=await db.prepare("INSERT INTO staff_devices(code,token_hash,agent) SELECT ?,?,? WHERE (SELECT COUNT(*) FROM staff_devices WHERE requested_utc>datetime('now','-30 minutes') AND approved=0)<20").bind(code,await digest(token),b.agent).run();
  if(!ins.meta.changes)return reply(429);
  return Response.json({code,agent:b.agent},{headers:{'Set-Cookie':key+'='+token+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=1209600','Cache-Control':'no-store'}});
 }
 if(!device)return reply(401);
 const {agent,code,approved}=device;
 if(approved!==1)return reply(200,{agent,code});
 if(b.action==='update'){
  if(!states.includes(b.status)||typeof b.ref!=='string')return reply(400);
  const q='UPDATE orders SET status=? WHERE ref=? AND ref IN (SELECT ref FROM staff_queue WHERE agent=?)';
  const [changed]=await db.batch([db.prepare(q).bind(b.status,b.ref,agent),db.prepare('INSERT INTO staff_history(ref,agent,status) SELECT ref,agent,? FROM staff_queue WHERE ref=? AND agent=?').bind(b.status,b.ref,agent)]);
  if(!changed.meta.changes)return reply(404);
 }
 const page=Number.isInteger(b.page)&&b.page>=0&&b.page<10000?b.page:0;
 const rows=await db.prepare("SELECT o.ref,o.created_at,o.name,o.phone,o.service,o.amount,o.device,o.status FROM staff_queue q JOIN orders o ON o.ref=q.ref WHERE q.agent=? ORDER BY (o.status='جديد') DESC,q.seq DESC LIMIT 31 OFFSET ?").bind(agent,page*30).all();
 const summary=await db.prepare("SELECT count(*) n,max(seq) latest FROM staff_queue q JOIN orders o ON o.ref=q.ref WHERE q.agent=? AND o.status='جديد'").bind(agent).first();
 return reply(200,{agent,orders:rows.results.slice(0,30),more:rows.results.length>30,...summary});
}
const dashboard="<!doctype html><html lang=\"ar\" dir=\"rtl\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>طلبات الكتروتوك</title><style>*{box-sizing:border-box}body{margin:0 auto;padding:22px 16px;max-width:840px;background:#071124;color:#eff6ff;font:16px/1.7 system-ui}header,nav{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px}strong,small{color:#5eebc3}h1{font-size:24px;margin:16px 0}article,section{padding:20px;margin:15px 0;background:#10213b;border:1px solid #29405d;border-radius:18px;overflow-wrap:anywhere}button,select,a{font:inherit;background:#204061;color:white;display:inline-block;padding:9px 14px;margin:4px;border:0;border-radius:10px;cursor:pointer;text-decoration:none}button.primary,a{background:#61e5c1;color:#031626;font-weight:700}button:disabled{opacity:.45}p{color:#bed0e4;margin:8px 0}code{font-size:22px;letter-spacing:2px}#note{color:#ffe19e}[hidden]{display:none!important}</style><header><strong>الكتروتوك · خدمة العملاء</strong><button id=\"out\" hidden>إلغاء ربط الجهاز</button></header><h1 id=\"title\">متابعة الطلبات</h1><p id=\"note\" role=\"status\"></p><section id=\"join\" hidden><h2>ربط جهاز العمل</h2><p>اختاري اسمك واطلبي اعتماد الجهاز من المدير. لا تشاركي الرمز مع أحد غيره.</p><select id=\"agent\" aria-label=\"الموظفة\"><option>ساره العبلان</option><option>زهرا</option></select><button class=\"primary\" id=\"pair\">طلب اعتماد الجهاز</button></section><section hidden id=\"waiting\"><p id=\"who\"></p><code id=\"code\"></code><p>أرسلي الرمز للمدير خلال ٣٠ دقيقة. تتحدث الصفحة تلقائيًا بعد الموافقة. مدة الربط ١٤ يومًا.</p></section><main id=\"list\" hidden><nav><button id=\"notify\">تفعيل تنبيهات المتصفح</button><button id=\"reload\">تحديث</button><a href=\"https://chat.tawked.com\" target=\"_blank\" rel=\"noopener noreferrer\">فتح توكيد شات</a></nav><p>تحديث كل ٣٠ ثانية ما دامت اللوحة مفتوحة. انسخي رقم العميل للتواصل من حساب المتجر. تغيير الحالة لا يرسل رسالة.</p><div id=\"cards\"></div><nav><button id=\"prev\">السابق</button><button id=\"next\">التالي</button></nav></main><script nonce=\"NONCEVALUE\">\nconst el=id=>document.getElementById(id);let page=0,latest=0,busy=false;\nfunction mode(m){for(const k of ['join','waiting','list'])el(k).hidden=m!==k;el('out').hidden=m==='join';if(m!=='list'){el('cards').replaceChildren();el('title').textContent='متابعة الطلبات';document.title='طلبات الكتروتوك'}}\nfunction add(root,tag,text){const n=document.createElement(tag);n.textContent=text;root.append(n);return n}\nasync function load(action='list',extra={}){if(busy)return;busy=true;try{\n const r=await fetch('/api/staff',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,page,...extra}),signal:AbortSignal.timeout(15000)});\n if(r.status===401||action==='logout'&&r.ok){mode('join');el('note').textContent='';latest=page=0;return}\n if(!r.ok)throw Error();const d=await r.json();el('note').textContent='';\n if(d.code){mode('waiting');el('who').textContent='رمز اعتماد جهاز '+d.agent;el('code').textContent=d.code;return}\n mode('list');el('title').textContent=d.agent+' · طلبات جديدة: '+d.n;document.title='('+d.n+') طلبات الكتروتوك';\n if(d.latest>latest){latest=d.latest;el('note').textContent='لديك طلب جديد بانتظار المتابعة';try{if('Notification' in window&&Notification.permission==='granted')new Notification('الكتروتوك · طلب جديد',{body:'افتحي لوحة الطلبات للمتابعة'})}catch{}}\n el('prev').disabled=page===0;el('next').disabled=!d.more;let root=el('cards');root.replaceChildren();if(!d.orders.length)add(root,'section','لا توجد طلبات في هذه الصفحة');\n for(const o of d.orders){let card=add(root,'article','');add(card,'small',o.ref+' · '+o.created_at.slice(0,16).replace('T',' '));add(card,'h2',o.name+' · '+o.status);add(card,'p',(o.device||o.service)+' · '+o.amount+' ريال');let copy=add(card,'button',o.phone+' · نسخ');copy.onclick=async()=>{try{await navigator.clipboard.writeText(o.phone);copy.textContent='تم النسخ'}catch{copy.textContent=o.phone}};for(const state of ['جديد','جارٍ التواصل','بانتظار رد العميل','مكتمل','ملغي']){if(state===o.status)continue;let b=add(card,'button',state);b.onclick=()=>{if(confirm('تغيير حالة '+o.ref+' إلى '+state+'؟'))load('update',{ref:o.ref,status:state})}}}\n }catch{el('note').textContent='تعذّر التحديث، تحققي من الاتصال وأعيدي المحاولة.'}finally{busy=false}}\nel('pair').onclick=()=>load('pair',{agent:el('agent').value});el('out').onclick=()=>{if(confirm('إلغاء ربط هذا الجهاز؟'))load('logout')};el('reload').onclick=()=>load();el('prev').onclick=()=>{if(!busy){page--;load()}};el('next').onclick=()=>{if(!busy){page++;load()}};el('notify').onclick=async()=>{if('Notification' in window&&await Notification.requestPermission()==='granted')el('notify').textContent='التنبيهات مفعلة';else el('notify').textContent='التنبيهات داخل اللوحة فقط'};load();setInterval(()=>{if(el('join').hidden)load()},30000);window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});</script></html>";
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
 async scheduled(event,env,ctx){ctx.waitUntil(recheck(env.DB))},
 async fetch(req,env,ctx){
  const url=new URL(req.url),path=url.pathname;
  if(!path.startsWith('/api/'))return env.ASSETS.fetch(req);
  if(path==='/api/team'&&req.method==='GET'){const nonce=crypto.randomUUID();return new Response(dashboard.replace('NONCEVALUE',nonce),{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'private,no-store','X-Robots-Tag':'noindex','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; script-src 'nonce-"+nonce+"'"}})}
  if(path==='/api/receipt'){try{return await handleReceipt(req,env.DB)}catch{return reply(400)}}
  if(!['/api/event','/api/order','/api/staff'].includes(path))return reply(404);
  if(req.method!=='POST')return reply(405);
  if(req.headers.get('origin')!==url.origin || !['alktrotok.com','www.alktrotok.com'].includes(url.hostname))return reply(403);
  if(req.headers.get('content-type')?.split(';')[0]!=='application/json'||Number(req.headers.get('content-length'))>4096)return reply(400);
  let b; try{const raw=await req.text();if(raw.length>2048)return reply(400);b=JSON.parse(raw)}catch{return reply(400)}
  if(path==='/api/staff'){try{return await staffApi(req,env.DB,b)}catch{return reply(503)}}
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
   const ticket=newTicket();
   const queue=env.DB.prepare("INSERT INTO order_receipts(ref,token) SELECT ref,? FROM orders WHERE ref=? AND request_id=? AND NOT EXISTS (SELECT 1 FROM order_receipts r JOIN orders o ON o.ref=r.ref WHERE o.phone=? AND r.consent_utc>datetime('now','-10 minutes')) ON CONFLICT(ref) DO NOTHING RETURNING ref").bind(ticket,ref,id,phone);
   const result=await env.DB.batch([visit,insert,lookup,queue]);
   const saved=result[2].results[0]?.ref;
   if(saved===ref){const receipt=await env.DB.prepare('SELECT ref FROM order_receipts WHERE token=?').bind(ticket).first();if(receipt)ctx.waitUntil(dispatchReceipt(ticket,env.DB));}
   return saved?reply(200,{ref:saved}):reply(409);
  }catch{return reply(503)}
 }
};