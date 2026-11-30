import { ExamModel, SubjectId } from '../types/exam';
import { MATH_EXAMS } from './mathExams';
import { ARABIC_EXAMS } from './arabicExams';
import { ENGLISH_EXAMS } from './englishExams';
import { SCIENCE_EXAMS } from './scienceExams';
import { ISLAMIC_EXAMS } from './islamicExams';

export const EXAMS_BY_SUBJECT: Record<SubjectId, ExamModel[]> = {
  math: MATH_EXAMS,
  arabic: ARABIC_EXAMS,
  english: ENGLISH_EXAMS,
  science: SCIENCE_EXAMS,
  islamic: ISLAMIC_EXAMS,
};

export const ALL_EXAMS: ExamModel[] = [
  ...MATH_EXAMS,
  ...ARABIC_EXAMS,
  ...ENGLISH_EXAMS,
  ...SCIENCE_EXAMS,
  ...ISLAMIC_EXAMS,
];
