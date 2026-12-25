import React, { useState, useEffect } from 'react';
import { Check, Sparkles, Smartphone, ArrowLeft, X, AlertCircle } from 'lucide-react';
import { TawkeedService, formatTawkeedMessage, getTawkeedWhatsAppUrl, parseArabicNumber } from '../utils/whatsapp.ts';
let sessionId = crypto.randomUUID();
try {
 const day=new Date(Date.now()+10800000).toISOString().slice(0,10);
 const key='slf-session-'+day;
 sessionId=sessionStorage.getItem(key)||sessionId;
 sessionStorage.setItem(key,sessionId);
} catch {}
const tracked=new Set<string>();
function recordStep(event:string){
 if(tracked.has(event))return;
 tracked.add(event);
 fetch('/api/event',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sid:sessionId,event}),keepalive:true}).then(r=>{if(!r.ok)tracked.delete(event)}).catch(()=>tracked.delete(event));
}
recordStep('visit');
document.addEventListener('click',e=>{
 if(!(e.target instanceof Element))return;
 if(e.target.closest('a[href*="wa.me/"],a[href*="api.whatsapp.com/"]'))recordStep('whatsapp');
 if(e.target.closest('#salary-delay button,#calculator button,#calculator input,#gateways button'))recordStep('start');
},true);


interface QuickOrderWidgetProps {
  initialService?: TawkeedService;
  initialAmount?: number;
  initialDeviceName?: string;
  variant?: 'inline' | 'modal';
  isOpen?: boolean;
  onClose?: () => void;
  onBrowseDevices?: () => void;
}

export const QuickOrderWidget: React.FC<QuickOrderWidgetProps> = ({
  initialService = 'تابي',
  initialAmount = 1000,
  initialDeviceName = '',
  variant = 'inline',
  isOpen = true,
  onClose,
  onBrowseDevices
}) => {
  const [service, setService] = useState<TawkeedService>(initialService);
  const [amount, setAmount] = useState<number>(initialAmount);
  const [customAmountText, setCustomAmountText] = useState<string>('');
  const [isCustomAmount, setIsCustomAmount] = useState<boolean>(false);
  const [firstName, setFirstName] = useState<string>('');
  const [deviceName, setDeviceName] = useState<string>(initialDeviceName);
  const [amountError, setAmountError] = useState<string>('');

  const PRESET_AMOUNTS = [300, 500, 1000, 1500, 2000, 2500, 3000];

  // Sync state with props when modal opens or props change
  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
    if (initialDeviceName) {
      setDeviceName(initialDeviceName);
      setService('تقسيط أجهزة');
      setAmount(initialAmount);
      setIsCustomAmount(false);
    } else if (initialAmount) {
      setAmount(initialAmount);
      if (PRESET_AMOUNTS.includes(initialAmount)) {
        setIsCustomAmount(false);
        setCustomAmountText('');
      } else {
        setIsCustomAmount(true);
        setCustomAmountText(initialAmount.toString());
      }
    }
  }, [initialService, initialAmount, initialDeviceName, isOpen]);

  // Validation
  useEffect(() => {
    if (service === 'تقسيط أجهزة') {
      setAmountError('');
      return;
    }

    if (amount < 300) {
      setAmountError('أقل مبلغ متاح للسلفة هو 300 ريال');
    } else if (amount > 3000) {
      setAmountError('الحد الأقصى للسلفة هو 3000 ريال');
    } else {
      setAmountError('');
    }
  }, [amount, service]);

  const handleSelectService = (s: TawkeedService) => {
    setService(s);
    if (s !== 'تقسيط أجهزة') {
      setDeviceName('');
      if (amount > 3000 || amount < 300) {
        setAmount(1000);
        setIsCustomAmount(false);
      }
    }
  };

  const handleSelectPreset = (val: number) => {
    setAmount(val);
    setIsCustomAmount(false);
    setCustomAmountText('');
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setCustomAmountText(raw);
    setIsCustomAmount(true);
    const parsed = parseArabicNumber(raw);
    setAmount(parsed);
  };

  // Build the message using the exact formula
  const currentParams = {
    service,
    amount,
    firstName: firstName.trim() || undefined,
    deviceName: service === 'تقسيط أجهزة' && deviceName.trim() ? deviceName.trim() : undefined
  };

  const whatsappUrl = getTawkeedWhatsAppUrl(currentParams);
  const [mobile,setMobile]=useState('');
  const [consent,setConsent]=useState(false);
  const [busy,setBusy]=useState(false);
  const [notice,setNotice]=useState('');
  const [receipt,setReceipt]=useState<{ref:string,url:string,label:string}|null>(null);
  const lock=React.useRef(false);
  const trap=React.useRef<HTMLInputElement>(null);
  const retry=React.useRef({key:'',id:''});
  useEffect(()=>{if(isOpen&&variant==='modal')recordStep('start')},[isOpen,variant]);
  const confirmOrder=async()=>{
   if(lock.current)return;
   recordStep('start');
   const name=firstName.trim(),phone=mobile.replace(/[٠-٩]/g,x=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(x))).replace(/[\s-]/g,'').replace(/^(?:\+?966|00966)5/,'05');
   if(!/^\p{L}[\p{L}\p{M} ]{1,39}$/u.test(name))return setNotice('اكتب اسمك الأول بحرفين على الأقل');
   if(!/^05[0-9]{8}$/.test(phone))return setNotice('اكتب رقم جوال سعودي يبدأ بـ 05 من 10 أرقام');
   if(!consent)return setNotice('نحتاج موافقتك لحفظ الطلب والتواصل معك');
   if(!Number.isInteger(amount)||amountError||(service==='تقسيط أجهزة'?!deviceName:amount<300||amount>3000))return setNotice('راجع المبلغ أو اختر الجهاز من قائمة الأجهزة');
   const body={sid:sessionId,name,phone,consent,service,amount,device:service==='تقسيط أجهزة'?deviceName:'',website:trap.current?.value||''};
   const key=JSON.stringify(body);
   if(retry.current.key!==key)retry.current={key,id:crypto.randomUUID()};
   lock.current=true;setBusy(true);setNotice('');
   const abort=new AbortController();const timeout=setTimeout(()=>abort.abort(),15000);
   try{
    const response=await fetch('/api/order',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,request_id:retry.current.id}),signal:abort.signal});
    if(!response.ok)throw Error();
    const {ref}=await response.json();if(!/^SLF-[A-F0-9]{14}$/.test(ref))throw Error();
    setReceipt({ref,url:whatsappUrl+encodeURIComponent('\nالمرجع: '+ref),label:(body.device||service)+' · '+amount+' ريال'});
    setFirstName('');setMobile('');setConsent(false);retry.current={key:'',id:''};
   }catch{setNotice('ما قدرنا نؤكد حفظ الطلب. أعد المحاولة بنفس البيانات أو تواصل معنا عبر واتساب.');}
   finally{clearTimeout(timeout);lock.current=false;setBusy(false)}
  };

  if (variant === 'modal' && !isOpen) {
    return null;
  }

  const content = receipt ? <section role="status" className="bg-slate-900 text-white rounded-3xl p-7 text-center space-y-5 border border-emerald-400">
    <Check className="mx-auto text-emerald-400 size-12"/><h3 className="font-bold text-2xl">تم استلام طلبك بنجاح</h3><p>{receipt.label}</p>
    <p>احتفظ برقم الطلب للمتابعة</p><strong dir="ltr" className="block text-emerald-300 text-xl">{receipt.ref}</strong>
    <p>طلبك بانتظار المراجعة. ما تحتاج ترسل أي رسالة.</p>
    <a className="block underline text-emerald-300" href={receipt.url} target="_blank" rel="noopener noreferrer">تواصل عبر واتساب (اختياري)</a>
    <button type="button" className="rounded-xl px-5 py-3 bg-slate-700" onClick={()=>{setReceipt(null);if(variant==='modal')onClose?.()}}> {variant==='modal'?'إغلاق':'طلب جديد'} </button></section> : (
    <div onInputCapture={()=>recordStep('start')} onClickCapture={()=>recordStep('start')} className="w-full bg-slate-900/95 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl backdrop-blur-xl text-right">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>سجّل طلبك من الموقع</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-white">
            {service === 'تقسيط أجهزة' && deviceName ? `طلب تقسيط: ${deviceName}` : 'طلب سلفة فورية ميسرة'}
          </h3>
        </div>

        {variant === 'modal' && onClose && (
          <button
            disabled={busy} onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <fieldset disabled={busy} className="space-y-5 min-w-0">
        
        {/* 1. Services Selection */}
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-2">
            1. اختر نوع الخدمة أو البوابة:
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
            {(['تابي', 'تمارا', 'إمكان', 'ميس بي', 'مهلة للراتب'] as TawkeedService[]).map((srv) => (
              <button
                key={srv}
                type="button"
                onClick={() => handleSelectService(srv)}
                className={`py-2.5 px-3 rounded-xl border text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                  service === srv
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500 shadow-md shadow-emerald-500/10 scale-[1.02]'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {srv}
              </button>
            ))}
          </div>

          {service === 'تقسيط أجهزة' && (
            <div className="mt-2.5 flex items-center justify-between p-2.5 rounded-xl bg-purple-950/30 border border-purple-800/40 text-xs">
              <div className="flex items-center gap-2 text-purple-300 font-bold">
                <Smartphone className="w-4 h-4 text-purple-400 shrink-0" />
                <span>تقسيط جهاز: {deviceName || 'جهاز إلكتروني'} ({amount} ريال)</span>
              </div>
              {onBrowseDevices && (
                <button
                  type="button"
                  onClick={onBrowseDevices}
                  className="text-xs text-purple-300 hover:text-white underline cursor-pointer"
                >
                  تغيير الجهاز
                </button>
              )}
            </div>
          )}
        </div>

        {/* 2. Amount Selection */}
        {service === 'تقسيط أجهزة' ? (
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-bold text-slate-300">
                2. سعر الجهاز المطلوب (بدون حد أقصى):
              </label>
              <span className="text-base font-black text-emerald-400 tabular-nums">
                {amount} ريال
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              يتم اعتماد سعر الجهاز الرسمي وتقسيطه حسب خطة التقسيط المختارة.
            </p>
          </div>
        ) : (
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-slate-300">
                2. حدد مبلغ السلفة المطلوب (300 إلى 3000 ريال):
              </label>
              <span className="text-base font-black text-emerald-400 tabular-nums">
                {amount > 0 ? `${amount} ريال` : '0 ريال'}
              </span>
            </div>

            {/* Presets */}
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5 mb-2.5">
              {PRESET_AMOUNTS.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => handleSelectPreset(val)}
                  className={`py-2 px-1 text-xs font-bold rounded-lg border transition-all cursor-pointer tabular-nums text-center ${
                    !isCustomAmount && amount === val
                      ? 'bg-emerald-400 text-slate-950 border-emerald-400 font-black shadow-sm'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>

            {/* Custom Amount */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="أو اكتب مبلغاً آخر (مثال: 800 أو 2200)"
                value={customAmountText}
                onChange={handleCustomAmountChange}
                className="flex-1 px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 text-right"
              />
              <span className="text-xs font-bold text-slate-400 shrink-0">ريال</span>
            </div>

            {amountError && (
              <p className="mt-1.5 text-[11px] text-rose-400 font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{amountError}</span>
              </p>
            )}
          </div>
        )}

        <label className="block text-sm text-slate-200">الاسم الأول
          <input value={firstName} onChange={e=>setFirstName(e.target.value)} autoComplete="given-name" maxLength={40} placeholder="مثال: فهد" className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-base text-white" />
        </label>
        <label className="block text-sm text-slate-200">رقم الجوال للتواصل عبر واتساب
          <input value={mobile} type="tel" autoComplete="tel" dir="ltr" onChange={e=>setMobile(e.target.value)} maxLength={20} placeholder="05XXXXXXXX" className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-base text-white text-right" />
        </label>
        <input hidden tabIndex={-1} ref={trap} autoComplete="off" name="website" />
        <div className="rounded-xl bg-slate-800 p-3 text-white text-sm">{deviceName||service} · {amount} ريال</div>
        <label className="flex items-start gap-3 text-sm text-slate-200 leading-6"><input type="checkbox" className="mt-1 size-5 shrink-0 accent-emerald-500" checked={consent} onChange={e=>setConsent(e.target.checked)}/>أوافق على حفظ بيانات طلبي لدى المتجر عبر Cloudflare والتواصل معي عبر واتساب لمتابعته.</label>
        {notice&&<p role="alert" className="text-amber-300 text-sm">{notice}</p>}
        <button type="button" disabled={busy} onClick={confirmOrder} className="w-full rounded-2xl bg-emerald-400 text-slate-950 py-4 font-bold cursor-pointer disabled:opacity-60">{busy?'جارٍ حفظ طلبك…':'تأكيد الطلب'}</button>
        <p className="text-center text-xs text-slate-300">يُسجّل الطلب هنا دون فتح واتساب. يخضع الطلب للمراجعة.</p>

      </fieldset>

    </div>
  );

  if (variant === 'modal') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
        <div className="relative w-full max-w-xl my-6">
          {content}
        </div>
      </div>
    );
  }

  return content;
};
