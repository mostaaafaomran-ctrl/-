import { useState } from 'react';
import { priceGuides, proposalTemplate } from '../data/challenges';
import { DollarSign, FileText, Lightbulb, Copy, Check } from 'lucide-react';

const Freelance = () => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(proposalTemplate);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-6 lg:p-12 max-w-5xl mx-auto space-y-12">
      <header>
        <h1 className="text-3xl font-bold mb-4">موارد الفريلانس</h1>
        <p className="text-gray-400">كل ما تحتاجه للبدء في كسب المال كخبير أتمتة n8n.</p>
      </header>

      {/* Pricing Guide */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <DollarSign className="text-secondary" size={24} />
          <h2 className="text-2xl font-bold">دليل التسعير المقترح</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {priceGuides.map((guide, idx) => (
            <div key={idx} className="bg-primary/20 border border-gray-800 p-6 rounded-2xl flex justify-between items-center">
              <span className="text-gray-200">{guide.service}</span>
              <span className="font-bold text-secondary">{guide.priceRange}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Proposal Template */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <FileText className="text-secondary" size={24} />
            <h2 className="text-2xl font-bold">قالب عرض سعر (Proposal)</h2>
          </div>
          <button
            onClick={copyToClipboard}
            className="flex items-center gap-2 text-sm bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors"
          >
            {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
            {copied ? 'تم النسخ' : 'نسخ النص'}
          </button>
        </div>
        <div className="bg-gray-900 border border-gray-800 p-8 rounded-2xl relative">
          <pre className="whitespace-pre-wrap text-gray-300 font-sans leading-relaxed">
            {proposalTemplate}
          </pre>
        </div>
      </section>

      {/* Tips */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Lightbulb className="text-secondary" size={24} />
          <h2 className="text-2xl font-bold">نصائح للعثور على عملاء</h2>
        </div>
        <ul className="space-y-4">
          {[
            'ركز على العائد على الاستثمار (ROI) وليس فقط الأدوات التقنية.',
            'تخصص في نيتش معين (مثلاً: أتمتة المبيعات لشركات العقارات).',
            'شارك Workflows مفيدة على LinkedIn لبناء سمعتك كخبير.',
            'استهدف الشركات الصغيرة والمتوسطة التي تعاني من عمليات يدوية متكررة.',
          ].map((tip, idx) => (
            <li key={idx} className="flex items-start gap-4 p-4 bg-gray-800/30 rounded-xl border border-gray-800/50">
              <div className="bg-secondary/20 p-2 rounded-lg mt-1">
                <div className="w-2 h-2 bg-secondary rounded-full" />
              </div>
              <p className="text-gray-300">{tip}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default Freelance;
