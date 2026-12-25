import React from 'react';
import { ArrowLeft, Clock, ShieldCheck, CheckCircle2, PhoneCall } from 'lucide-react';
import { HERO_IMAGE } from '../data/mockData.ts';
import { TabbyLogo, TamaraLogo, EmkanLogo, MisPayLogo } from './BrandLogos.tsx';
import { FloatingFintechBadge } from './MotionGraphics.tsx';

interface HeroProps {
  onOpenRequest: (service?: string) => void;
  onOpenCalculator: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenRequest, onOpenCalculator }) => {
  const directWhatsAppUrl = `https://wa.me/966554199305?text=${encodeURIComponent('طلب من الموقع\nالمصدر: alktrotok.com\nالخدمة: استفسار عام\nالمبلغ: 0 ريال')}`;

  return (
    <section className="relative pt-6 pb-10 md:pt-12 md:pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Tagline & Value Marker */}
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 mb-5">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>السيولة المباشرة في دقائق عبر واتساب توكيد</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="text-slate-400">بدون تعقيد وبدون تسجيل بيانات ورقية</span>
        </div>

        {/* 2-Column Split: Editorial Headline + Visual Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-8">
          
          {/* Column 1: Editorial Headline & Value Propositions */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.1rem] font-black text-white leading-[1.25] tracking-tight mb-5">
              سُلفتك كاش وفورية
              <span className="block mt-2 bg-gradient-to-l from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                عبر تابي، تمارا، إمكان، ميس بي
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6 max-w-2xl font-normal">
              اختر سلفة ميسرة من 300 إلى 3000 ريال، أو مهلة سداد حتى نزول الراتب، أو تقسيط أحدث أجهزة الجوال والكمبيوتر والآيباد. يتم تجهيز طلبك بضغطة زر وإرساله مباشرة لواتساب توكيد لتنفيذ سريعة دون الحاجة لتسجيل أي بيانات خاصة أو هوية.
            </p>

            {/* Core Offerings Pill Cards / Feature Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
              <div
                onClick={() => onOpenRequest('تابي')}
                className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-emerald-500/50 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-2 mb-1.5 text-xs font-bold text-white group-hover:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>سلفة تابي وتمارا</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-normal">
                  سداد على 4 دفعات ميسرة بدون فوائد.
                </p>
              </div>

              <div
                onClick={() => onOpenRequest('مهلة للراتب')}
                className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-blue-500/50 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-2 mb-1.5 text-xs font-bold text-white group-hover:text-blue-400">
                  <Clock className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>مهلة للراتب</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-normal">
                  سد احتياجك المؤقت وسدد مع نزول الراتب.
                </p>
              </div>

              <div
                onClick={() => onOpenRequest('تقسيط أجهزة')}
                className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-purple-500/50 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-2 mb-1.5 text-xs font-bold text-white group-hover:text-purple-400">
                  <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>تقسيط الأجهزة</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-normal">
                  آيفون، ماك بوك، آيبادات بسعرها الفعلي.
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#quick-order"
                className="flex items-center gap-2.5 px-6 py-3.5 text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-xl shadow-lg shadow-emerald-500/25 transition-all duration-200 cursor-pointer active:scale-95"
              >
                <span>النموذج السريع للطلب</span>
                <ArrowLeft className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenCalculator}
                className="flex items-center gap-2 px-5 py-3.5 text-sm font-bold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 rounded-xl transition-colors cursor-pointer"
              >
                <span>حاسبة السلفة التفاعلية</span>
              </button>

              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 text-xs text-slate-300 hover:text-emerald-400 transition-colors"
                title="محادثة واتساب توكيد مباشرة"
              >
                <PhoneCall className="w-4 h-4 text-emerald-400" />
                <span>واتساب توكيد: <strong className="font-mono dir-ltr text-emerald-400 font-bold">0554199305</strong></span>
              </a>
            </div>

          </div>

          {/* Column 2: Cinematic Image with Interactive Gateway Badges */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full min-h-[340px] rounded-3xl overflow-hidden border border-slate-800/80 shadow-2xl bg-slate-900">
              <img
                src={HERO_IMAGE}
                alt="Fintech Liquidity Saudi Card"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
              />

              {/* Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

              {/* Floating badges */}
              <FloatingFintechBadge
                title="سداد على 4 دفعات"
                subtitle="تابي، تمارا، ميس بي"
                icon={<TabbyLogo className="h-4" />}
                positionClass="absolute top-6 right-6"
                delay="0s"
              />

              <FloatingFintechBadge
                title="تمويل حتى 24 شهراً"
                subtitle="أقساط ممتدة مع إمكان"
                icon={<EmkanLogo className="h-4" />}
                positionClass="absolute bottom-20 left-6"
                delay="1.5s"
              />

              {/* Bottom gateway strip inside media */}
              <div className="absolute bottom-4 inset-x-4 p-3 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-slate-800 text-right">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-bold text-white">البوابات والخيارات المعتمدة</span>
                  <span className="text-[11px] text-emerald-400 font-medium">واتساب توكيد</span>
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
