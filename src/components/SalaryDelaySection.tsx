import React, { useState } from 'react';
import { Calendar, Clock, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';

interface SalaryDelaySectionProps {
  onRequestDelay: (amount: number) => void;
}

export const SalaryDelaySection: React.FC<SalaryDelaySectionProps> = ({ onRequestDelay }) => {
  const [selectedAmount, setSelectedAmount] = useState<number>(2000);

  // Calculate days remaining to next 27th of month (typical Saudi payday)
  const today = new Date();
  const currentDay = today.getDate();
  const daysToSalary = currentDay <= 27 ? 27 - currentDay : 30 - currentDay + 27;

  const presetAmounts = [500, 1000, 2000, 3000, 5000];

  return (
    <section id="salary-delay" className="py-16 md:py-24 bg-slate-950 relative overflow-hidden">
      
      {/* Decorative ambient gradient */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Column 1: Info and Value Prop */}
          <div className="lg:col-span-7">
            
            <div className="flex items-center gap-2 text-xs font-bold text-blue-400 mb-3">
              <Clock className="w-4 h-4" />
              <span>حلول السيولة قصيرة الأجل</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight leading-snug mb-4">
              أو مهلة إلى آخر الشهر
              <span className="block text-slate-400 text-lg sm:text-xl font-normal mt-1">
                سلفة مؤقتة تسددها دفعة واحدة مع نزول الراتب
              </span>
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
              إذا كانت هناك مصاريف طارئة أو فواتير مستعجلة قبل نزول الراتب، لا داعي للاستدانة المحرجة. نمنحك سلفة مرنة بمهلة سداد مريحة حتى يوم إيداع راتبك القادم في حسابك البنكي.
            </p>

            {/* Steps mini grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-400 font-bold flex items-center justify-center text-xs mb-2">
                  1
                </div>
                <h4 className="text-xs font-bold text-white mb-1">طلب فوري</h4>
                <p className="text-[11px] text-slate-400">حدد المبلغ وسجل بياناتك في ثوانٍ</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-400 font-bold flex items-center justify-center text-xs mb-2">
                  2
                </div>
                <h4 className="text-xs font-bold text-white mb-1">استلام سريع</h4>
                <p className="text-[11px] text-slate-400">تحويل كاش لحسابك فور التواصل واتساب</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-400 font-bold flex items-center justify-center text-xs mb-2">
                  3
                </div>
                <h4 className="text-xs font-bold text-white mb-1">سداد مع الراتب</h4>
                <p className="text-[11px] text-slate-400">سدد المبلغ كاملاً براحة يوم 27 بالشهر</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>متاح لموظفي القطاع الحكومي والخاص والعسكريين والمتقاعدين</span>
            </div>

          </div>

          {/* Column 2: Interactive Salary Delay Card */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 shadow-2xl relative">
              
              {/* Payday live countdown chip */}
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-blue-950/40 border border-blue-800/40 mb-6">
                <div className="flex items-center gap-2.5">
                  <Calendar className="w-5 h-5 text-blue-400" />
                  <div className="text-right">
                    <p className="text-xs font-bold text-white">موعد الراتب القادم</p>
                    <p className="text-[11px] text-blue-300">يوم 27 من الشهر الميلادي</p>
                  </div>
                </div>
                <div className="text-left font-bold text-sm text-blue-400 tabular-nums">
                  باقي {daysToSalary} يوم
                </div>
              </div>

              {/* Amount selector */}
              <label className="block text-xs font-bold text-slate-300 mb-2">
                اختر مبلغ السلفة المطلوبة لآخر الشهر:
              </label>

              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-6">
                {presetAmounts.map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setSelectedAmount(amt)}
                    className={`py-2 px-1 text-xs font-bold rounded-lg border transition-all cursor-pointer tabular-nums text-center ${
                      selectedAmount === amt
                        ? 'bg-blue-600 text-white border-blue-500 shadow-md shadow-blue-600/30'
                        : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {amt.toLocaleString('ar-SA')} ر.س
                  </button>
                ))}
              </div>

              {/* Summary display */}
              <div className="space-y-3 p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 text-xs mb-6">
                <div className="flex justify-between items-center text-slate-400">
                  <span>المبلغ المستلم كاش:</span>
                  <span className="font-bold text-white tabular-nums">{selectedAmount.toLocaleString('ar-SA')} ريال</span>
                </div>
                <div className="flex justify-between items-center text-slate-400">
                  <span>تاريخ استحقاق السداد:</span>
                  <span className="font-bold text-blue-400">مع نزول الراتب القادم</span>
                </div>
                <div className="flex justify-between items-center text-slate-400 border-t border-slate-800 pt-2">
                  <span>إجمالي السداد:</span>
                  <span className="font-bold text-emerald-400 text-sm tabular-nums">{selectedAmount.toLocaleString('ar-SA')} ريال</span>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onRequestDelay(selectedAmount)}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/30 transition-all cursor-pointer active:scale-95"
              >
                <span>طلب مهلة لآخر الشهر بمبلغ {selectedAmount.toLocaleString('ar-SA')} ريال</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              <div className="mt-4 flex items-center gap-2 text-[11px] text-slate-400 justify-center">
                <AlertCircle className="w-3.5 h-3.5 text-blue-400" />
                <span>يتم التواصل معك عبر الواتساب فور إرسال الطلب لإتمام التحويل</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
