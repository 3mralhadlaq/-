import { useState } from 'react';
import { SUBJECTS } from './data/subjects';
import { EXAMS_BY_SUBJECT } from './data/examsIndex';
import { SubjectId } from './types/exam';
import { ActiveTab, TopNav } from './components/TopNav';
import { ExamWorkspace } from './components/ExamWorkspace';
import { SchoolPortalView } from './components/SchoolPortalView';
import { IntroScreen } from './components/IntroScreen';

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [introStarted, setIntroStarted] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('math');
  const [selectedModelBySubject, setSelectedModelBySubject] = useState<Record<SubjectId, string>>({
    math: EXAMS_BY_SUBJECT.math[0].id,
    arabic: EXAMS_BY_SUBJECT.arabic[0].id,
    english: EXAMS_BY_SUBJECT.english[0].id,
    science: EXAMS_BY_SUBJECT.science[0].id,
    islamic: EXAMS_BY_SUBJECT.islamic[0].id,
  });
  const [printTriggerNonce, setPrintTriggerNonce] = useState<number>(0);

  if (showIntro) {
    return (
      <IntroScreen
        initialStarted={introStarted}
        onStart={() => setIntroStarted(true)}
        onEnterExams={(subjectId) => {
          setIntroStarted(true);
          setActiveTab(subjectId ?? 'math');
          setShowIntro(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  const currentSubject =
    activeTab !== 'portal'
      ? SUBJECTS.find((s) => s.id === activeTab) ?? SUBJECTS[0]
      : null;

  const handleOpenSubjectFromPortal = (subjectId: SubjectId) => {
    setActiveTab(subjectId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <TopNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onPrintCurrent={() => setPrintTriggerNonce((n) => n + 1)}
        onGoIntro={() => {
          setShowIntro(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <main className="flex-1">
        {activeTab === 'portal' || !currentSubject ? (
          <SchoolPortalView onOpenSubject={handleOpenSubjectFromPortal} />
        ) : (
          <ExamWorkspace
            subject={currentSubject}
            models={EXAMS_BY_SUBJECT[currentSubject.id]}
            selectedModelId={selectedModelBySubject[currentSubject.id]}
            onSelectModel={(modelId) =>
              setSelectedModelBySubject((prev) => ({
                ...prev,
                [currentSubject.id]: modelId,
              }))
            }
            printTriggerNonce={printTriggerNonce}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs font-semibold text-slate-500 no-print">
        مدرسة عبداللطيف النصف المتوسطة بنين · نماذج اختبارات الصف الثامن (الفصل الأول)
      </footer>
    </div>
  );
}
