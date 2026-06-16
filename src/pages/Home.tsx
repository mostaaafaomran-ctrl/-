import { Link } from 'react-router-dom';
import { Zap, Target, DollarSign } from 'lucide-react';

const Home = () => {
  const features = [
    {
      title: 'أتمتة احترافية',
      description: 'تعلم كيف توفر آلاف الساعات لعملائك باستخدام n8n.',
      icon: Zap,
    },
    {
      title: 'مشاريع واقعية',
      description: 'طبق ما تعلمته على حالات استخدام حقيقية من سوق العمل.',
      icon: Target,
    },
    {
      title: 'اربح كفريلانسر',
      description: 'اكتشف كيف تسوق لنفسك كخبير أتمتة وتجذب العملاء.',
      icon: DollarSign,
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-2rem)] p-6 lg:p-12">
      {/* Hero Section */}
      <div className="text-center max-w-3xl animate-fade-in">
        <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          اتعلم <span className="text-secondary">n8n</span> واكسب من الأتمتة
        </h1>
        <p className="text-xl text-gray-400 mb-10 leading-relaxed">
          انضم إلى n8n Pro وابدأ رحلتك في احتراف الأتمتة البرمجية. قدم حلولاً ذكية للشركات وارفع دخلك كفريلانسر.
        </p>
        <Link
          to="/roadmap"
          className="bg-secondary hover:bg-secondary-dark text-white px-8 py-4 rounded-xl text-lg font-bold transition-all transform hover:scale-105 inline-block"
        >
          ابدأ مجاناً
        </Link>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 w-full max-w-6xl">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-primary bg-opacity-30 border border-primary p-8 rounded-2xl hover:border-secondary transition-colors group"
          >
            <div className="bg-secondary bg-opacity-10 w-14 h-14 rounded-lg flex items-center justify-center mb-6 group-hover:bg-secondary transition-colors">
              <feature.icon className="text-secondary group-hover:text-white" size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
            <p className="text-gray-400 leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
