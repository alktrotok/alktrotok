import React from 'react';
import { Sparkles, MessageCircle } from 'lucide-react';

interface HeaderProps {
  onOpenRequestModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenRequestModal }) => {
  const defaultWhatsAppUrl = `https://wa.me/966554199305?text=${encodeURIComponent('طلب من الموقع\nالمصدر: alktrotok.com\nالخدمة: استفسار عام\nالمبلغ: 0 ريال')}`;

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-20">
          
          {/* Zone 1: Brand Title (Single text element wordmark) */}
          <a
            href="#"
            className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-slate-950 flex items-center justify-center font-black shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 fill-slate-950" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                سُلفة كليك
              </span>
              <span className="text-[10px] text-emerald-400 font-semibold tracking-widest -mt-1">
                SOLFAH CLICK
              </span>
            </div>
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a
              href="#quick-order"
              className="text-emerald-400 font-bold hover:text-emerald-300 transition-colors whitespace-nowrap shrink-0 py-1"
            >
              الطلب السريع
            </a>
            <a
              href="#gateways"
              className="hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 py-1"
            >
              سلفة تابي وتمارا
            </a>
            <a
              href="#salary-delay"
              className="hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 py-1"
            >
              مهلة للراتب
            </a>
            <a
              href="#devices"
              className="hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 py-1"
            >
              تقسيط الأجهزة
            </a>
            <a
              href="#calculator"
              className="hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 py-1"
            >
              حاسبة السلفة
            </a>
            <a
              href="#faq"
              className="hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 py-1"
            >
              الأسئلة الشائعة
            </a>
          </nav>

          {/* Zone 3: Primary Action & Direct WhatsApp Link (Admin button hidden) */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* WhatsApp Business Link */}
            <a
              href={defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 rounded-xl transition-colors whitespace-nowrap"
              title="واتساب توكيد 0554199305"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-emerald-400" />
              <span className="font-mono dir-ltr">0554199305</span>
            </a>

            {/* Primary Action Button */}
            <button
              onClick={onOpenRequestModal}
              className="flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 rounded-xl shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all duration-200 whitespace-nowrap cursor-pointer active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950" />
              <span>اطلب سلفة الآن</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
