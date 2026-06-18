import type { Workflow } from '../types';

export const workflowsData: Workflow[] = [
  {
    id: '1',
    title: 'إرسال إيميل تلقائي عند تسجيل عميل',
    description: 'يقوم بإرسال رسالة ترحيبية فور تسجيل العميل في النموذج.',
    difficulty: 'مبتدئ',
    jsonUrl: '#',
  },
  {
    id: '2',
    title: 'جدولة منشورات السوشيال ميديا',
    description: 'أتمتة نشر المحتوى على تويتر ولينكد إن في أوقات محددة.',
    difficulty: 'متوسط',
    jsonUrl: '#',
  },
  {
    id: '3',
    title: 'مزامنة Google Sheets مع Airtable',
    description: 'تحديث البيانات تلقائياً بين الجداول المختلفة لضمان التوافق.',
    difficulty: 'متوسط',
    jsonUrl: '#',
  },
  {
    id: '4',
    title: 'إشعارات Slack عند بيع منتج',
    description: 'تلقي تنبيه فوري في قناة الفريق عند إتمام عملية دفع ناجحة.',
    difficulty: 'مبتدئ',
    jsonUrl: '#',
  },
  {
    id: '5',
    title: 'استخراج بيانات من موقع (Scraping)',
    description: 'جمع معلومات المنتجات أو الأسعار من مواقع المنافسين دورياً.',
    difficulty: 'متقدم',
    jsonUrl: '#',
  },
  {
    id: '6',
    title: 'دمج Webhook مع قاعدة بيانات',
    description: 'استقبال البيانات من أي خدمة وتخزينها في قاعدة بياناتك الخاصة.',
    difficulty: 'متوسط',
    jsonUrl: '#',
  },
  {
    id: '7',
    title: 'أتمتة الفواتير عبر Stripe',
    description: 'إنشاء وإرسال الفواتير للعملاء تلقائياً بعد كل عملية شراء.',
    difficulty: 'متقدم',
    jsonUrl: '#',
  },
  {
    id: '8',
    title: 'نظام متابعة العملاء CRM بسيط',
    description: 'إدارة دورة حياة العميل من الاهتمام إلى التحويل والأتمتة.',
    difficulty: 'متقدم',
    jsonUrl: '#',
  },
];
