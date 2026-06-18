import type { RoadmapStage } from '../types';

export const roadmapData: RoadmapStage[] = [
  {
    id: 'basics',
    title: 'أساسيات n8n',
    progress: 0,
    lessons: [
      { id: 'b1', title: 'ما هو n8n ولماذا نحتاجه؟', status: 'لم يبدأ' },
      { id: 'b2', title: 'تثبيت n8n محلياً وسحابياً', status: 'لم يبدأ' },
      { id: 'b3', title: 'التعرف على واجهة المستخدم', status: 'لم يبدأ' },
      { id: 'b4', title: 'إنشاء أول Workflow بسيط', status: 'لم يبدأ' },
    ],
  },
  {
    id: 'nodes',
    title: 'التعامل مع الـ Nodes',
    progress: 0,
    lessons: [
      { id: 'n1', title: 'أنواع الـ Nodes: Triggers & Actions', status: 'لم يبدأ' },
      { id: 'n2', title: 'التعامل مع البيانات (Data Mapping)', status: 'لم يبدأ' },
      { id: 'n3', title: 'استخدام الـ Expressions والـ JavaScript', status: 'لم يبدأ' },
      { id: 'n4', title: 'التحكم في المسار (IF, Switch, Split In Batches)', status: 'لم يبدأ' },
    ],
  },
  {
    id: 'workflows',
    title: 'بناء Workflows احترافية',
    progress: 0,
    lessons: [
      { id: 'w1', title: 'التعامل مع الـ Webhooks والـ API', status: 'لم يبدأ' },
      { id: 'w2', title: 'إدارة قواعد البيانات (PostgreSQL, MongoDB)', status: 'لم يبدأ' },
      { id: 'w3', title: 'أتمتة التطبيقات المكتبية (Sheets, Airtable)', status: 'لم يبدأ' },
      { id: 'w4', title: 'معالجة الأخطاء (Error Handling)', status: 'لم يبدأ' },
    ],
  },
  {
    id: 'freelance',
    title: 'طريق الفريلانس',
    progress: 0,
    lessons: [
      { id: 'f1', title: 'كيفية تسعير خدمات الأتمتة', status: 'لم يبدأ' },
      { id: 'f2', title: 'بناء معرض أعمال (Portfolio)', status: 'لم يبدأ' },
      { id: 'f3', title: 'أين تجد عملاء n8n؟', status: 'لم يبدأ' },
      { id: 'f4', title: 'كتابة مقترحات مشاريع (Proposals) ناجحة', status: 'لم يبدأ' },
    ],
  },
];
