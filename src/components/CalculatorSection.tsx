import React, { useState } from 'react';
import { Calculator, ArrowLeft, CheckCircle2, Info } from 'lucide-react';

interface CalculatorSectionProps {
  onApplyWithCalculation: (amount: number, termMonths: number, providerId: string) => void;
}

export const CalculatorSection: React.FC<CalculatorSectionProps> = ({ onApplyWithCalculation }) => {
  const [amount, setAmount] = useState<number>(3000);
  const [selectedPlan, setSelectedPlan] = useState<string>('tabby');
  const [termsMonths, setTermsMonths] = useState<number>(4);

  const quickAmounts = [1000, 2500, 5000, 10000, 15000, 25000];

  const handlePlanChange = (planId: string) => {
    setSelectedPlan(planId);
    if (planId === 'month_end_delay') {
      setTermsMonths(1);
      if (amount > 5000) setAmount(5000);
    } else if (planId === 'tabby' || planId === 'tamara' || planId === 'mispay') {
      setTermsMonths(4);
      if (amount > 6000) setAmount(5000);
    } else if (planId === 'emkan') {
      setTermsMonths(12);
    }
  };

  // Monthly computation
  const monthlyInstallment = termsMonths === 1 ? amount : Math.round((amount / termsMonths) * 100) / 100;

  return (
    <section id="calculator" className="py-16 md:py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 mb-3 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <Calculator className="w-3.5 h-3.5" />
            <span>حاسبة السلفة والأقساط التفاعلية</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
            احسب دفعتك الشهرية بدقة وشفافية
          </h2>

          <p className="mt-3 text-sm text-slate-400">
            اختر المبلغ المطلوب وبوابة التقسيط المفضلة لمعرفة تفاصيل القسط الشهري وجدول الدفعات قبل إرسال طلبك.
          </p>
        </div>

        {/* Calculator Main Box */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-slate-900/80 border border-slate-800 p-6 sm:p-10 shadow-2xl backdrop-blur-xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Input Controls */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Provider Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-2.5">
                  1. اختر نوع السلفة / جهة التقسيط:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  <button
                    onClick={() => handlePlanChange('tabby')}
                    className={`p-2.5 rounded-xl border text-xs font-bold text-right transition-all cursor-pointer ${
                      selectedPlan === 'tabby'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    تابي (4 أشهر)
                  </button>

                  <button
                    onClick={() => handlePlanChange('tamara')}
                    className={`p-2.5 rounded-xl border text-xs font-bold text-right transition-all cursor-pointer ${
                      selectedPlan === 'tamara'
                        ? 'bg-rose-500/20 text-rose-300 border-rose-500'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    تمارا (4 أشهر)
                  </button>

                  <button
                    onClick={() => handlePlanChange('emkan')}
                    className={`p-2.5 rounded-xl border text-xs font-bold text-right transition-all cursor-pointer ${
                      selectedPlan === 'emkan'
                        ? 'bg-blue-500/20 text-blue-300 border-blue-500'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    إمكان (حتى 24 شهر)
                  </button>

                  <button
                    onClick={() => handlePlanChange('mispay')}
                    className={`p-2.5 rounded-xl border text-xs font-bold text-right transition-all cursor-pointer ${
                      selectedPlan === 'mispay'
                        ? 'bg-purple-500/20 text-purple-300 border-purple-500'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    ميس بيل (MisPay)
                  </button>

                  <button
                    onClick={() => handlePlanChange('month_end_delay')}
                    className={`col-span-2 sm:col-span-2 p-2.5 rounded-xl border text-xs font-bold text-right transition-all cursor-pointer ${
                      selectedPlan === 'month_end_delay'
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    مهلة سداد لنهاية الشهر (نزول الراتب)
                  </button>
                </div>
              </div>

              {/* Amount Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-slate-300">
                    2. حدد مبلغ السلفة المطلوب:
                  </label>
                  <span className="text-xl font-black text-emerald-400 tabular-nums">
                    {amount.toLocaleString('ar-SA')} ر.س
                  </span>
                </div>

                <input
                  type="range"
                  min={500}
                  max={selectedPlan === 'emkan' ? 25000 : selectedPlan === 'month_end_delay' ? 5000 : 6000}
                  step={250}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                />

                {/* Quick preset chips */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {quickAmounts
                    .filter((q) => (selectedPlan === 'emkan' ? true : selectedPlan === 'month_end_delay' ? q <= 5000 : q <= 6000))
                    .map((q) => (
                      <button
                        key={q}
                        onClick={() => setAmount(q)}
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-md border transition-all cursor-pointer tabular-nums ${
                          amount === q
                            ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                            : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                        }`}
                      >
                        {q.toLocaleString('ar-SA')} ر.س
                      </button>
                    ))}
                </div>
              </div>

              {/* Installment Term Selection if applicable */}
              {selectedPlan === 'emkan' && (
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-2">
                    3. مدة التقسيط (بالأشهر):
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[6, 12, 18, 24].map((m) => (
                      <button
                        key={m}
                        onClick={() => setTermsMonths(m)}
                        className={`py-2 text-xs font-bold rounded-lg border cursor-pointer tabular-nums ${
                          termsMonths === m
                            ? 'bg-blue-600 text-white border-blue-500'
                            : 'bg-slate-950 text-slate-400 border-slate-800'
                        }`}
                      >
                        {m} شهر
                      </button>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Results Card */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col justify-between space-y-6">
              
              <div>
                <p className="text-xs text-slate-400 font-medium mb-1">
                  القسط الشهري المقدر:
                </p>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl sm:text-4xl font-black text-emerald-400 tabular-nums">
                    {monthlyInstallment.toLocaleString('ar-SA')}
                  </span>
                  <span className="text-sm font-bold text-slate-400">ريال / شهرياً</span>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-800/80 text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-400">إجمالي المبلغ المطلوب:</span>
                    <span className="font-bold tabular-nums text-white">{amount.toLocaleString('ar-SA')} ر.س</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-400">عدد الدفعات:</span>
                    <span className="font-bold tabular-nums text-white">
                      {termsMonths === 1 ? 'دفعة واحدة (نهاية الشهر)' : `${termsMonths} دفعات شهرية`}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-400">نسبة الفائدة / المرابحة:</span>
                    <span className="font-bold text-emerald-400">0% بدون فوائد خفية</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-400">طريقة التحويل:</span>
                    <span className="font-bold text-white">كاش فوري لحسابك البنكي</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => onApplyWithCalculation(amount, termsMonths, selectedPlan)}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer active:scale-95"
                >
                  <span>تأكيد وطلب هذا المبلغ الآن</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2 text-[11px] text-slate-400 justify-center">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>تواصل فوري عبر الواتساب لتأكيد الهوية والتحويل</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
