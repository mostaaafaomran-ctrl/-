import { useState, useEffect } from 'react';
import { roadmapData } from '../data/lessons';
import type { RoadmapStage, LessonStatus } from '../types';

export const useProgress = () => {
  const [stages, setStages] = useState<RoadmapStage[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('n8n_pro_progress');
    if (saved) {
      setStages(JSON.parse(saved));
    } else {
      setStages(roadmapData);
    }
  }, []);

  const updateLessonStatus = (stageId: string, lessonId: string, status: LessonStatus) => {
    const newStages = stages.map((stage) => {
      if (stage.id !== stageId) return stage;

      const newLessons = stage.lessons.map((lesson) =>
        lesson.id === lessonId ? { ...lesson, status } : lesson
      );

      const completedCount = newLessons.filter((l) => l.status === 'مكتمل').length;
      const progress = Math.round((completedCount / newLessons.length) * 100);

      return { ...stage, lessons: newLessons, progress };
    });

    setStages(newStages);
    localStorage.setItem('n8n_pro_progress', JSON.stringify(newStages));
  };

  return { stages, updateLessonStatus };
};
