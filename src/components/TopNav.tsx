import { Printer, School } from 'lucide-react';
import { SUBJECTS } from '../data/subjects';
import { SubjectId } from '../types/exam';

export type ActiveTab = SubjectId | 'portal';

interface TopNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onPrintCurrent: () => void;
  onGoIntro: () => void;
}

export function TopNav({ activeTab, onSelectTab, onPrintCurrent, onGoIntro }: TopNavProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur no-print">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        {/* Zone 1: School Identity (Returns to Intro) */}
        <button
          type="button"
          onClick={onGoIntro}
          title="العودة إلى المقدمة"
          className="flex shrink-0 items-center gap-3 text-right focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 rounded-lg"
        >
          <img
            src="/assets/school-logo.jpeg"
            alt="شعار مدرسة عبداللطيف النصف"
            className="h-10 w-10 rounded-lg border border-slate-200 object-cover bg-white"
          />
          <div className="hidden sm:block">
            <div className="text-sm font-extrabold tracking-tight text-slate-900 whitespace-nowrap">
              مدرسة عبداللطيف النصف
            </div>
            <div className="text-xs font-semibold text-slate-500 whitespace-nowrap">
              الصف الثامن · الفصل الأول
            </div>
          </div>
        </button>

        {/* Zone 2: Primary Navigation (Intro + Subject Switcher + School Portal) */}
        <nav
          aria-label="المواد الدراسية"
          className="flex items-center gap-1 overflow-x-auto py-1 scrollbar-none"
        >
          <button
            type="button"
            onClick={onGoIntro}
            className="shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            المقدمة
          </button>

          <span className="mx-0.5 h-4 w-px bg-slate-200 shrink-0" aria-hidden="true" />

          {SUBJECTS.map((subject) => {
            const isActive = activeTab === subject.id;
            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => onSelectTab(subject.id)}
                className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                }`}
              >
                {subject.shortAr}
              </button>
            );
          })}

          <span className="mx-1 h-4 w-px bg-slate-200 shrink-0" aria-hidden="true" />

          <button
            type="button"
            onClick={() => onSelectTab('portal')}
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
              activeTab === 'portal'
                ? 'bg-amber-600 text-white'
                : 'text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-200'
            }`}
          >
            <School className="h-4 w-4" />
            <span>مصادر الكتب</span>
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="hidden md:flex shrink-0 items-center">
          {activeTab !== 'portal' && (
            <button
              type="button"
              onClick={onPrintCurrent}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-bold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              <Printer className="h-4 w-4 text-slate-600" />
              <span>طباعة النموذج</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
