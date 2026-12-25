import React, { useState, useEffect } from 'react';
import { MessageCircle, Copy, Check, Sparkles, Smartphone, ArrowLeft, X, AlertCircle } from 'lucide-react';
import { TawkeedService, formatTawkeedMessage, getTawkeedWhatsAppUrl, parseArabicNumber } from '../utils/whatsapp.ts';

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
  const [copied, setCopied] = useState<boolean>(false);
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

  const currentMessage = formatTawkeedMessage(currentParams);
  const whatsappUrl = getTawkeedWhatsAppUrl(currentParams);

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(currentMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  if (variant === 'modal' && !isOpen) {
    return null;
  }

  const content = (
    <div className="w-full bg-slate-900/95 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl backdrop-blur-xl text-right">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>طلب فوري ومباشر عبر واتساب توكيد</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-white">
            {service === 'تقسيط أجهزة' && deviceName ? `طلب تقسيط: ${deviceName}` : 'طلب سلفة فورية ميسرة'}
          </h3>
        </div>

        {variant === 'modal' && onClose && (
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="space-y-5">
        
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

        {/* 3. Optional First Name */}
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5">
            3. الاسم الأول <span className="text-slate-500 font-normal">(اختياري فقط):</span>
          </label>
          <input
            type="text"
            placeholder="مثال: فهد (اختياري)"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 text-right"
          />
        </div>

        {/* 4. Live Message Preview & Copy */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-bold text-slate-300">
              ملخص رسالة الطلب المرسلة للواتساب:
            </span>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'تم نسخ الرسالة!' : 'نسخ نص الرسالة'}</span>
            </button>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 font-mono whitespace-pre-line leading-relaxed select-all dir-rtl">
            {currentMessage}
          </div>
        </div>

        {/* 5. Instructions for WhatsApp Bot */}
        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-[12px] text-amber-200 leading-normal flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <strong className="block text-amber-300 mb-0.5">تعليمات هامة عند فتح الواتساب:</strong>
            اضغط زر الإرسال في واتساب، ثم اختر <strong>«طلب من الموقع»</strong> أو اكتب الرقم <strong>4</strong> إذا ظهرت لك القائمة التفاعلية في المحادثة.
          </div>
        </div>

        {/* 6. Complete Order via WhatsApp CTA */}
        <div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl text-sm font-black text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-xl shadow-emerald-500/25 transition-all text-center cursor-pointer active:scale-95 group"
          >
            <MessageCircle className="w-5 h-5 fill-slate-950" />
            <span>إكمال الطلب عبر واتساب توكيد</span>
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          </a>
          <p className="mt-2 text-center text-[11px] text-slate-500">
            سيتم فتح محادثة واتساب الرسمية مباشرة برقم 0554199305 وتجهيز نص الطلب دون تسجيل بياناتك لدينا.
          </p>
        </div>

      </div>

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
