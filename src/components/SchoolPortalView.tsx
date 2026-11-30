import { BookOpen, ExternalLink, ArrowLeft } from 'lucide-react';
import { SUBJECTS } from '../data/subjects';
import { SubjectId } from '../types/exam';

interface SchoolPortalViewProps {
  onOpenSubject: (subjectId: SubjectId) => void;
}

export function SchoolPortalView({ onOpenSubject }: SchoolPortalViewProps) {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">
              مصادر الكتب المدرسية المعتمدة · الصف الثامن (الفصل الأول)
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              الكتب الخمسة المرجعية التي أُعدّت منها النماذج والأسئلة التفاعلية على موقع مدرستي الكويتية
            </p>
          </div>
          <span className="text-xs font-bold text-slate-500">
            5 مواد · 15 نموذج اختبار
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SUBJECTS.map((subject) => (
            <article
              key={subject.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-4 transition-colors hover:border-slate-300 hover:bg-white"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-extrabold text-slate-900">{subject.nameAr}</h2>
                  <span className="font-mono-num text-xs font-semibold text-slate-500">
                    ملف #{subject.fileId}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-slate-700">
                  {subject.bookTitle}
                </p>
                <ul className="mt-3 space-y-1 text-xs text-slate-600">
                  {subject.units.slice(0, 3).map((u) => (
                    <li key={u} className="truncate">
                      · {u}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-200/80 pt-3">
                <button
                  type="button"
                  onClick={() => onOpenSubject(subject.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>فتح النماذج</span>
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <a
                  href={subject.bookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 hover:text-amber-950 hover:underline"
                >
                  <span>الكتاب الأصلي</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
