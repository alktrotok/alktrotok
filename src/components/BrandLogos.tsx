import React from 'react';

export const TabbyLogo: React.FC<{ className?: string }> = ({ className = 'h-7' }) => (
  <div className={`inline-flex items-center gap-1.5 font-bold tracking-tight text-white select-none ${className}`}>
    <div className="w-8 h-8 rounded-lg bg-[#00E5AA] text-slate-950 font-black flex items-center justify-center text-sm shadow-sm">
      tabby
    </div>
    <span className="text-base font-bold text-white tracking-wider">تابي</span>
  </div>
);

export const TamaraLogo: React.FC<{ className?: string }> = ({ className = 'h-7' }) => (
  <div className={`inline-flex items-center gap-1.5 font-bold tracking-tight text-white select-none ${className}`}>
    <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#FF5E5B] to-[#FFA07A] text-white font-black flex items-center justify-center text-xs shadow-sm">
      tamara
    </div>
    <span className="text-base font-bold text-white tracking-wider">تمارا</span>
  </div>
);

export const EmkanLogo: React.FC<{ className?: string }> = ({ className = 'h-7' }) => (
  <div className={`inline-flex items-center gap-1.5 font-bold tracking-tight text-white select-none ${className}`}>
    <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#1E40AF] to-[#047857] text-white font-bold flex items-center justify-center text-xs shadow-sm">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5" strokeWidth="2.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    </div>
    <span className="text-base font-bold text-white tracking-wider">إمكان</span>
  </div>
);

export const MisPayLogo: React.FC<{ className?: string }> = ({ className = 'h-7' }) => (
  <div className={`inline-flex items-center gap-1.5 font-bold tracking-tight text-white select-none ${className}`}>
    <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#8B5CF6] to-[#6366F1] text-white font-black flex items-center justify-center text-xs shadow-sm">
      MisPay
    </div>
    <span className="text-base font-bold text-white tracking-wider">ميس بيل</span>
  </div>
);

export const GatewayVisualBar: React.FC<{ onSelectGateway?: (id: string) => void }> = ({ onSelectGateway }) => {
  const gateways = [
    { id: 'tabby', name: 'تابي (Tabby)', color: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/40 text-emerald-300', tag: '4 دفعات بدون فوائد', logo: <TabbyLogo /> },
    { id: 'tamara', name: 'تمارا (Tamara)', color: 'from-rose-500/20 to-orange-500/10 border-rose-500/40 text-rose-300', tag: 'سداد فوري ومرن', logo: <TamaraLogo /> },
    { id: 'emkan', name: 'إمكان للتمويل', color: 'from-blue-500/20 to-cyan-500/10 border-blue-500/40 text-blue-300', tag: 'حتى 25 ألف ريال', logo: <EmkanLogo /> },
    { id: 'mispay', name: 'ميس بيل (MisPay)', color: 'from-purple-500/20 to-violet-500/10 border-purple-500/40 text-purple-300', tag: 'تقسيط عصري وسريع', logo: <MisPayLogo /> },
  ];

  return (
    <div className="w-full py-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {gateways.map((g) => (
          <button
            key={g.id}
            onClick={() => onSelectGateway && onSelectGateway(g.id)}
            className={`flex flex-col items-center justify-center p-3.5 rounded-xl border bg-gradient-to-b ${g.color} backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-emerald-950/40 cursor-pointer text-right group`}
          >
            <div className="mb-2 transform group-hover:scale-105 transition-transform">
              {g.logo}
            </div>
            <span className="text-xs font-medium text-slate-300 group-hover:text-white transition-colors">
              {g.tag}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
