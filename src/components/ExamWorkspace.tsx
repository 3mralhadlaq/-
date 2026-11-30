import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Clock,
  RotateCcw,
  ExternalLink,
  BookCheck,
  FileText,
  Printer,
  Play,
  Pause,
  HelpCircle,
} from 'lucide-react';
import { ExamModel, ExamQuestion, SubjectMeta } from '../types/exam';
import { InteractiveDiagram } from './InteractiveDiagram';

type WorkspaceMode = 'interactive' | 'key' | 'print';

interface ExamWorkspaceProps {
  subject: SubjectMeta;
  models: ExamModel[];
  selectedModelId: string;
  onSelectModel: (id: string) => void;
  printTriggerNonce: number;
}

export function ExamWorkspace({
  subject,
  models,
  selectedModelId,
  onSelectModel,
  printTriggerNonce,
}: ExamWorkspaceProps) {
  const exam = useMemo(
    () => models.find((m) => m.id === selectedModelId) ?? models[0],
    [models, selectedModelId],
  );

  const [mode, setMode] = useState<WorkspaceMode>('interactive');
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});
  const [shortInputs, setShortInputs] = useState<Record<string, string>>({});
  const [selfGradedShort, setSelfGradedShort] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [includeKeyInPrint, setIncludeKeyInPrint] = useState<boolean>(false);

  // Timer state
  const [secondsLeft, setSecondsLeft] = useState<number>(exam.durationMinutes * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  // Reset attempt when switching exam model
  useEffect(() => {
    setSelectedOptions({});
    setShortInputs({});
    setSelfGradedShort({});
    setSubmitted(false);
    setSecondsLeft(exam.durationMinutes * 60);
    setTimerRunning(false);
  }, [exam.id, exam.durationMinutes]);

  // Trigger print view when TopNav print button is clicked
  useEffect(() => {
    if (printTriggerNonce > 0) {
      setMode('print');
      setTimeout(() => {
        window.print();
      }, 120);
    }
  }, [printTriggerNonce]);

  // Countdown tick
  useEffect(() => {
    if (!timerRunning || submitted || mode !== 'interactive') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, submitted, mode]);

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleSelectOption = (qId: string, idx: number) => {
    if (submitted || mode !== 'interactive') return;
    if (!timerRunning) setTimerRunning(true);
    setSelectedOptions((prev) => ({ ...prev, [qId]: idx }));
  };

  const handleShortChange = (qId: string, val: string) => {
    if (submitted || mode !== 'interactive') return;
    if (!timerRunning) setTimerRunning(true);
    setShortInputs((prev) => ({ ...prev, [qId]: val }));
  };

  const handleReset = () => {
    setSelectedOptions({});
    setShortInputs({});
    setSelfGradedShort({});
    setSubmitted(false);
    setSecondsLeft(exam.durationMinutes * 60);
    setTimerRunning(false);
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setTimerRunning(false);
  };

  const isQuestionAnswered = (q: ExamQuestion) => {
    if (q.kind === 'short') {
      return Boolean((shortInputs[q.id] ?? '').trim().length > 0);
    }
    return selectedOptions[q.id] !== undefined;
  };

  const isQuestionCorrect = (q: ExamQuestion): boolean | null => {
    if (q.kind === 'short') {
      if (selfGradedShort[q.id] === true) return true;
      if (selfGradedShort[q.id] === false) return false;
      return null;
    }
    if (selectedOptions[q.id] === undefined) return false;
    return selectedOptions[q.id] === q.correctIndex;
  };

  const earnedPoints = useMemo(() => {
    return exam.questions.reduce((sum, q) => {
      if (q.kind === 'short') {
        return sum + (selfGradedShort[q.id] ? q.points : 0);
      }
      return sum + (selectedOptions[q.id] === q.correctIndex ? q.points : 0);
    }, 0);
  }, [exam.questions, selectedOptions, selfGradedShort]);

  const answeredCount = exam.questions.filter(isQuestionAnswered).length;
  const isEnglish = exam.lang === 'en';
  const showAnswers = mode === 'key' || submitted;

  return (
    <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
      {/* Subject Header & Model Tabs (Hidden on Print) */}
      <section className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 no-print">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500">
              <span>{subject.nameAr}</span>
              <span>·</span>
              <span>{exam.termLabel}</span>
              <span>·</span>
              <span className="font-mono-num">{exam.durationMinutes} دقيقة</span>
              <span>·</span>
              <span className="font-mono-num">{exam.totalPoints} درجة</span>
            </div>
            <h1 className="mt-1 text-lg sm:text-xl font-extrabold text-slate-900">
              {exam.title}
            </h1>
            <p className="mt-1 text-xs font-semibold text-slate-600">
              الوحدات المشمولة: {exam.unitsCovered.join(' · ')}
            </p>
          </div>

          <a
            href={subject.bookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 transition-colors hover:bg-amber-100"
          >
            <span>الكتاب الأصلي على مدرستي</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Model Selector + Mode Switcher */}
        <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="النماذج المتاحة">
            {models.map((m, idx) => {
              const active = m.id === exam.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectModel(m.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                    active
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  نموذج {idx + 1}: {m.examTypeLabel}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3 lg:border-t-0 lg:pt-0">
            <button
              type="button"
              onClick={() => setMode('interactive')}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                mode === 'interactive'
                  ? 'border-amber-600 bg-amber-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <HelpCircle className="h-3.5 w-3.5" />
              <span>اختبار تفاعلي</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('key')}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                mode === 'key'
                  ? 'border-emerald-700 bg-emerald-700 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <BookCheck className="h-3.5 w-3.5" />
              <span>نموذج الإجابة المحلول</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('print')}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                mode === 'print'
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>ورقة الطباعة</span>
            </button>
          </div>
        </div>
      </section>

      {/* PRINT / OFFICIAL EXAM SHEET MODE */}
      {mode === 'print' ? (
        <section className="rounded-2xl border border-slate-300 bg-white p-6 sm:p-8 print:border-0 print:p-0">
          {/* Print controls */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 no-print">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={includeKeyInPrint}
                onChange={(e) => setIncludeKeyInPrint(e.target.checked)}
                className="h-4 w-4 rounded accent-slate-900"
              />
              <span>تضمين نموذج الإجابة أسفل ورقة الطباعة</span>
            </label>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
            >
              <Printer className="h-4 w-4" />
              <span>طباعة الورقة الآن</span>
            </button>
          </div>

          {/* Formal Ministry-style Header */}
          <div className="border-2 border-slate-900 p-4 mb-6">
            <div className="flex items-center justify-between gap-4 border-b border-slate-300 pb-3">
              <div className="text-xs font-bold leading-6 text-slate-900">
                <div>دولة الكويت — وزارة التربية</div>
                <div>مدرسة عبداللطيف النصف المتوسطة بنين</div>
                <div>الصف الثامن · الفصل الدراسي الأول</div>
              </div>
              <img
                src="/assets/school-logo.jpeg"
                alt="شعار المدرسة"
                className="h-14 w-14 object-contain"
              />
              <div className="text-left text-xs font-bold leading-6 text-slate-900">
                <div>المادة: {subject.nameAr}</div>
                <div>{exam.examTypeLabel}</div>
                <div>الزمن: {exam.durationMinutes} دقيقة · الدرجة: {exam.totalPoints}</div>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold text-slate-800">
              <div>اسم الطالب: ............................................................</div>
              <div>الشعبة: ٨ / ............. &nbsp;&nbsp;&nbsp; التاريخ: ..... / ..... / ٢٠٢٦</div>
            </div>
          </div>

          <div
            dir={isEnglish ? 'ltr' : 'rtl'}
            className={`space-y-5 ${isEnglish ? 'font-latin text-left' : ''}`}
          >
            {exam.questions.map((q, idx) => (
              <div
                key={q.id}
                className="print-break-inside-avoid border-b border-slate-200 pb-4 last:border-b-0"
              >
                <div className="mb-1 flex items-center justify-between text-xs font-bold text-slate-500">
                  <span>{q.section}</span>
                  <span className="font-mono-num">
                    ({q.points} {isEnglish ? 'pts' : 'درجات'})
                  </span>
                </div>

                {q.passageBody && (
                  <div className="my-2 rounded-lg border border-slate-300 bg-slate-50 p-3 text-sm leading-7 text-slate-800">
                    {q.passageTitle && (
                      <div className="font-extrabold mb-1">{q.passageTitle}</div>
                    )}
                    <p>{q.passageBody}</p>
                  </div>
                )}

                <p className="text-sm font-bold leading-7 text-slate-950">
                  {idx + 1}. {q.prompt}
                </p>

                {q.options && (
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, optIdx) => (
                      <div
                        key={opt}
                        className="flex items-center gap-2 rounded border border-slate-300 px-3 py-1.5 text-sm text-slate-900"
                      >
                        <span className="font-mono-num font-bold text-slate-500">
                          {isEnglish ? String.fromCharCode(65 + optIdx) : ['أ', 'ب', 'ج', 'د'][optIdx] ?? optIdx + 1})
                        </span>
                        <span>{opt}</span>
                      </div>
                    ))}
                  </div>
                )}

                {q.kind === 'short' && (
                  <div className="mt-3 space-y-3">
                    <div className="h-5 border-b border-dashed border-slate-400" />
                    <div className="h-5 border-b border-dashed border-slate-400" />
                  </div>
                )}

                {includeKeyInPrint && (
                  <div className="mt-3 rounded bg-slate-100 p-2.5 text-xs text-slate-900">
                    <span className="font-extrabold">
                      {isEnglish ? 'Model Answer: ' : 'الإجابة النموذجية: '}
                    </span>
                    <span className="font-bold">{q.modelAnswer}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      ) : (
        /* TWO-ZONE INTERACTIVE EXAM / ANSWER KEY WORKSPACE */
        <div className="grid gap-6 lg:grid-cols-[1fr_290px] items-start">
          {/* Primary Question Stage */}
          <div
            dir={isEnglish ? 'ltr' : 'rtl'}
            className={`space-y-4 ${isEnglish ? 'font-latin text-left' : ''}`}
          >
            {submitted && mode === 'interactive' && (
              <div
                dir="rtl"
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-bold text-slate-500">نتيجة الاختبار التفاعلي</div>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="font-mono-num text-3xl font-extrabold text-slate-900">
                        {earnedPoints} / {exam.totalPoints}
                      </span>
                      <span className="text-sm font-bold text-amber-800">
                        ({Math.round((earnedPoints / exam.totalPoints) * 100)}%)
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">
                      ملاحظة: بالنسبة للأسئلة المقالية، قارن إجابتك بنموذج الإجابة أدناه واختر «أصبت» أو «تحتاج مراجعة» لتحديث الدرجة النهائية.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>إعادة الاختبار</span>
                  </button>
                </div>
              </div>
            )}

            {exam.questions.map((q, idx) => {
              const userChoice = selectedOptions[q.id];
              const correctness = showAnswers ? isQuestionCorrect(q) : null;

              return (
                <article
                  key={q.id}
                  id={`q-${q.id}`}
                  className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 transition-colors"
                >
                  {/* Section & Points Metadata (Zero-pill typography) */}
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5 text-xs font-bold text-slate-500">
                    <span>{q.section}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono-num text-slate-700">
                        {isEnglish ? `Q${idx + 1}` : `سؤال ${idx + 1}`} · {q.points}{' '}
                        {isEnglish ? 'pts' : 'درجات'}
                      </span>
                      {submitted && mode === 'interactive' && correctness === true && (
                        <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                          <CheckCircle2 className="h-4 w-4" />
                          <span>{isEnglish ? 'Correct' : 'إجابة صحيحة'}</span>
                        </span>
                      )}
                      {submitted && mode === 'interactive' && correctness === false && (
                        <span className="inline-flex items-center gap-1 font-bold text-red-700">
                          <XCircle className="h-4 w-4" />
                          <span>{isEnglish ? 'Needs Review' : 'تحتاج مراجعة'}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Reading Passage if any */}
                  {q.passageBody && (
                    <div className="mb-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-800">
                      {q.passageTitle && (
                        <h3 className="mb-1.5 text-sm font-extrabold text-slate-900">
                          {q.passageTitle}
                        </h3>
                      )}
                      <p>{q.passageBody}</p>
                    </div>
                  )}

                  {/* Question Prompt */}
                  <h2 className="text-base font-bold leading-7 text-slate-950">
                    {q.prompt}
                  </h2>

                  {/* Interactive Math / Science Diagram if present */}
                  {q.diagram && (
                    <div dir="rtl">
                      <InteractiveDiagram type={q.diagram.type} caption={q.diagram.caption} />
                    </div>
                  )}

                  {/* Options for MCQ / True-False */}
                  {q.options && (
                    <div className="mt-4 grid gap-2.5">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = userChoice === optIdx;
                        const isCorrectOpt = q.correctIndex === optIdx;

                        let cardStyle =
                          'border-slate-200 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-50';
                        if (showAnswers) {
                          if (isCorrectOpt) {
                            cardStyle =
                              'border-emerald-600 bg-emerald-50/70 text-emerald-950 font-bold';
                          } else if (isSelected && !isCorrectOpt) {
                            cardStyle =
                              'border-red-500 bg-red-50/70 text-red-950 font-bold';
                          }
                        } else if (isSelected) {
                          cardStyle =
                            'border-slate-900 bg-slate-900 text-white font-bold';
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={mode === 'key' || submitted}
                            onClick={() => handleSelectOption(q.id, optIdx)}
                            className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${
                              isEnglish ? 'text-left' : 'text-right'
                            } ${cardStyle} disabled:cursor-default`}
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-mono-num font-bold ${
                                  isSelected && !showAnswers
                                    ? 'border-white/40 bg-white/15 text-white'
                                    : 'border-slate-300 bg-slate-50 text-slate-700'
                                }`}
                              >
                                {isEnglish
                                  ? String.fromCharCode(65 + optIdx)
                                  : ['أ', 'ب', 'ج', 'د'][optIdx] ?? optIdx + 1}
                              </span>
                              <span>{opt}</span>
                            </div>

                            {showAnswers && isCorrectOpt && (
                              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-emerald-700">
                                <CheckCircle2 className="h-4 w-4" />
                                <span>{isEnglish ? 'Answer' : 'الصواب'}</span>
                              </span>
                            )}
                            {showAnswers && isSelected && !isCorrectOpt && (
                              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-red-700">
                                <XCircle className="h-4 w-4" />
                                <span>{isEnglish ? 'Your Choice' : 'اختيارك'}</span>
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Short / Essay Input */}
                  {q.kind === 'short' && (
                    <div className="mt-4">
                      <label className="mb-1.5 block text-xs font-bold text-slate-600">
                        {isEnglish ? 'Write your answer below:' : 'اكتب إجابتك هنا للمقارنة:'}
                      </label>
                      <textarea
                        rows={3}
                        disabled={mode === 'key' || submitted}
                        value={shortInputs[q.id] ?? ''}
                        onChange={(e) => handleShortChange(q.id, e.target.value)}
                        placeholder={
                          isEnglish
                            ? 'Type your answer...'
                            : 'اكتب خطوات الحل أو الإجابة النموذجية...'
                        }
                        className="w-full rounded-xl border border-slate-300 bg-slate-50/50 p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:outline-none disabled:bg-slate-100"
                      />
                    </div>
                  )}

                  {/* Model Answer & Explanation Box */}
                  {showAnswers && (
                    <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-emerald-900">
                          {isEnglish ? 'Model Answer & Explanation' : 'نموذج الإجابة والتعليل'}
                        </span>

                        {submitted && mode === 'interactive' && q.kind === 'short' && (
                          <div className="flex items-center gap-1.5" dir="rtl">
                            <span className="text-[11px] font-bold text-slate-600">
                              تقييمك الذاتي:
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setSelfGradedShort((prev) => ({ ...prev, [q.id]: true }))
                              }
                              className={`rounded-md border px-2.5 py-1 text-xs font-bold ${
                                selfGradedShort[q.id] === true
                                  ? 'border-emerald-700 bg-emerald-700 text-white'
                                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              أصبت (+{q.points})
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setSelfGradedShort((prev) => ({ ...prev, [q.id]: false }))
                              }
                              className={`rounded-md border px-2.5 py-1 text-xs font-bold ${
                                selfGradedShort[q.id] === false
                                  ? 'border-red-700 bg-red-700 text-white'
                                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              أخطأت (0)
                            </button>
                          </div>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm font-bold text-slate-900">
                        {q.modelAnswer}
                      </p>
                      <p className="mt-1 text-xs leading-6 text-slate-700">
                        {q.explanation}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Control & Navigation Rail */}
          <aside className="sticky top-20 space-y-4 rounded-2xl border border-slate-200 bg-white p-4 no-print">
            {/* Timer */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                <Clock className="h-4 w-4 text-amber-700" />
                <span>الزمن المتبقي</span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`font-mono-num text-base font-extrabold ${
                    secondsLeft < 180 ? 'text-red-700' : 'text-slate-900'
                  }`}
                >
                  {formatTime(secondsLeft)}
                </span>
                {mode === 'interactive' && !submitted && (
                  <button
                    type="button"
                    aria-label={timerRunning ? 'إيقاف المؤقت' : 'تشغيل المؤقت'}
                    onClick={() => setTimerRunning((r) => !r)}
                    className="rounded-md border border-slate-200 p-1 text-slate-700 hover:bg-slate-100"
                  >
                    {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  </button>
                )}
              </div>
            </div>

            {/* Progress */}
            <div>
              <div className="mb-2 flex items-center justify-between text-xs font-bold text-slate-600">
                <span>خريطة الأسئلة</span>
                <span className="font-mono-num text-slate-900">
                  {answeredCount} / {exam.questions.length}
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {exam.questions.map((q, idx) => {
                  const answered = isQuestionAnswered(q);
                  const correct = submitted ? isQuestionCorrect(q) : null;

                  let btnClass = 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100';
                  if (submitted) {
                    if (correct === true) {
                      btnClass = 'border-emerald-600 bg-emerald-600 text-white';
                    } else if (correct === false) {
                      btnClass = 'border-red-600 bg-red-600 text-white';
                    } else {
                      btnClass = 'border-amber-500 bg-amber-100 text-amber-950';
                    }
                  } else if (answered) {
                    btnClass = 'border-slate-900 bg-slate-900 text-white';
                  }

                  return (
                    <a
                      key={q.id}
                      href={`#q-${q.id}`}
                      className={`flex h-9 items-center justify-center rounded-lg border font-mono-num text-xs font-bold transition-colors ${btnClass}`}
                    >
                      {idx + 1}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 border-t border-slate-100 pt-3">
              {mode === 'interactive' && !submitted && (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="w-full rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-extrabold text-white transition-colors hover:bg-amber-700"
                >
                  تسليم الاختبار والتصحيح
                </button>
              )}

              {mode === 'interactive' && submitted && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-extrabold text-white hover:bg-slate-800"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>محاولة جديدة</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setMode(mode === 'key' ? 'interactive' : 'key')}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50"
              >
                {mode === 'key' ? 'العودة إلى الاختبار التفاعلي' : 'عرض نموذج الإجابة المحلول'}
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
