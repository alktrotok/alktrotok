import React from 'react';
import { Sparkles, Shield, Heart } from 'lucide-react';
import { TabbyLogo, TamaraLogo, EmkanLogo, MisPayLogo } from './BrandLogos.tsx';

export const Footer: React.FC<{ onOpenAdmin: () => void }> = ({ onOpenAdmin }) => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-900">
          
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500 text-slate-950 flex items-center justify-center font-black">
              <Sparkles className="w-4 h-4 fill-slate-950" />
            </div>
            <div>
              <span className="text-base font-black text-white">سُلفة كليك</span>
              <p className="text-[11px] text-slate-500">حلول السلفة الفورية والتقسيط المرن بالمملكة</p>
            </div>
          </div>

          {/* Gateways small logos strip */}
          <div className="flex items-center gap-4 flex-wrap justify-center opacity-75 grayscale hover:grayscale-0 transition-all">
            <TabbyLogo className="scale-75" />
            <TamaraLogo className="scale-75" />
            <EmkanLogo className="scale-75" />
            <MisPayLogo className="scale-75" />
          </div>

          {/* Quick links */}
          <div className="flex items-center gap-5 text-slate-400">
            <a href="#gateways" className="hover:text-white transition-colors">سلفة التقسيط</a>
            <a href="#salary-delay" className="hover:text-white transition-colors">مهلة الراتب</a>
            <a href="#devices" className="hover:text-white transition-colors">تقسيط الأجهزة</a>
            <a
              href="https://api.whatsapp.com/send?phone=966554199305"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1.5"
            >
              <span>واتساب الأعمال:</span>
              <span className="font-mono dir-ltr">0554199305</span>
            </a>
            <button
              onClick={onOpenAdmin}
              className="text-slate-400 hover:text-white font-semibold cursor-pointer"
            >
              جوال الإدارة
            </button>
          </div>

        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 text-center sm:text-right">
          <div className="flex items-center gap-2">
            <Shield className="w-3.5 h-3.5 text-emerald-500" />
            <span>جميع المعاملات والاتفاقيات متوافقة مع الضوابط الشرعية وحماية المستهلك المالي بالمملكة العربية السعودية.</span>
          </div>

          <div className="flex items-center gap-1">
            <span>سُلفة كليك © {new Date().getFullYear()} — جميع الحقوق محفوظة</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
