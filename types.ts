
export enum Subject {
  QUANTITATIVE_APTITUDE = 'Quantitative Aptitude',
  REASONING_ABILITY = 'Reasoning Ability',
  ENGLISH_LANGUAGE = 'English Language',
  GENERAL_AWARENESS = 'General Awareness',
  COMPUTER_KNOWLEDGE = 'Computer Knowledge',
  CURRENT_AFFAIRS = 'Current Affairs 2026'
}

export type ExamPhase = 'Prelims' | 'Mains' | 'Tier-I' | 'Tier-II' | 'Single-Phase';

export type ViewState = 'DASHBOARD' | 'EXAM_LIBRARY' | 'PRACTICE' | 'AI_TUTOR' | 'HISTORY' | 'TESTING' | 'RESULTS' | 'SYLLABUS' | 'GROWTH';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  targetExams: string[]; // IDs of selected exams
  joinDate: number;
}

export interface TopicWeight {
  topicName: string;
  expectedQuestions: string;
  importance: 'High' | 'Medium' | 'Low';
}

export interface ExamSyllabus {
  subject: Subject;
  topics: TopicWeight[];
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  subject: Subject;
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  previousYearInfo?: string;
  explanation?: string;
}

export interface Exam {
  id: string;
  category: 'Banking' | 'SSC' | 'Railways' | 'Insurance' | 'Regulatory';
  name: string;
  phase: ExamPhase;
  series: string; // e.g., 'SBI PO'
  durationMinutes: number;
  totalQuestions: number;
  subjects: Subject[];
  syllabus: ExamSyllabus[];
  upcomingDate?: string;
}

export interface UserResponse {
  questionId: string;
  selectedOption: number | null;
  timeTaken: number;
  isCorrect: boolean | null;
  markedForReview: boolean;
}

export interface ExamAttempt {
  id: string;
  examId: string;
  examName: string;
  timestamp: number;
  score: number;
  totalQuestions: number;
  responses: Record<string, UserResponse>;
}

export interface PerformanceMetric {
  subject: Subject;
  accuracy: number;
  avgTimePerQuestion: number;
  totalAttempted: number;
  totalCorrect: number;
  totalIncorrect: number;
}
