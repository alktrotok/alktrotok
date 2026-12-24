import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';

export const FAQSection: React.FC<{ onContactClick: () => void }> = ({ onContactClick }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'كيف تعمل السلفة عن طريق تابي أو تمارا أو إمكان أو ميس بيل؟',
      a: 'تتيح لك بوابات التقسيط المعتمدة الحصول على السيولة وتقسيم المبلغ على 4 دفعات شهرية متساوية (أو فترات أطول حتى 24 شهراً مع إمكان) بدون أي فوائد ربوية أو رسوم تأخير خفية، مع جدولة مريحة تخصم تلقائياً.'
    },
    {
      q: 'ما هي فكرة خدمة "مهلة إلى آخر الشهر"؟',
      a: 'خدمة مخصصة للموظفين الذين يحتاجون سيولة عاجلة قبل موعد نزول الراتب. تحصل على سلفة فورية وتسددها بالكامل بدون فوائد يوم 27 بالميلادي عند إيداع راتبك في الحساب البنكي.'
    },
    {
      q: 'كيف تصلني السلفة وكيف يتم التواصل معي؟',
      a: 'بمجرد إرسال طلبك من خلال التطبيق، يصل إشعار مباشر إلى جوال الإدارة بتفاصيل طلبك، ثم يقوم المسؤول بالتواصل معك عبر الواتساب فوراً للتحقق البسيط وتحويل المبلغ لحسابك البنكي.'
    },
    {
      q: 'هل يشترط وجود كفيل غارم أو تحويل راتب؟',
      a: 'لا، جميع العمليات رقمية 100% ولا نطلب كفيلاً غارماً ولا تحويل راتب. كل ما تحتاجه هو هويتك الوطنية ورقم جوال مسجل وفعّال.'
    },
    {
      q: 'كيف يتم تقسيط الأجهزة الإلكترونية (جوالات، كمبيوترات، وايبادات)؟',
      a: 'يمكنك اختيار جهازك المفضل من قسم الأجهزة (مثل iPhone 16 Pro Max أو MacBook Air أو iPad Pro)، وتحديد بوابة التقسيط (تابي أو تمارا أو إمكان)، ويتم تجهيز شحن الجهاز لعنوانك مع تفعيل خطة الأقساط الشهرية.'
    }
  ];

  return (
    <section id="faq" className="py-16 md:py-24 bg-slate-950 relative border-t border-slate-800/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 mb-3 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>الأسئلة الأكثر شيوعاً</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            إجابات واضحة لكل ما يدور في ذهنك
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            كل ما تود معرفته حول آليات السلفة، مواعيد السداد، والأجهزة المقسطة
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl bg-slate-900/60 border border-slate-800 transition-colors overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-right font-bold text-sm text-white hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  <span className="leading-snug">{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-emerald-400 shrink-0 transform transition-transform duration-300 mr-3 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs text-slate-300 leading-relaxed border-t border-slate-800/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* WhatsApp prompt box */}
        <div className="mt-10 p-6 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-right">
          <div>
            <h4 className="text-sm font-bold text-white mb-1">
              هل لديك سؤال أو حالة خاصة تود الاستفسار عنها؟
            </h4>
            <p className="text-xs text-slate-400">
              فريقنا متاح لمساعدتك والإجابة على أي استفسار فوراً عبر الواتساب
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://api.whatsapp.com/send?phone=966554199305&text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%B9%D9%86%D8%AF%D9%8A%20%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D8%AE%D8%AF%D9%85%D8%A7%D8%AA%20%D8%A7%D9%84%D8%B3%D9%84%D9%81%D8%A9"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors cursor-pointer whitespace-nowrap active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950" />
              <span>واتساب الأعمال (0554199305)</span>
            </a>

            <button
              onClick={onContactClick}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
            >
              طلب سلفة جديدة
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
