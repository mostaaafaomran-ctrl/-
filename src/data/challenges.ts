import type { Challenge, LeaderboardEntry, PriceGuide } from '../types';

export const weeklyChallenge: Challenge = {
  id: 'ch-01',
  title: 'تحدي أتمتة الدعم الفني',
  description: 'قم ببناء Workflow يستقبل التذاكر من نموذج Webhook، يقوم بتحليل الأولوية باستخدام AI، ثم يرسلها إلى القناة المناسبة في Slack ويخزنها في Google Sheets.',
  difficulty: 'متقدم',
  points: 500,
};

export const leaderboardData: LeaderboardEntry[] = [
  { rank: 1, name: 'أحمد محمد', points: 1250 },
  { rank: 2, name: 'سارة خالد', points: 1100 },
  { rank: 3, name: 'ياسين علي', points: 950 },
  { rank: 4, name: 'ليلى إبراهيم', points: 800 },
  { rank: 5, name: 'عمر حسن', points: 750 },
];

export const priceGuides: PriceGuide[] = [
  { service: 'أتمتة بسيطة (Node واحد أو اثنين)', priceRange: '$50 - $150' },
  { service: 'دمج APIs متعددة مع معالجة بيانات', priceRange: '$200 - $500' },
  { service: 'نظام أتمتة كامل للأعمال (CRM/Invoicing)', priceRange: '$1000+' },
  { service: 'استشارة تقنية وإعداد بيئة n8n', priceRange: '$75 - $150 / ساعة' },
];

export const proposalTemplate = `
السلام عليكم [اسم العميل]،

لقد قرأت متطلبات مشروعك بخصوص أتمتة [اسم العملية]. بصفتي خبير في أداة n8n، يمكنني مساعدتك في توفير [عدد الساعات المتوقع] من العمل اليدوي أسبوعياً من خلال:

1. ربط [التطبيق أ] بـ [التطبيق ب].
2. معالجة البيانات تلقائياً وضمان دقتها.
3. إعداد نظام تنبيهات في حال حدوث أي خطأ.

لقد نفذت مشاريع مشابهة سابقاً، ويمكنني البدء فوراً.

تحياتي،
[اسمك]
`;
