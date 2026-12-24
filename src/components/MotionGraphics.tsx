import React from 'react';
import { ShieldCheck, Zap, Clock, Sparkles } from 'lucide-react';

export const MotionBackgroundWaves: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
      {/* Dynamic ambient gradients */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-emerald-600/15 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute top-1/3 -left-32 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }} />
      <div className="absolute -bottom-32 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '4s' }} />

      {/* Floating Animated Geometric Liquidity Rings */}
      <svg className="absolute w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="liquidityGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5AA" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.1" />
          </linearGradient>
          <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gridPattern)" />
        <path
          d="M0,160 C320,300 420,50 800,200 C1200,350 1350,100 1600,240 L1600,600 L0,600 Z"
          fill="none"
          stroke="url(#liquidityGrad)"
          strokeWidth="1.5"
          className="animate-wave-flow"
        />
        <path
          d="M0,240 C280,120 520,320 900,180 C1280,40 1420,280 1600,160"
          fill="none"
          stroke="url(#liquidityGrad)"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
      </svg>
    </div>
  );
};

export const FloatingFintechBadge: React.FC<{
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  positionClass: string;
  delay?: string;
}> = ({ title, subtitle, icon, positionClass, delay = '0s' }) => {
  return (
    <div
      className={`hidden lg:flex items-center gap-3 px-4 py-3 rounded-2xl bg-slate-900/80 backdrop-blur-xl border border-slate-700/60 shadow-2xl z-20 animate-float-slow select-none ${positionClass}`}
      style={{ animationDelay: delay }}
    >
      <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div className="text-right">
        <p className="text-xs font-semibold text-white tracking-wide">{title}</p>
        <p className="text-[11px] text-slate-400 font-medium">{subtitle}</p>
      </div>
    </div>
  );
};

export const MotionHighlightsStrip: React.FC = () => {
  const highlights = [
    { icon: <Zap className="w-4 h-4 text-emerald-400" />, title: 'موافقة خلال دقيقتين', desc: 'ربط مباشر وسريع' },
    { icon: <ShieldCheck className="w-4 h-4 text-blue-400" />, title: 'أمان وخصوصية تامة', desc: 'بيانات مشفرة 100%' },
    { icon: <Clock className="w-4 h-4 text-purple-400" />, title: 'مهلة حتى الراتب', desc: 'سدد بدون ضغط مالي' },
    { icon: <Sparkles className="w-4 h-4 text-amber-400" />, title: 'بدون كفيل غارم', desc: 'إجراءات رقمية ميسرة' }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-6 border-t border-slate-800/80">
      {highlights.map((h, i) => (
        <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/40 border border-slate-800/60">
          <div className="p-2 rounded-lg bg-slate-800/80 shrink-0">
            {h.icon}
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-200">{h.title}</h4>
            <p className="text-[11px] text-slate-400">{h.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
