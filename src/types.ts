export type ServiceCategory = 
  | 'tabby' 
  | 'tamara' 
  | 'emkan' 
  | 'mispay' 
  | 'month_end_delay' 
  | 'device_installment';

export type RequestStatus = 'new' | 'contacted' | 'processing' | 'completed' | 'rejected';

export interface AdvanceRequest {
  id: string;
  referenceNo: string;
  fullName: string;
  phone: string;
  city: string;
  category: ServiceCategory;
  categoryTitle: string;
  amount: number;
  installmentsCount: number;
  monthlyInstallment: number;
  deviceName?: string;
  deviceId?: string;
  workSector: string;
  salaryRange?: string;
  notes?: string;
  status: RequestStatus;
  createdAt: string;
  whatsappMessage: string;
}

export interface DeviceItem {
  id: string;
  name: string;
  category: 'phones' | 'laptops' | 'tablets' | 'gaming';
  brand: string;
  price: number;
  monthlyTabby: number;
  monthlyEmkan: number;
  specs: string[];
  image: string;
  badge?: string;
  popular?: boolean;
}

export interface GatewayInfo {
  id: 'tabby' | 'tamara' | 'emkan' | 'mispay';
  nameAr: string;
  nameEn: string;
  tagline: string;
  maxAmount: number;
  terms: string;
  accentColor: string;
  bgGlow: string;
  borderHover: string;
  badgeColor: string;
  description: string;
  features: string[];
}
