import React, { useState } from 'react';
import { X, Smartphone, MessageCircle, Phone, Search, Trash2, CheckCircle2, RefreshCw, Volume2, Shield, Settings, Copy, Check } from 'lucide-react';
import { AdvanceRequest, RequestStatus } from '../types.ts';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  requests: AdvanceRequest[];
  ownerWhatsApp: string;
  onUpdateOwnerWhatsApp: (phone: string) => void;
  onUpdateStatus: (id: string, status: RequestStatus) => void;
  onDeleteRequest: (id: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  requests,
  ownerWhatsApp,
  onUpdateOwnerWhatsApp,
  onUpdateStatus,
  onDeleteRequest
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [phoneInput, setPhoneInput] = useState(ownerWhatsApp);
  const [isEditingPhone, setIsEditingPhone] = useState(false);
  const [phoneSavedToast, setPhoneSavedToast] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSavePhone = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateOwnerWhatsApp(phoneInput);
    setIsEditingPhone(false);
    setPhoneSavedToast(true);
    setTimeout(() => setPhoneSavedToast(false), 2500);
  };

  const playChimeSound = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.15); // A5
      gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.45);
    } catch {
      // Audio not permitted or supported
    }
  };

  const filteredRequests = requests.filter((req) => {
    const matchesSearch =
      req.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.phone.includes(searchTerm) ||
      req.referenceNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.city.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || req.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: RequestStatus) => {
    switch (status) {
      case 'new':
        return <span className="text-[11px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">جديد 🔔</span>;
      case 'contacted':
        return <span className="text-[11px] font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">تم التواصل</span>;
      case 'processing':
        return <span className="text-[11px] font-bold text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">جاري التنفيذ</span>;
      case 'completed':
        return <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">تمت السلفة ✓</span>;
      case 'rejected':
        return <span className="text-[11px] font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">ملغي</span>;
    }
  };

  const getCustomerWhatsAppChatUrl = (req: AdvanceRequest) => {
    let cleanPhone = req.phone.replace(/\D/g, '');
    if (cleanPhone.startsWith('05')) {
      cleanPhone = '966' + cleanPhone.substring(1);
    }
    const message = `أهلاً بك أخي/أختي ${req.fullName}،\nمعك إدارة منصة سُلفة كليك بخصوص طلبك رقم (${req.referenceNo}) لسلفة بقيمة ${req.amount.toLocaleString('ar-SA')} ريال عبر ${req.categoryTitle}.\nنود إتمام إجراءات السلفة لك فوراً. هل أنت متاح الآن؟`;
    return `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(message)}`;
  };

  const copyOrderDetails = (req: AdvanceRequest) => {
    navigator.clipboard.writeText(req.whatsappMessage);
    setCopiedId(req.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl my-6 flex flex-col max-h-[90vh] text-right overflow-hidden">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 border-b border-slate-800 bg-slate-950/70 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black text-white">لوحة إدارة السلف واستقبال الطلبات</h3>
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {requests.length} طلبات
                </span>
              </div>
              <p className="text-xs text-slate-400">
                هنا تصلك طلبات السلفة مباشرة على جوالك لتتواصل مع العميل وتنفذها عبر الواتساب
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={playChimeSound}
              title="تجربة صوت تنبيه الطلب الجديد"
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
            >
              <Volume2 className="w-4 h-4 text-emerald-400" />
              <span className="hidden sm:inline">صوت الإشعار</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/80 hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Owner WhatsApp Number Config Strip */}
        <div className="p-4 bg-slate-950 border-b border-slate-800/80 shrink-0">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5 text-slate-300">
              <Settings className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                رقم واتساب أعمال المتجر لاستقبال طلبات السلفة:
              </span>
              <span className="font-bold text-emerald-400 dir-ltr font-mono bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">
                0554199305 (+{ownerWhatsApp})
              </span>
            </div>

            {isEditingPhone ? (
              <form onSubmit={handleSavePhone} className="flex items-center gap-2">
                <input
                  type="text"
                  dir="ltr"
                  placeholder="9665xxxxxxxx"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-emerald-500 text-slate-950 rounded-lg font-bold text-xs hover:bg-emerald-400 cursor-pointer"
                >
                  حفظ الرقم
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditingPhone(false)}
                  className="px-2 py-1.5 text-slate-400 hover:text-white text-xs cursor-pointer"
                >
                  إلغاء
                </button>
              </form>
            ) : (
              <div className="flex items-center gap-2">
                {phoneSavedToast && (
                  <span className="text-emerald-400 text-xs font-bold animate-pulse">
                    تم حفظ رقم الجوال بنجاح ✓
                  </span>
                )}
                <button
                  onClick={() => setIsEditingPhone(true)}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  تغيير رقم جوال الإدارة
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="p-4 bg-slate-900/90 border-b border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="بحث بالاسم، الجوال، أو رقم الطلب..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pr-9 pl-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
            {[
              { id: 'all', label: 'الكل' },
              { id: 'new', label: 'الجديدة' },
              { id: 'contacted', label: 'تم التواصل' },
              { id: 'processing', label: 'جاري التنفيذ' },
              { id: 'completed', label: 'المكتملة' },
              { id: 'rejected', label: 'الملغية' }
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setStatusFilter(f.id)}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                  statusFilter === f.id
                    ? 'bg-emerald-500 text-slate-950 font-bold'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Orders List Area (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {filteredRequests.length === 0 ? (
            <div className="text-center py-16">
              <Smartphone className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <p className="text-sm font-bold text-slate-400">لا توجد طلبات تطابق الفلتر الحالي</p>
              <p className="text-xs text-slate-500 mt-1">أي طلب سلفة يقدمه العميل سيظهر هنا فوراً وتصله على جوالك</p>
            </div>
          ) : (
            filteredRequests.map((req) => (
              <div
                key={req.id}
                className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 transition-all space-y-4"
              >
                {/* Header row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono font-bold text-sm text-emerald-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                      {req.referenceNo}
                    </span>
                    <h4 className="text-sm font-bold text-white">{req.fullName}</h4>
                    <span className="text-slate-500 text-xs">·</span>
                    <span className="text-xs text-slate-400">{req.city}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-500">{req.createdAt}</span>
                    {getStatusBadge(req.status)}
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                    <span className="text-slate-500 block mb-0.5">نوع السلفة:</span>
                    <span className="font-bold text-slate-200">{req.categoryTitle}</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                    <span className="text-slate-500 block mb-0.5">المبلغ المطلوب:</span>
                    <span className="font-extrabold text-emerald-400 tabular-nums">
                      {req.amount.toLocaleString('ar-SA')} ر.س
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                    <span className="text-slate-500 block mb-0.5">القسط الشهري:</span>
                    <span className="font-bold text-white tabular-nums">
                      {req.monthlyInstallment.toLocaleString('ar-SA')} ر.س
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                    <span className="text-slate-500 block mb-0.5">القطاع الوظيفي:</span>
                    <span className="font-medium text-slate-300 truncate block">{req.workSector}</span>
                  </div>
                </div>

                {/* Notes if any */}
                {req.notes && (
                  <div className="p-2.5 rounded-xl bg-slate-900/40 border border-slate-800/60 text-xs text-slate-300">
                    <span className="text-slate-500 font-bold ml-1">ملاحظات العميل:</span>
                    {req.notes}
                  </div>
                )}

                {/* Actions Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  
                  {/* Status Switcher */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">تحديث الحالة:</span>
                    <select
                      value={req.status}
                      onChange={(e) => onUpdateStatus(req.id, e.target.value as RequestStatus)}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-500 cursor-pointer"
                    >
                      <option value="new">جديد</option>
                      <option value="contacted">تم التواصل معه</option>
                      <option value="processing">جاري التنفيذ</option>
                      <option value="completed">تمت السلفة بنجاح</option>
                      <option value="rejected">ملغي / مرفوض</option>
                    </select>
                  </div>

                  {/* WhatsApp Direct Action Button */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => copyOrderDetails(req)}
                      title="نسخ نص الطلب"
                      className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700 transition-colors cursor-pointer"
                    >
                      {copiedId === req.id ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>

                    <button
                      onClick={() => onDeleteRequest(req.id)}
                      title="حذف الطلب"
                      className="p-2 rounded-xl bg-slate-900 hover:bg-rose-950/40 text-slate-400 hover:text-rose-400 border border-slate-700 hover:border-rose-800 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <a
                      href={getCustomerWhatsAppChatUrl(req)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors cursor-pointer shadow-md shadow-emerald-500/20 active:scale-95"
                    >
                      <MessageCircle className="w-4 h-4 fill-slate-950" />
                      <span>مراسلة العميل بالواتساب لتنفيذ السلفة</span>
                    </a>
                  </div>

                </div>

              </div>
            ))
          )}
        </div>

        {/* Footer info bar */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 shrink-0">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>يتم تخزين جميع السلف محلياً بأمان، وبإمكانك التواصل فوراً مع أي عميل بنقرة زر واحدة</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold cursor-pointer"
          >
            إغلاق
          </button>
        </div>

      </div>
    </div>
  );
};
