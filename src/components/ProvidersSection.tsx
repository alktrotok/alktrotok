import React from 'react';
import { ArrowLeft, Check, Sparkles, Shield, DollarSign } from 'lucide-react';
import { TabbyLogo, TamaraLogo, EmkanLogo, MisPayLogo } from './BrandLogos.tsx';
import { TawkeedService } from '../utils/whatsapp.ts';

interface ProvidersSectionProps {
  onSelectProvider: (provider: TawkeedService) => void;
}

export const ProvidersSection: React.FC<ProvidersSectionProps> = ({ onSelectProvider }) => {
  const gateways: Array<{
    service: TawkeedService;
    nameAr: string;
    nameEn: string;
    tagline: string;
    maxAmountText: string;
    terms: string;
    accentColor: string;
    description: string;
    features: string[];
    logo: React.ReactNode;
  }> = [
    {
      service: 'تابي',
      nameAr: 'تابي',
      nameEn: 'Tabby',
      tagline: 'قسّم سلفتك على 4 دفعات ميسرة بدون فوائد',
      maxAmountText: '300 إلى 3000 ر.س',
      terms: '4 دفعات شهرية متساوية',
      accentColor: '#00E5AA',
      description: 'الحل الأكثر شهرة وسرعة بالمملكة. سداد أولي والباقي يخصم شهرياً دون أي فوائد ربوية أو رسوم تأخير خفية.',
      features: ['موافقة فورية برقم الهوية', 'بدون تحويل راتب أو كفيل', 'سداد على 4 أشهر', 'متوافق مع الضوابط الشرعية'],
      logo: <TabbyLogo />
    },
    {
      service: 'تمارا',
      nameAr: 'تمارا',
      nameEn: 'Tamara',
      tagline: 'تمويل مرن حتى 4 أشهر بشفافية تامة',
      maxAmountText: '300 إلى 3000 ر.س',
      terms: 'خيارات 3 إلى 4 دفعات',
      accentColor: '#FF5A5F',
      description: 'بوابة التقسيط السعودية المعتمدة. تتيح لك سلفة فورية مرنة برقم جوالك وبأعلى معايير الأمان والخصوصية.',
      features: ['معتمدة بالمملكة', 'بدون رسوم إدارية أولية', 'جدولة دفعات ذكية وتلقائية', 'خدمة عملاء على مدار الساعة'],
      logo: <TamaraLogo />
    },
    {
      service: 'إمكان',
      nameAr: 'إمكان',
      nameEn: 'Emkan Finance',
      tagline: 'مبالغ سلفة وتمويل ميسرة وفترات سداد ممتدة',
      maxAmountText: '300 إلى 3000 ر.س',
      terms: 'أقساط ميسرة مجدولة',
      accentColor: '#3B82F6',
      description: 'الخيار الأقوى لتغطية الالتزامات وشراء الأجهزة. تمويل رقمي سريع بمبالغ مرنة وتسهيلات سداد مريحة.',
      features: ['مبالغ مرنة حسب احتياجك', 'فترات سداد متتالية', 'أقساط منخفضة تناسب التزاماتك', 'إجراءات رقمية بالكامل'],
      logo: <EmkanLogo />
    },
    {
      service: 'ميس بي',
      nameAr: 'ميس بي',
      nameEn: 'MisPay',
      tagline: 'تقسيط عصري ومرن بالدفع بالآجل',
      maxAmountText: '300 إلى 3000 ر.س',
      terms: '3 إلى 4 دفعات بدون أرباح',
      accentColor: '#8B5CF6',
      description: 'خدمة الدفع بالآجل الرقمية الحديثة. مخصصة للسلف السريعة وتقسيط المشتريات بكل سلاسة وأمان.',
      features: ['تفعيل فوري خلال دقيقة', 'بدون متطلبات ورقية معقدة', 'تنبيهات مسبقة قبل كل استحقاق', 'دعم البطاقات المصرفية ومدى'],
      logo: <MisPayLogo />
    }
  ];

  return (
    <section id="gateways" className="py-16 md:py-24 bg-slate-900/40 border-y border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 text-right">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 mb-3">
            <Sparkles className="w-4 h-4" />
            <span>بوابات الدفع والتقسيط المعتمدة</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight leading-snug">
            سلفة عن طريق تابي أو تمارا أو إمكان أو ميس بي
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-300">
            نوفر لك مرونة تامة لاختيار بوابة التقسيط الأنسب لك، بموافقة رقمية فورية وسداد مجدول بدون فوائد ربوية أو تعقيدات بنكية.
          </p>
        </div>

        {/* The 4 Gateways Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {gateways.map((g) => (
            <div
              key={g.service}
              className="flex flex-col justify-between p-6 rounded-2xl bg-slate-950/70 border border-slate-800/90 hover:border-slate-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-950/60 group relative overflow-hidden text-right"
            >
              {/* Accent glow corner */}
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity"
                style={{ backgroundColor: g.accentColor }}
              />

              <div>
                {/* Gateway Logo & Limit */}
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 rounded-xl bg-slate-900/90 border border-slate-800">
                    {g.logo}
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-slate-800/80 text-emerald-400 border border-slate-700/60 tabular-nums">
                    {g.maxAmountText}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-1.5 flex items-center gap-2">
                  {g.nameAr}
                  <span className="text-xs text-slate-400 font-normal">({g.nameEn})</span>
                </h3>

                <p className="text-xs text-emerald-400 font-medium mb-3">
                  {g.terms}
                </p>

                <p className="text-xs text-slate-400 leading-relaxed mb-5">
                  {g.description}
                </p>

                {/* Features list */}
                <div className="space-y-2 mb-6 pt-4 border-t border-slate-800/80">
                  {g.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-[11px] text-slate-300">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Apply Button */}
              <button
                onClick={() => onSelectProvider(g.service)}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 group-hover:border-slate-500 transition-all cursor-pointer"
              >
                <span>طلب سلفة عبر {g.nameAr}</span>
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
              </button>

            </div>
          ))}
        </div>

        {/* Trust Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-950 border border-emerald-500/20 flex flex-col md:flex-row items-center justify-between gap-6 text-right">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-1">
                جميع التعاملات متوافقة مع ضوابط الشريعة الإسلامية
              </h4>
              <p className="text-xs text-slate-400">
                بدون رسوم تأخير تراكمية أو فوائد مركبة. نلتزم بالشفافية الكاملة وتوضيح كافة الالتزامات قبل الاتفاق.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 shrink-0">
            <DollarSign className="w-4 h-4 text-emerald-400" />
            <span>تنفيذ واستلام المبلغ خلال دقائق عبر الواتساب</span>
          </div>
        </div>

      </div>
    </section>
  );
};
