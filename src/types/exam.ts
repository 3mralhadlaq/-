export type SubjectId = 'math' | 'arabic' | 'english' | 'science' | 'islamic';

export type QuestionKind = 'mcq' | 'tf' | 'short';

export type DiagramType = 'venn' | 'pythagoras' | 'atom' | 'mirror';

export interface QuestionDiagram {
  type: DiagramType;
  caption: string;
}

export interface ExamQuestion {
  id: string;
  section: string;
  kind: QuestionKind;
  points: number;
  prompt: string;
  passageTitle?: string;
  passageBody?: string;
  options?: string[];
  /** Index of correct option for mcq/tf (tf uses ['صح', 'خطأ'] or ['True', 'False']) */
  correctIndex?: number;
  /** Accepted keyword or canonical answer string for short-answer self-check */
  modelAnswer: string;
  explanation: string;
  diagram?: QuestionDiagram;
}

export interface ExamModel {
  id: string;
  subjectId: SubjectId;
  title: string;
  termLabel: string;
  examTypeLabel: string;
  durationMinutes: number;
  totalPoints: number;
  lang: 'ar' | 'en';
  unitsCovered: string[];
  questions: ExamQuestion[];
}

export interface SubjectMeta {
  id: SubjectId;
  nameAr: string;
  shortAr: string;
  bookTitle: string;
  bookUrl: string;
  fileId: string;
  accentHex: string;
  units: string[];
}
