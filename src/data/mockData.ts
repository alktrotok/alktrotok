import { DeviceItem, GatewayInfo, AdvanceRequest } from '../types.ts';

export const HERO_IMAGE = '/src/assets/images/hero_fintech_arabic_1798090507681.jpg';
export const IPHONE_IMAGE = '/src/assets/images/device_iphone_showcase_1798090508734.jpg';
export const MACBOOK_IMAGE = '/src/assets/images/device_macbook_showcase_1798090510286.jpg';
export const IPAD_IMAGE = '/src/assets/images/device_ipad_showcase_1798090509017.jpg';

export const GATEWAYS_DATA: GatewayInfo[] = [
  {
    id: 'tabby',
    nameAr: 'تابي',
    nameEn: 'Tabby',
    tagline: 'قسّم سلفتك على 4 دفعات ميسرة بدون فوائد',
    maxAmount: 5000,
    terms: '4 دفعات شهرية متساوية',
    accentColor: '#00E5AA',
    bgGlow: 'rgba(0, 229, 170, 0.15)',
    borderHover: 'hover:border-emerald-400',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    description: 'الحل الأكثر شهرة وسرعة بالمملكة. سداد أولي بنسبة 25% والباقي يخصم شهرياً دون أي فوائد ربوية أو رسوم تأخير خفية.',
    features: ['موافقة فورية برقم الهوية', 'بدون تحويل راتب أو كفيل', 'سداد على 4 أشهر', 'متوافق مع الضوابط الشرعية']
  },
  {
    id: 'tamara',
    nameAr: 'تمارا',
    nameEn: 'Tamara',
    tagline: 'تمويل مرن حتى 6 أشهر بشفافية تامة',
    maxAmount: 6000,
    terms: 'خيارات 3 إلى 6 دفعات',
    accentColor: '#FF5A5F',
    bgGlow: 'rgba(255, 90, 95, 0.15)',
    borderHover: 'hover:border-rose-400',
    badgeColor: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
    description: 'بوابة التقسيط السعودية المعتمدة من البنك المركزي. تتيح لك سلفة وتقسيط فوري برقم جوالك وبأعلى معايير الخصوصية.',
    features: ['معتمدة من البنك المركزي (ساما)', 'بدون رسوم إدارية أولية', 'جدولة دفعات ذكية وتلقائية', 'خدمة عملاء على مدار الساعة']
  },
  {
    id: 'emkan',
    nameAr: 'إمكان للتمويل',
    nameEn: 'Emkan Finance',
    tagline: 'مبالغ سلفة وتمويل حتى 25,000 ر.س وفترات حتى 24 شهراً',
    maxAmount: 25000,
    terms: 'أقساط ميسرة من 6 إلى 24 شهراً',
    accentColor: '#3B82F6',
    bgGlow: 'rgba(59, 130, 246, 0.15)',
    borderHover: 'hover:border-blue-400',
    badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    description: 'الخيار الأقوى لتغطية الالتزامات الكبيرة وشراء الأجهزة الفاخرة. تمويل رقمي سريع بمبالغ مرنة وتسهيلات سداد ممتدة.',
    features: ['سقف تمويلي عالي حتى 25,000 ريال', 'فترات سداد حتى سنتين', 'أقساط منخفضة تناسب التزاماتك', 'إجراءات رقمية بالكامل']
  },
  {
    id: 'mispay',
    nameAr: 'ميس بيل',
    nameEn: 'MisPay',
    tagline: 'تقسيط عصري ومرن بالدفع بالآجل',
    maxAmount: 4500,
    terms: '3 إلى 4 دفعات بدون أرباح',
    accentColor: '#8B5CF6',
    bgGlow: 'rgba(139, 92, 246, 0.15)',
    borderHover: 'hover:border-purple-400',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
    description: 'خدمة الدفع بالآجل الرقمية السعودية الحديثة. مخصصة للسلف السريعة وتقسيط المشتريات بكل سلاسة وأمان.',
    features: ['تفعيل فوري خلال دقيقة', 'بدون متطلبات ورقية', 'تنبيهات مسبقة قبل كل استحقاق', 'دعم البطاقات المصرفية ومدى']
  }
];

export const DEVICES_DATA: DeviceItem[] = [
  {
    id: 'dev_1',
    name: 'آيفون 16 برو ماكس (iPhone 16 Pro Max 256GB)',
    category: 'phones',
    brand: 'Apple',
    price: 5299,
    monthlyTabby: 1324.75,
    monthlyEmkan: 265,
    specs: ['شاشة 6.9 إنش Super Retina XDR', 'شريحة A18 Pro الجبارة', 'هيكل تيتانيوم متين وخفيف', 'كاميرا 48MP مع تقريب 5x'],
    image: IPHONE_IMAGE,
    badge: 'الأكثر طلباً 🔥',
    popular: true
  },
  {
    id: 'dev_2',
    name: 'سامسونج جالكسي S25 الترا (Samsung S25 Ultra 512GB)',
    category: 'phones',
    brand: 'Samsung',
    price: 4999,
    monthlyTabby: 1249.75,
    monthlyEmkan: 249,
    specs: ['شاشة Dynamic AMOLED 2X 120Hz', 'معالج Snapdragon 8 Elite', 'قلم S-Pen مدمج وذكاء Galaxy AI', 'كاميرا خارقة 200MP'],
    image: IPHONE_IMAGE,
    badge: 'إصدار حديث'
  },
  {
    id: 'dev_3',
    name: 'ماك بوك اير 15 إنش M3 (MacBook Air M3)',
    category: 'laptops',
    brand: 'Apple',
    price: 5499,
    monthlyTabby: 1374.75,
    monthlyEmkan: 275,
    specs: ['شريحة Apple M3 المتطورة', 'ذاكرة موحدة 16GB RAM وسعة 512GB', 'بطارية تدوم حتى 18 ساعة عمل', 'تصميم فائق النحافة والشياكة'],
    image: MACBOOK_IMAGE,
    badge: 'مميز للعمل والدراسة',
    popular: true
  },
  {
    id: 'dev_4',
    name: 'لابتوب ألعاب اسوس روج (ASUS ROG Zephyrus G16)',
    category: 'laptops',
    brand: 'ASUS',
    price: 6499,
    monthlyTabby: 1624.75,
    monthlyEmkan: 325,
    specs: ['معالج Intel Core Ultra 9', 'كرت شاشة RTX 4070 8GB', 'شاشة OLED 240Hz بدقة 2.5K', 'رام 32GB وسعة 1TB SSD'],
    image: MACBOOK_IMAGE,
    badge: 'أعلى أداء قيمنق'
  },
  {
    id: 'dev_5',
    name: 'ايباد برو 11 إنش مع شريحة M4 (iPad Pro M4)',
    category: 'tablets',
    brand: 'Apple',
    price: 4199,
    monthlyTabby: 1049.75,
    monthlyEmkan: 210,
    specs: ['شاشة Ultra Retina XDR بتقنية OLED', 'شريحة Apple M4 فائقة السرعة', 'دعم Apple Pencil Pro الجديد', 'سمك 5.1 ملم فقط، فائق الخفة'],
    image: IPAD_IMAGE,
    badge: 'الأقوى للمصممين',
    popular: true
  },
  {
    id: 'dev_6',
    name: 'ايباد اير الجيل السادس M2 (iPad Air 11" M2)',
    category: 'tablets',
    brand: 'Apple',
    price: 2699,
    monthlyTabby: 674.75,
    monthlyEmkan: 135,
    specs: ['شريحة Apple M2 القوية', 'شاشة Liquid Retina مع تقنية True Tone', 'مكبرات صوت ستيريو محيطية', 'سعة 128GB وسرعة اتصال Wi-Fi 6E'],
    image: IPAD_IMAGE,
    badge: 'قيمة ممتازة'
  },
  {
    id: 'dev_7',
    name: 'سوني بلايستيشن 5 برو (PlayStation 5 Pro 2TB)',
    category: 'gaming',
    brand: 'Sony',
    price: 3399,
    monthlyTabby: 849.75,
    monthlyEmkan: 170,
    specs: ['سعة تخزين ضخمة 2TB SSD', 'تقنية PSSR للرفع الذكي لجودة الصورة', 'أداء Ray Tracing مضاعف للألعاب', 'يد تحكم DualSense اللاسلكية'],
    image: IPHONE_IMAGE,
    badge: 'عشاق الألعاب 🎮'
  }
];

export const SAUDI_CITIES = [
  'الرياض',
  'جدة',
  'مكة المكرمة',
  'المدينة المنورة',
  'الدمام',
  'الخبر',
  'الظهران',
  'القصيم (بريدة / عنيزة)',
  'الأحساء',
  'الطائف',
  'تبوك',
  'أبها وخميس مشيط',
  'جازان',
  'حائل',
  'نجران',
  'الجبيل',
  'حفر الباطن',
  'ينبع',
  'مدينة أخرى'
];

export const WORK_SECTORS = [
  'موظف قطاع حكومي (مدني)',
  'موظف قطاع عسكري',
  'موظف قطاع خاص (شركة معتمدة)',
  'متقاعد',
  'طالب جامعي',
  'عمل حر / رائد أعمال',
  'أخرى'
];

export const SALARY_RANGES = [
  'أقل من 4,000 ريال',
  'من 4,000 إلى 7,000 ريال',
  'من 7,000 إلى 12,000 ريال',
  'من 12,000 إلى 20,000 ريال',
  'أكثر من 20,000 ريال'
];

export const INITIAL_REQUESTS: AdvanceRequest[] = [
  {
    id: 'req_1',
    referenceNo: 'SLF-94821',
    fullName: 'سلطان بن فهد الدوسري',
    phone: '0551234567',
    city: 'الرياض',
    category: 'tabby',
    categoryTitle: 'سلفة تابي (4 دفعات)',
    amount: 3500,
    installmentsCount: 4,
    monthlyInstallment: 875,
    workSector: 'موظف قطاع حكومي (مدني)',
    salaryRange: 'من 7,000 إلى 12,000 ريال',
    notes: 'أحتاجها اليوم لظرف عائلي طارئ',
    status: 'new',
    createdAt: 'منذ 15 دقيقة',
    whatsappMessage: 'السلام عليكم، أود متابعة طلب سلفة تابي بقيمة 3,500 ريال. رقم الطلب: SLF-94821'
  },
  {
    id: 'req_2',
    referenceNo: 'SLF-83104',
    fullName: 'نورة بنت عبدالله القحطاني',
    phone: '0509876543',
    city: 'جدة',
    category: 'month_end_delay',
    categoryTitle: 'مهلة سداد لآخر الشهر (نزول الراتب)',
    amount: 2000,
    installmentsCount: 1,
    monthlyInstallment: 2000,
    workSector: 'موظف قطاع خاص (شركة معتمدة)',
    salaryRange: 'من 4,000 إلى 7,000 ريال',
    notes: 'الراتب ينزل يوم 27 بالميلادي وأسدد كامل المبلغ',
    status: 'contacted',
    createdAt: 'منذ ساعتين',
    whatsappMessage: 'مرحباً، تم التواصل بخصوص مهلة آخر الشهر رقم SLF-83104'
  },
  {
    id: 'req_3',
    referenceNo: 'SLF-72990',
    fullName: 'خالد بن محمد الشمري',
    phone: '0544556677',
    city: 'الدمام',
    category: 'device_installment',
    categoryTitle: 'تقسيط جهاز: آيفون 16 برو ماكس',
    amount: 5299,
    installmentsCount: 4,
    monthlyInstallment: 1324.75,
    deviceName: 'آيفون 16 برو ماكس (iPhone 16 Pro Max 256GB)',
    deviceId: 'dev_1',
    workSector: 'موظف قطاع عسكري',
    salaryRange: 'من 7,000 إلى 12,000 ريال',
    notes: 'توصيل للمنزل في حي الشاطئ بالدمام',
    status: 'processing',
    createdAt: 'منذ 4 ساعات',
    whatsappMessage: 'مرحباً، استفسار عن موافقة تقسيط آيفون 16 برو ماكس عبر تابي'
  }
];

export const DEFAULT_OWNER_WHATSAPP = '966554199305';
export const STORE_WHATSAPP_DISPLAY = '0554199305';
