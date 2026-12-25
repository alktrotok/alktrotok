import React, { useState } from 'react';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { MotionBackgroundWaves, MotionHighlightsStrip } from './components/MotionGraphics.tsx';
import { GatewayVisualBar } from './components/BrandLogos.tsx';
import { ProvidersSection } from './components/ProvidersSection.tsx';
import { SalaryDelaySection } from './components/SalaryDelaySection.tsx';
import { DevicesSection } from './components/DevicesSection.tsx';
import { CalculatorSection } from './components/CalculatorSection.tsx';
import { FAQSection } from './components/FAQSection.tsx';
import { Footer } from './components/Footer.tsx';
import { QuickOrderWidget } from './components/QuickOrderWidget.tsx';
import { TawkeedService } from './utils/whatsapp.ts';
import { DeviceItem } from './types.ts';
import { MessageCircle } from 'lucide-react';

export default function App() {
  // Active request state for the fast quick-order component
  const [activeService, setActiveService] = useState<TawkeedService>('تابي');
  const [activeAmount, setActiveAmount] = useState<number>(1000);
  const [activeDeviceName, setActiveDeviceName] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Handlers for interactive sections
  const handleOpenGeneralRequest = (service?: string) => {
    if (service && (service === 'تابي' || service === 'تمارا' || service === 'إمكان' || service === 'ميس بي' || service === 'مهلة للراتب' || service === 'تقسيط أجهزة')) {
      setActiveService(service as TawkeedService);
    } else {
      setActiveService('تابي');
    }
    setActiveDeviceName('');
    setActiveAmount(1000);
    setIsModalOpen(true);
  };

  const handleSelectGateway = (service: TawkeedService) => {
    setActiveService(service);
    setActiveDeviceName('');
    setActiveAmount(1500);
    setIsModalOpen(true);
  };

  const handleRequestDelay = (amount: number) => {
    setActiveService('مهلة للراتب');
    setActiveAmount(amount);
    setActiveDeviceName('');
    setIsModalOpen(true);
  };

  const handleSelectDevice = (device: DeviceItem) => {
    setActiveService('تقسيط أجهزة');
    setActiveDeviceName(device.name);
    setActiveAmount(device.price);
    setIsModalOpen(true);
  };

  const handleApplyWithCalculation = (amount: number, _term: number, service: TawkeedService) => {
    setActiveService(service);
    setActiveAmount(amount);
    setActiveDeviceName('');
    setIsModalOpen(true);
  };

  const floatingWhatsAppUrl = `https://wa.me/966554199305?text=${encodeURIComponent('طلب من الموقع\nالمصدر: alktrotok.com\nالخدمة: استفسار عام\nالمبلغ: 0 ريال')}`;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col relative overflow-x-hidden selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Background Animated Liquidity Waves & Glows */}
      <MotionBackgroundWaves />

      {/* Navigation Header (Public admin buttons hidden) */}
      <Header
        onOpenRequestModal={() => handleOpenGeneralRequest()}
      />

      {/* Main Content Area */}
      <main className="flex-1 relative z-10">
        
        {/* 1. Hero Section */}
        <Hero
          onOpenRequest={handleOpenGeneralRequest}
          onOpenCalculator={() => {
            const calcElement = document.getElementById('calculator');
            calcElement?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 2. Fast Quick Order Component prominently positioned at the head of the page */}
        <section id="quick-order" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-2 mb-12 relative z-20">
          <QuickOrderWidget
            variant="inline"
            initialService={activeService}
            initialAmount={activeAmount}
            initialDeviceName={activeDeviceName}
            onBrowseDevices={() => {
              const devSec = document.getElementById('devices');
              devSec?.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </section>

        {/* 3. Interactive Gateway Brand Logos Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <GatewayVisualBar onSelectGateway={handleSelectGateway} />
          <MotionHighlightsStrip />
        </div>

        {/* 4. Providers Section: تابي، تمارا، إمكان، ميس بي */}
        <ProvidersSection onSelectProvider={handleSelectGateway} />

        {/* 5. Salary Delay Section: "مهلة للراتب" */}
        <SalaryDelaySection onRequestDelay={handleRequestDelay} />

        {/* 6. Devices Installments: "تقسيط أجهزة جوال، كمبيوترات، وايبادات" */}
        <DevicesSection onSelectDevice={handleSelectDevice} />

        {/* 7. Interactive Calculator */}
        <CalculatorSection onApplyWithCalculation={handleApplyWithCalculation} />

        {/* 8. FAQs */}
        <FAQSection onContactClick={() => handleOpenGeneralRequest()} />

      </main>

      {/* Footer (Clean, no admin button) */}
      <Footer />

      {/* Floating Direct WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <a
          href={floatingWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="تواصل مباشر عبر واتساب توكيد: 0554199305"
          className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-xl shadow-emerald-500/30 hover:scale-105 active:scale-95 transition-all cursor-pointer group"
        >
          <MessageCircle className="w-5 h-5 fill-slate-950" />
          <span className="hidden sm:inline">واتساب توكيد: 0554199305</span>
          <span className="sm:hidden">0554199305</span>
        </a>
      </div>

      {/* Modal using the EXACT same quick request component when clicking any request button */}
      <QuickOrderWidget
        variant="modal"
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialService={activeService}
        initialAmount={activeAmount}
        initialDeviceName={activeDeviceName}
        onBrowseDevices={() => {
          setIsModalOpen(false);
          const devSec = document.getElementById('devices');
          devSec?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

    </div>
  );
}
