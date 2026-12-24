import React from 'react';
import { ArrowLeft, Clock, ShieldCheck, CheckCircle2, PhoneCall } from 'lucide-react';
import { HERO_IMAGE } from '../data/mockData.ts';
import { TabbyLogo, TamaraLogo, EmkanLogo, MisPayLogo } from './BrandLogos.tsx';
import { FloatingFintechBadge } from './MotionGraphics.tsx';

interface HeroProps {
  onOpenRequest: (category?: string) => void;
  onOpenCalculator: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenRequest, onOpenCalculator }) => {
  return (
    <section className="relative pt-8 pb-16 md:pt-16 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Tagline & Value Marker */}
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>السيولة التي تحتاجها في دقائق معدودة</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="text-slate-400">إجراءات ميسرة 100% عبر الواتساب</span>
        </div>

        {/* 2-Column Split: Impactful Arabic Fintech Statement + Cinematic Holographic Card Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Column 1: Editorial Headline & Value Propositions */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-black text-white leading-[1.25] tracking-tight mb-6">
              سُلفتك كاش وفورية
              <span className="block mt-2 bg-gradient-to-l from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                بخيارات مرنة تناسب راتبك
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6 max-w-2xl font-normal">
              احصل على سلفة سريعة عبر أشهر بوابات التقسيط السعودية المعتمدة، أو اختر مهلة ميسرة حتى نزول الراتب، وقسّط أحدث أجهزة الآيفون والماك بوك والآيباد بدون تعقيد. طلبك يصلنا مباشرة لننفذه لك فوراً عبر الواتساب.
            </p>

            {/* Core Offerings Pill Cards / Feature Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
              <div
                onClick={() => onOpenRequest('tabby')}
                className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/50 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-2 mb-1.5 text-xs font-bold text-white group-hover:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>سلفة تابي وتمارا</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-normal">
                  سداد على 4 دفعات شهرية ميسرة بدون أي فوائد خفية.
                </p>
              </div>

              <div
                onClick={() => onOpenRequest('month_end_delay')}
                className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-blue-500/50 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-2 mb-1.5 text-xs font-bold text-white group-hover:text-blue-400">
                  <Clock className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>مهلة لآخر الشهر</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-normal">
                  سد العجز قبل الراتب وسدد براحة تامة يوم الإيداع.
                </p>
              </div>

              <div
                onClick={() => onOpenRequest('device_installment')}
                className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-purple-500/50 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-2 mb-1.5 text-xs font-bold text-white group-hover:text-purple-400">
                  <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>تقسيط الأجهزة</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-normal">
                  جوالات، لابتوبات وآيبادات بأقساط تبدأ من 135 ر.س.
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => onOpenRequest()}
                className="flex items-center gap-2.5 px-7 py-3.5 text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl shadow-lg shadow-emerald-500/25 transition-all duration-200 cursor-pointer active:scale-95"
              >
                <span>طلب سلفة فورية</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenCalculator}
                className="flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 rounded-xl transition-colors cursor-pointer"
              >
                <span>احسب قسطك المالي</span>
              </button>

              <a
                href="https://api.whatsapp.com/send?phone=966554199305&text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D9%88%D8%AF%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D8%B7%D9%84%D8%A8%20%D8%B3%D9%84%D9%81%D8%A9"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 text-xs text-slate-300 hover:text-emerald-400 transition-colors"
                title="محادثة واتساب أعمال المتجر مباشرة"
              >
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                <span>واتساب الأعمال: <strong className="font-mono dir-ltr text-emerald-400 font-bold">0554199305</strong></span>
              </a>
            </div>

          </div>

          {/* Column 2: Cinematic Image with Interactive Gateway Badges & Motion Overlays */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full min-h-[360px] rounded-3xl overflow-hidden border border-slate-800/80 shadow-2xl bg-slate-900">
              
              <img
                src={HERO_IMAGE}
                alt="Fintech Liquidity Saudi Card"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
              />

              {/* Contrast scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

              {/* Floating badges */}
              <FloatingFintechBadge
                title="سداد على 4 دفعات"
                subtitle="مع تابي وتمارا بدون رسوم"
                icon={<TabbyLogo className="h-4" />}
                positionClass="absolute top-6 right-6"
                delay="0s"
              />

              <FloatingFintechBadge
                title="تمويل حتى 25,000 ر.س"
                subtitle="فترات سداد ممتدة مع إمكان"
                icon={<EmkanLogo className="h-4" />}
                positionClass="absolute bottom-20 left-6"
                delay="1.5s"
              />

              {/* Bottom live ticker card inside the media frame */}
              <div className="absolute bottom-4 inset-x-4 p-3.5 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-slate-800 text-right">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-bold text-white">الجهات المعتمدة للسلفة</span>
                  <span className="text-[11px] text-emerald-400 font-medium">سريعة ومعتمدة</span>
                </div>
                <div className="flex items-center justify-between gap-2 overflow-x-auto py-1">
                  <div className="px-2 py-1 rounded bg-slate-900 border border-slate-700">
                    <TabbyLogo className="scale-75 origin-right" />
                  </div>
                  <div className="px-2 py-1 rounded bg-slate-900 border border-slate-700">
                    <TamaraLogo className="scale-75 origin-right" />
                  </div>
                  <div className="px-2 py-1 rounded bg-slate-900 border border-slate-700">
                    <EmkanLogo className="scale-75 origin-right" />
                  </div>
                  <div className="px-2 py-1 rounded bg-slate-900 border border-slate-700">
                    <MisPayLogo className="scale-75 origin-right" />
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
