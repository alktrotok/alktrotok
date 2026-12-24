import React, { useState, useEffect } from 'react';
import { X, CheckCircle, MessageCircle, ArrowLeft, Shield, AlertCircle, Copy, Check } from 'lucide-react';
import { AdvanceRequest, ServiceCategory, DeviceItem } from '../types.ts';
import { SAUDI_CITIES, WORK_SECTORS, SALARY_RANGES, DEVICES_DATA } from '../data/mockData.ts';

interface RequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategory?: ServiceCategory;
  initialAmount?: number;
  initialDevice?: DeviceItem | null;
  ownerWhatsApp: string;
  onNewRequestAdded: (newReq: AdvanceRequest) => void;
}

export const RequestModal: React.FC<RequestModalProps> = ({
  isOpen,
  onClose,
  initialCategory = 'tabby',
  initialAmount = 3000,
  initialDevice = null,
  ownerWhatsApp,
  onNewRequestAdded
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState(SAUDI_CITIES[0]);
  const [category, setCategory] = useState<ServiceCategory>(initialCategory);
  const [amount, setAmount] = useState<number>(initialAmount);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>(initialDevice ? initialDevice.id : '');
  const [workSector, setWorkSector] = useState(WORK_SECTORS[0]);
  const [salaryRange, setSalaryRange] = useState(SALARY_RANGES[1]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  // Submission success state
  const [submittedOrder, setSubmittedOrder] = useState<AdvanceRequest | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setCategory(initialCategory);
      if (initialDevice) {
        setSelectedDeviceId(initialDevice.id);
        setAmount(initialDevice.price);
        setCategory('device_installment');
      } else {
        setAmount(initialAmount);
      }
      setSubmittedOrder(null);
      setErrors({});
    }
  }, [isOpen, initialCategory, initialAmount, initialDevice]);

  if (!isOpen) return null;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 3) {
      errs.fullName = 'يرجى إدخال الاسم الثلاثي على الأقل';
    }
    const cleanPhone = phone.trim().replace(/\s+/g, '');
    if (!cleanPhone || !/^05\d{8}$/.test(cleanPhone)) {
      errs.phone = 'يرجى إدخال رقم جوال سعودي صحيح يبدأ بـ 05 ويتكون من 10 أرقام';
    }
    if (!amount || amount < 500) {
      errs.amount = 'أقل مبلغ سلفة متاح هو 500 ريال';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const calculateInstallments = () => {
    if (category === 'month_end_delay') return { count: 1, monthly: amount };
    if (category === 'tabby' || category === 'tamara' || category === 'mispay') {
      return { count: 4, monthly: Math.round((amount / 4) * 100) / 100 };
    }
    if (category === 'emkan') {
      return { count: 12, monthly: Math.round((amount / 12) * 100) / 100 };
    }
    if (category === 'device_installment') {
      return { count: 4, monthly: Math.round((amount / 4) * 100) / 100 };
    }
    return { count: 4, monthly: Math.round((amount / 4) * 100) / 100 };
  };

  const getCategoryTitle = () => {
    switch (category) {
      case 'tabby':
        return 'سلفة تابي (4 دفعات)';
      case 'tamara':
        return 'سلفة تمارا (4 دفعات)';
      case 'emkan':
        return 'تمويل وسلفة إمكان (أقساط ممتدة)';
      case 'mispay':
        return 'سلفة ميس بيل (MisPay)';
      case 'month_end_delay':
        return 'مهلة سداد لآخر الشهر (مع الراتب)';
      case 'device_installment': {
        const dev = DEVICES_DATA.find((d) => d.id === selectedDeviceId);
        return dev ? `تقسيط جهاز: ${dev.name}` : 'تقسيط جهاز إلكتروني';
      }
      default:
        return 'سلفة فورية';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const refNumber = `SLF-${Math.floor(10000 + Math.random() * 90000)}`;
    const installments = calculateInstallments();
    const dev = category === 'device_installment' ? DEVICES_DATA.find((d) => d.id === selectedDeviceId) : undefined;

    const messageText = `*🌟 طلب سلفة جديد - سُلفة كليك*\n` +
      `📋 *رقم الطلب:* ${refNumber}\n` +
      `👤 *الاسم:* ${fullName.trim()}\n` +
      `📱 *رقم الجوال:* ${phone.trim()}\n` +
      `📍 *المدينة:* ${city}\n` +
      `💼 *القطاع الوظيفي:* ${workSector}\n` +
      `💳 *نوع الخدمة:* ${getCategoryTitle()}\n` +
      `💰 *المبلغ المطلوب:* ${amount.toLocaleString('ar-SA')} ريال\n` +
      `📅 *نظام السداد:* ${installments.count === 1 ? 'دفعة واحدة مع الراتب' : `${installments.count} دفعات (${installments.monthly.toLocaleString('ar-SA')} ر.س/شهر)`}\n` +
      (dev ? `📱 *الجهاز:* ${dev.name}\n` : '') +
      (notes ? `📝 *ملاحظات العميل:* ${notes}\n` : '') +
      `⏰ *تاريخ الطلب:* ${new Date().toLocaleDateString('ar-SA')} - ${new Date().toLocaleTimeString('ar-SA')}\n` +
      `---\n` +
      `أرجو التواصل معي لتنفيذ السلفة. شكراً لك!`;

    const newRequest: AdvanceRequest = {
      id: `req_${Date.now()}`,
      referenceNo: refNumber,
      fullName: fullName.trim(),
      phone: phone.trim(),
      city,
      category,
      categoryTitle: getCategoryTitle(),
      amount,
      installmentsCount: installments.count,
      monthlyInstallment: installments.monthly,
      deviceName: dev?.name,
      deviceId: dev?.id,
      workSector,
      salaryRange,
      notes,
      status: 'new',
      createdAt: 'الآن',
      whatsappMessage: messageText
    };

    onNewRequestAdded(newRequest);
    setSubmittedOrder(newRequest);
  };

  const handleDeviceChange = (devId: string) => {
    setSelectedDeviceId(devId);
    const dev = DEVICES_DATA.find((d) => d.id === devId);
    if (dev) {
      setAmount(dev.price);
    }
  };

  const getDirectWhatsAppUrl = (msg: string) => {
    const cleanNumber = ownerWhatsApp.replace(/\D/g, '');
    return `https://api.whatsapp.com/send?phone=${cleanNumber}&text=${encodeURIComponent(msg)}`;
  };

  const copyRefCode = () => {
    if (submittedOrder) {
      navigator.clipboard.writeText(submittedOrder.referenceNo);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl my-8 overflow-hidden text-right">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800/80 bg-slate-950/50">
          <div>
            <h3 className="text-lg font-black text-white">
              {submittedOrder ? 'تم تأكيد إرسال الطلب بنجاح 🎉' : 'تقديم طلب سلفة فورية'}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {submittedOrder ? 'خطوة أخيرة: اضغط زر الواتساب لإرسال الطلب مباشرة' : 'املأ بياناتك ليصل طلبك فوراً لإدارة الموقع ويتم التواصل معك'}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/60 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          
          {submittedOrder ? (
            /* Success & Immediate WhatsApp Dispatch Screen */
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 text-center">
                <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-emerald-500/10">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="text-base font-bold text-white mb-1">
                  طلبك جاهز للتنفيذ الفوري!
                </h4>
                <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                  تم تسجيل طلبك وحفظه بنظام الإدارة. لإتمام التحويل سريعاً، اضغط الزر أدناه لإرسال تفاصيل السلفة مباشرة إلى رقم واتساب المسؤول.
                </p>

                {/* Reference Code Box */}
                <div className="mt-4 inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-xs text-slate-400">رقم مرجع السلفة:</span>
                  <span className="text-sm font-extrabold text-emerald-400 tracking-wider">
                    {submittedOrder.referenceNo}
                  </span>
                  <button
                    onClick={copyRefCode}
                    className="p-1 hover:text-white text-slate-400 transition-colors cursor-pointer"
                    title="نسخ رقم الطلب"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Order Quick Summary */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-2 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>صاحب الطلب:</span>
                  <span className="font-bold text-white">{submittedOrder.fullName}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>نوع السلفة:</span>
                  <span className="font-bold text-emerald-400">{submittedOrder.categoryTitle}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>المبلغ المطلوب:</span>
                  <span className="font-bold text-white tabular-nums">{submittedOrder.amount.toLocaleString('ar-SA')} ر.س</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>طريقة التواصل:</span>
                  <span className="font-bold text-blue-400">{submittedOrder.phone}</span>
                </div>
              </div>

              {/* Action Buttons: Direct WhatsApp Dispatch */}
              <div className="space-y-3">
                <a
                  href={getDirectWhatsAppUrl(submittedOrder.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl text-sm font-black text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-xl shadow-emerald-500/25 transition-all text-center cursor-pointer active:scale-95"
                >
                  <MessageCircle className="w-5 h-5 fill-slate-950" />
                  <span>إرسال الطلب فوراً عبر واتساب إلى المتجر (0554199305) 📲</span>
                </a>

                <button
                  onClick={onClose}
                  className="w-full py-2.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  إغلاق والعودة للرئيسية
                </button>
              </div>

            </div>
          ) : (
            /* Input Form */
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Category Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2">
                  نوع الخدمة المطلوبة:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'tabby', title: 'سلفة تابي (4 دفعات)' },
                    { id: 'tamara', title: 'سلفة تمارا (4 دفعات)' },
                    { id: 'emkan', title: 'تمويل إمكان (أقساط)' },
                    { id: 'mispay', title: 'سلفة ميس بيل' },
                    { id: 'month_end_delay', title: 'مهلة لآخر الشهر' },
                    { id: 'device_installment', title: 'تقسيط جهاز إلكتروني' }
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategory(cat.id as ServiceCategory)}
                      className={`p-2 rounded-xl text-xs font-bold text-center border transition-all cursor-pointer ${
                        category === cat.id
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500 shadow-sm'
                          : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {cat.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* If Device installment is selected, show device dropdown */}
              {category === 'device_installment' && (
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    اختر الجهاز المراد تقسيطه:
                  </label>
                  <select
                    value={selectedDeviceId}
                    onChange={(e) => handleDeviceChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="">-- اختر جهازاً من القائمة --</option>
                    {DEVICES_DATA.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} ({d.price.toLocaleString('ar-SA')} ر.س)
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Personal Details: Full Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    الاسم الثلاثي: <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="مثال: محمد بن فهد القحطاني"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border text-xs text-white focus:outline-none transition-colors ${
                      errors.fullName ? 'border-rose-500' : 'border-slate-800 focus:border-emerald-500'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-[11px] text-rose-400">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    رقم الجوال (واتساب للتواصل): <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    placeholder="05XXXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border text-xs text-white text-right focus:outline-none transition-colors ${
                      errors.phone ? 'border-rose-500' : 'border-slate-800 focus:border-emerald-500'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-[11px] text-rose-400">{errors.phone}</p>
                  )}
                </div>
              </div>

              {/* City and Work Sector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    المدينة:
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    {SAUDI_CITIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    القطاع الوظيفي:
                  </label>
                  <select
                    value={workSector}
                    onChange={(e) => setWorkSector(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    {WORK_SECTORS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Amount and Salary Range */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    مبلغ السلفة المطلوب (ر.س): <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="number"
                    min={500}
                    step={100}
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500 tabular-nums"
                  />
                  {errors.amount && (
                    <p className="mt-1 text-[11px] text-rose-400">{errors.amount}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    متوسط الراتب الشهري:
                  </label>
                  <select
                    value={salaryRange}
                    onChange={(e) => setSalaryRange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500"
                  >
                    {SALARY_RANGES.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  ملاحظات إضافية أو وقت التواصل المفضل (اختياري):
                </label>
                <textarea
                  rows={2}
                  placeholder="مثال: يرجى التواصل بعد صلاة العصر، الراتب ينزل على بنك الراجحي..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Reassurance Notice */}
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-950 border border-slate-800/80 text-[11px] text-slate-400">
                <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  بياناتك مشفرة ولا يتم مشاركتها مطلقاً. يتم التواصل معك مباشرة عبر الواتساب لتأكيد الهوية وإيداع المبلغ.
                </span>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer active:scale-95"
              >
                <span>إرسال طلب السلفة الآن</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
