import { weeklyChallenge, leaderboardData } from '../data/challenges';
import { Trophy, Upload, Star, Award } from 'lucide-react';

const Challenges = () => {
  return (
    <div className="p-6 lg:p-12 max-w-6xl mx-auto">
      <header className="mb-12">
        <h1 className="text-3xl font-bold mb-4">تحديات عملية</h1>
        <p className="text-gray-400">اختبر مهاراتك في حل مشاكل حقيقية واجمع النقاط.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Challenge Area */}
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-gradient-to-br from-primary to-primary-dark border border-secondary/30 p-8 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 p-4 bg-secondary text-white text-xs font-bold rounded-br-xl">
              تحدي الأسبوع
            </div>

            <div className="mt-6">
              <h2 className="text-3xl font-bold mb-4">{weeklyChallenge.title}</h2>
              <div className="flex gap-4 mb-6">
                <span className="flex items-center gap-1 text-sm bg-gray-900/50 px-3 py-1 rounded-full text-secondary">
                  <Star size={16} />
                  {weeklyChallenge.difficulty}
                </span>
                <span className="flex items-center gap-1 text-sm bg-gray-900/50 px-3 py-1 rounded-full text-green-400">
                  <Award size={16} />
                  {weeklyChallenge.points} نقطة
                </span>
              </div>
              <p className="text-gray-300 leading-relaxed mb-8">
                {weeklyChallenge.description}
              </p>

              {/* Upload UI */}
              <div className="border-2 border-dashed border-gray-700 rounded-2xl p-10 text-center hover:border-secondary transition-colors cursor-pointer group">
                <Upload className="mx-auto text-gray-500 mb-4 group-hover:text-secondary transition-colors" size={48} />
                <p className="text-lg font-medium mb-2">ارفع ملف الـ JSON الخاص بك</p>
                <p className="text-sm text-gray-500">اسحب الملف هنا أو اضغط للاختيار</p>
                <input type="file" className="hidden" />
              </div>
            </div>
          </section>
        </div>

        {/* Leaderboard Sidebar */}
        <div className="space-y-8">
          <section className="bg-gray-800/50 border border-gray-700 p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-6">
              <Trophy className="text-secondary" size={24} />
              <h3 className="text-xl font-bold">لوحة المتصدرين</h3>
            </div>
            <div className="space-y-4">
              {leaderboardData.map((entry) => (
                <div key={entry.rank} className="flex items-center justify-between p-3 bg-gray-900/50 rounded-xl border border-gray-800">
                  <div className="flex items-center gap-3">
                    <span className={`w-6 text-center font-bold ${
                      entry.rank === 1 ? 'text-yellow-500' :
                      entry.rank === 2 ? 'text-gray-400' :
                      entry.rank === 3 ? 'text-amber-600' : 'text-gray-600'
                    }`}>
                      {entry.rank}
                    </span>
                    <span className="font-medium">{entry.name}</span>
                  </div>
                  <span className="text-sm font-bold text-secondary">{entry.points}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Challenges;
