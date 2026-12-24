import React from 'react';
import { Smartphone, Sparkles, MessageCircle } from 'lucide-react';

interface HeaderProps {
  onOpenRequestModal: () => void;
  onOpenAdminPanel: () => void;
  pendingOrdersCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenRequestModal,
  onOpenAdminPanel,
  pendingOrdersCount
}) => {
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
              href="#gateways"
              className="hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 py-1"
            >
              سلفة تابي وتمارا
            </a>
            <a
              href="#salary-delay"
              className="hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 py-1"
            >
              مهلة لآخر الشهر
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

          {/* Zone 3: Primary Action & Admin Dashboard Access */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* WhatsApp Business Quick Link */}
            <a
              href="https://api.whatsapp.com/send?phone=966554199305&text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D9%88%D8%AF%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D8%B7%D9%84%D8%A8%20%D8%B3%D9%84%D9%81%D8%A9"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 rounded-xl transition-colors whitespace-nowrap"
              title="واتساب أعمال المتجر"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-emerald-400" />
              <span className="font-mono dir-ltr">0554199305</span>
            </a>

            {/* Admin receiving phone panel trigger */}
            <button
              onClick={onOpenAdminPanel}
              title="لوحة استقبال الطلبات على الجوال"
              className="relative flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
            >
              <Smartphone className="w-4 h-4 text-emerald-400" />
              <span className="hidden md:inline">جوال الإدارة</span>
              <span className="md:hidden">الطلبات</span>
              {pendingOrdersCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-[11px] font-bold text-slate-950 bg-emerald-400 rounded-full tabular-nums">
                  {pendingOrdersCount}
                </span>
              )}
            </button>

            {/* Primary Action Button */}
            <button
              onClick={onOpenRequestModal}
              className="flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs font-bold text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 rounded-xl shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all duration-200 whitespace-nowrap cursor-pointer active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950" />
              <span>اطلب سلفة</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
