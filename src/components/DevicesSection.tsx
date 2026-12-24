import React, { useState } from 'react';
import { Smartphone, Laptop, Tablet, Gamepad2, ArrowLeft, Check, Sparkles } from 'lucide-react';
import { DeviceItem } from '../types.ts';
import { DEVICES_DATA } from '../data/mockData.ts';

interface DevicesSectionProps {
  onSelectDevice: (device: DeviceItem) => void;
}

export const DevicesSection: React.FC<DevicesSectionProps> = ({ onSelectDevice }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'جميع الأجهزة', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'phones', label: 'جوالات وهواتف ذكية', icon: <Smartphone className="w-3.5 h-3.5" /> },
    { id: 'laptops', label: 'كمبيوترات ولابتوبات', icon: <Laptop className="w-3.5 h-3.5" /> },
    { id: 'tablets', label: 'آيبادات وأجهزة لوحية', icon: <Tablet className="w-3.5 h-3.5" /> },
    { id: 'gaming', label: 'أجهزة ألعاب', icon: <Gamepad2 className="w-3.5 h-3.5" /> }
  ];

  const filteredDevices = activeCategory === 'all'
    ? DEVICES_DATA
    : DEVICES_DATA.filter((d) => d.category === activeCategory);

  return (
    <section id="devices" className="py-16 md:py-24 bg-slate-900/50 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-purple-400 mb-3">
              <Sparkles className="w-4 h-4" />
              <span>تقسيط الأجهزة الإلكترونية</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight leading-snug">
              تقسيط أجهزة جوال، كمبيوترات، وايبادات
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl">
              امتلك أحدث إصدارات أبل وسامسونج وغيرها بأقساط ميسرة عبر تابي، تمارا، أو إمكان مع توصيل سريع لجميع مناطق المملكة.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-950/80 rounded-xl border border-slate-800 shrink-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  activeCategory === cat.id
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Devices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDevices.map((device) => (
            <div
              key={device.id}
              className="flex flex-col justify-between rounded-2xl bg-slate-950 border border-slate-800 hover:border-purple-500/50 transition-all duration-300 overflow-hidden group hover:shadow-2xl hover:shadow-purple-950/20"
            >
              <div>
                {/* Device Image Box */}
                <div className="relative aspect-[4/3] bg-slate-900 overflow-hidden border-b border-slate-800/80">
                  <img
                    src={device.image}
                    alt={device.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Badge */}
                  {device.badge && (
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md text-[11px] font-bold bg-slate-950/85 backdrop-blur-md text-emerald-400 border border-emerald-500/30">
                      {device.badge}
                    </div>
                  )}

                  <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold bg-slate-950/80 text-slate-300">
                    {device.brand}
                  </div>
                </div>

                {/* Device Content */}
                <div className="p-5">
                  <h3 className="text-base font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                    {device.name}
                  </h3>

                  {/* Specs */}
                  <div className="space-y-1.5 mb-5">
                    {device.specs.map((spec, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-400">
                        <Check className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>

                  {/* Pricing Breakdown */}
                  <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2 mb-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">السعر كاش:</span>
                      <span className="font-bold text-white tabular-nums">
                        {device.price.toLocaleString('ar-SA')} ر.س
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-800/80">
                      <span className="text-emerald-400 font-medium">قسط 4 دفعات (تابي/تمارا):</span>
                      <span className="font-extrabold text-emerald-400 tabular-nums">
                        {device.monthlyTabby.toLocaleString('ar-SA')} ر.س/شهر
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-blue-400 font-medium">أقساط ممتدة (إمكان):</span>
                      <span className="font-bold text-blue-400 tabular-nums">
                        من {device.monthlyEmkan.toLocaleString('ar-SA')} ر.س/شهر
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-5 pt-0">
                <button
                  onClick={() => onSelectDevice(device)}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold text-white bg-purple-600 hover:bg-purple-500 shadow-md shadow-purple-600/20 transition-all cursor-pointer active:scale-95"
                >
                  <span>طلب تقسيط هذا الجهاز</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
