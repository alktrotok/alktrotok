export type TawkeedService =
  | 'تابي'
  | 'تمارا'
  | 'إمكان'
  | 'ميس بي'
  | 'مهلة للراتب'
  | 'تقسيط أجهزة';

export interface TawkeedOrderParams {
  service: TawkeedService;
  amount: number;
  firstName?: string;
  deviceName?: string;
}

/**
 * Converts Arabic/Eastern digits (٠١٢٣٤٥٦٧٨٩) to standard Western digits (0123456789)
 * and extracts the numeric value.
 */
export function parseArabicNumber(input: string | number): number {
  if (typeof input === 'number') return isNaN(input) ? 0 : input;
  if (!input) return 0;

  const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  let normalized = input.trim();
  arabicDigits.forEach((digit, i) => {
    normalized = normalized.replaceAll(digit, i.toString());
  });

  // Keep only digits
  normalized = normalized.replace(/[^\d]/g, '');
  return parseInt(normalized, 10) || 0;
}

/**
 * Format message with exact fixed Arabic lines as required by Tawkeed:
 * 1. طلب من الموقع
 * 2. المصدر: alktrotok.com
 * 3. الخدمة: [اسم الخدمة]
 * 4. المبلغ: [أرقام غربية بدون فواصل] ريال
 * 5. الجهاز: [اسم الجهاز إن وجد]
 * 6. الاسم: [الاسم الأول إن وجد]
 * 7. السداد: عند نزول الراتب (إذا كانت الخدمة مهلة للراتب)
 */
export function formatTawkeedMessage(params: TawkeedOrderParams): string {
  const cleanAmount = Math.round(params.amount);
  const lines: string[] = [
    'طلب من الموقع',
    'المصدر: alktrotok.com',
    `الخدمة: ${params.service}`,
    `المبلغ: ${cleanAmount} ريال`
  ];

  if (params.deviceName && params.deviceName.trim()) {
    lines.push(`الجهاز: ${params.deviceName.trim()}`);
  }

  if (params.firstName && params.firstName.trim()) {
    lines.push(`الاسم: ${params.firstName.trim()}`);
  }

  if (params.service === 'مهلة للراتب') {
    lines.push('السداد: عند نزول الراتب');
  }

  return lines.join('\n');
}

/**
 * Generates the direct WhatsApp URL for Tawkeed
 */
export function getTawkeedWhatsAppUrl(params: TawkeedOrderParams): string {
  const message = formatTawkeedMessage(params);
  return `https://wa.me/966554199305?text=${encodeURIComponent(message)}`;
}
