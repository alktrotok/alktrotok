import React, { useState, useEffect } from 'react';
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
import { RequestModal } from './components/RequestModal.tsx';
import { AdminPanel } from './components/AdminPanel.tsx';
import { AdvanceRequest, ServiceCategory, DeviceItem, RequestStatus } from './types.ts';
import { INITIAL_REQUESTS, DEFAULT_OWNER_WHATSAPP } from './data/mockData.ts';
import { MessageCircle, Bell } from 'lucide-react';

export default function App() {
  // Local storage persistence for requests
  const [requests, setRequests] = useState<AdvanceRequest[]>(() => {
    try {
      const saved = localStorage.getItem('solfah_requests_v1');
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return INITIAL_REQUESTS;
  });

  // Local storage persistence for owner's WhatsApp number
  const [ownerWhatsApp, setOwnerWhatsApp] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('solfah_owner_whatsapp');
      if (saved && saved !== '966500000000') return saved;
    } catch {
      // fallback
    }
    return DEFAULT_OWNER_WHATSAPP;
  });

  // Modals state
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('tabby');
  const [activeAmount, setActiveAmount] = useState<number>(3000);
  const [activeDevice, setActiveDevice] = useState<DeviceItem | null>(null);

  // New order alert banner
  const [recentNotification, setRecentNotification] = useState<string | null>(null);

  // Save requests to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem('solfah_requests_v1', JSON.stringify(requests));
    } catch {
      // Ignore storage errors
    }
  }, [requests]);

  // Save owner WhatsApp
  const handleUpdateOwnerWhatsApp = (newPhone: string) => {
    const clean = newPhone.replace(/\D/g, '');
    setOwnerWhatsApp(clean);
    try {
      localStorage.setItem('solfah_owner_whatsapp', clean);
    } catch {
      // Ignore storage errors
    }
  };

  // Play audio chime
  const playAlertChime = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(659.25, audioCtx.currentTime); // E5
      osc.frequency.exponentialRampToValueAtTime(1046.5, audioCtx.currentTime + 0.2); // C6
      gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.55);
    } catch {
      // audio error handling
    }
  };

  // Handle new request submitted
  const handleNewRequestAdded = (newReq: AdvanceRequest) => {
    setRequests((prev) => [newReq, ...prev]);
    playAlertChime();
    setRecentNotification(`طلب سلفة جديد (${newReq.referenceNo}) بمبلغ ${newReq.amount.toLocaleString('ar-SA')} ر.س وصل للإدارة!`);
    setTimeout(() => setRecentNotification(null), 5000);
  };

  // Status update
  const handleUpdateStatus = (id: string, status: RequestStatus) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
  };

  // Delete request
  const handleDeleteRequest = (id: string) => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
  };

  // Open modal handlers
  const handleOpenGeneralRequest = (category?: string) => {
    if (category) {
      setActiveCategory(category as ServiceCategory);
    } else {
      setActiveCategory('tabby');
    }
    setActiveDevice(null);
    setActiveAmount(3000);
    setIsRequestModalOpen(true);
  };

  const handleSelectGateway = (gatewayId: string) => {
    setActiveCategory(gatewayId as ServiceCategory);
    setActiveDevice(null);
    setActiveAmount(gatewayId === 'emkan' ? 10000 : 3500);
    setIsRequestModalOpen(true);
  };

  const handleRequestDelay = (amount: number) => {
    setActiveCategory('month_end_delay');
    setActiveAmount(amount);
    setActiveDevice(null);
    setIsRequestModalOpen(true);
  };

  const handleSelectDevice = (device: DeviceItem) => {
    setActiveCategory('device_installment');
    setActiveDevice(device);
    setActiveAmount(device.price);
    setIsRequestModalOpen(true);
  };

  const handleApplyWithCalculation = (amount: number, _term: number, providerId: string) => {
    setActiveCategory(providerId as ServiceCategory);
    setActiveAmount(amount);
    setActiveDevice(null);
    setIsRequestModalOpen(true);
  };

  const pendingCount = requests.filter((r) => r.status === 'new').length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col relative overflow-x-hidden selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Background Animated Liquidity Waves & Glows */}
      <MotionBackgroundWaves />

      {/* Floating Incoming Notification Toast */}
      {recentNotification && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3 rounded-2xl bg-emerald-500 text-slate-950 font-bold text-xs shadow-2xl shadow-emerald-500/40 animate-bounce">
          <Bell className="w-4 h-4 fill-slate-950" />
          <span>{recentNotification}</span>
        </div>
      )}

      {/* Navigation Header */}
      <Header
        onOpenRequestModal={() => handleOpenGeneralRequest()}
        onOpenAdminPanel={() => setIsAdminPanelOpen(true)}
        pendingOrdersCount={pendingCount}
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

        {/* 2. Interactive Gateway Brand Logos Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 mb-12">
          <GatewayVisualBar onSelectGateway={handleSelectGateway} />
          <MotionHighlightsStrip />
        </div>

        {/* 3. Providers Section: Tabby, Tamara, Emkan, MisPay */}
        <ProvidersSection onSelectProvider={handleSelectGateway} />

        {/* 4. Salary Delay Section: "مهلة إلى آخر الشهر" */}
        <SalaryDelaySection onRequestDelay={handleRequestDelay} />

        {/* 5. Devices Installments: "تقسيط أجهزة جوال وكمبيوترات وايبادات" */}
        <DevicesSection onSelectDevice={handleSelectDevice} />

        {/* 6. Interactive Calculator */}
        <CalculatorSection onApplyWithCalculation={handleApplyWithCalculation} />

        {/* 7. FAQs */}
        <FAQSection onContactClick={() => handleOpenGeneralRequest()} />

      </main>

      {/* Footer */}
      <Footer onOpenAdmin={() => setIsAdminPanelOpen(true)} />

      {/* Floating Fast WhatsApp Action Button on Bottom Corner */}
      <div className="fixed bottom-6 right-6 z-40">
        <a
          href={`https://api.whatsapp.com/send?phone=${ownerWhatsApp.replace(/\D/g, '')}&text=${encodeURIComponent('السلام عليكم، أود الاستفسار عن طلب سلفة سريعة عبر المنصة.')}`}
          target="_blank"
          rel="noopener noreferrer"
          title="تواصل مباشر عبر واتساب الأعمال: 0554199305"
          className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-xl shadow-emerald-500/30 hover:scale-105 active:scale-95 transition-all cursor-pointer group"
        >
          <MessageCircle className="w-5 h-5 fill-slate-950" />
          <span className="hidden sm:inline">واتساب أعمال: 0554199305</span>
          <span className="sm:hidden">0554199305</span>
        </a>
      </div>

      {/* Interactive Advance Request Modal */}
      <RequestModal
        isOpen={isRequestModalOpen}
        onClose={() => setIsRequestModalOpen(false)}
        initialCategory={activeCategory}
        initialAmount={activeAmount}
        initialDevice={activeDevice}
        ownerWhatsApp={ownerWhatsApp}
        onNewRequestAdded={handleNewRequestAdded}
      />

      {/* Owner Admin Receiving Panel */}
      <AdminPanel
        isOpen={isAdminPanelOpen}
        onClose={() => setIsAdminPanelOpen(false)}
        requests={requests}
        ownerWhatsApp={ownerWhatsApp}
        onUpdateOwnerWhatsApp={handleUpdateOwnerWhatsApp}
        onUpdateStatus={handleUpdateStatus}
        onDeleteRequest={handleDeleteRequest}
      />

    </div>
  );
}
