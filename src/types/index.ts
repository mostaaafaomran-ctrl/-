export type Difficulty = 'مبتدئ' | 'متوسط' | 'متقدم';
export type LessonStatus = 'لم يبدأ' | 'جاري' | 'مكتمل';

export interface Lesson {
  id: string;
  title: string;
  status: LessonStatus;
}

export interface RoadmapStage {
  id: string;
  title: string;
  lessons: Lesson[];
  progress: number;
}

export interface Workflow {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  jsonUrl: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  points: number;
}

export interface LeaderboardEntry {
  name: string;
  points: number;
  rank: number;
}

export interface FreelanceResource {
  id: string;
  title: string;
  content: string;
}

export interface PriceGuide {
  service: string;
  priceRange: string;
}
