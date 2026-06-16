import { useProgress } from '../hooks/useProgress';
import { CheckCircle2, Circle, PlayCircle } from 'lucide-react';
import type { LessonStatus } from '../types';

const Roadmap = () => {
  const { stages, updateLessonStatus } = useProgress();

  const getNextStatus = (current: LessonStatus): LessonStatus => {
    if (current === 'لم يبدأ') return 'جاري';
    if (current === 'جاري') return 'مكتمل';
    return 'لم يبدأ';
  };

  return (
    <div className="p-6 lg:p-12 max-w-5xl mx-auto">
      <header className="mb-12">
        <h1 className="text-3xl font-bold mb-4">مسار التعلم (Roadmap)</h1>
        <p className="text-gray-400">اضغط على الدرس لتغيير حالته وتتبع تقدمك.</p>
      </header>

      <div className="space-y-12">
        {stages.map((stage, sIdx) => (
          <section key={stage.id} className="relative">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-secondary flex items-center gap-3">
                <span className="bg-primary w-8 h-8 rounded-full flex items-center justify-center text-sm">
                  {sIdx + 1}
                </span>
                {stage.title}
              </h2>
              <div className="text-sm text-gray-400">
                التقدم: {stage.progress}%
              </div>
            </div>

            <div className="w-full h-2 bg-gray-800 rounded-full mb-8 overflow-hidden">
              <div
                className="h-full bg-secondary transition-all duration-500"
                style={{ width: `${stage.progress}%` }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {stage.lessons.map((lesson) => (
                <div
                  key={lesson.id}
                  className={`bg-primary bg-opacity-20 border p-4 rounded-xl flex items-center justify-between transition-colors cursor-pointer ${
                    lesson.status === 'مكتمل' ? 'border-green-500/30' : 'border-gray-800 hover:border-primary-dark'
                  }`}
                  onClick={() => updateLessonStatus(stage.id, lesson.id, getNextStatus(lesson.status))}
                >
                  <div className="flex items-center gap-3">
                    <StatusIcon status={lesson.status} />
                    <span className={lesson.status === 'مكتمل' ? 'text-gray-500 line-through' : 'text-gray-200'}>
                      {lesson.title}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">
                    {lesson.status}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

const StatusIcon = ({ status }: { status: string }) => {
  switch (status) {
    case 'مكتمل':
      return <CheckCircle2 className="text-green-500" size={20} />;
    case 'جاري':
      return <PlayCircle className="text-secondary" size={20} />;
    default:
      return <Circle className="text-gray-600" size={20} />;
  }
};

export default Roadmap;
