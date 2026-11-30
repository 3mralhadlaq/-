import { useRef, useState } from 'react';
import { Volume2, Hand } from 'lucide-react';
import { motion } from 'motion/react';
import { SUBJECTS } from '../data/subjects';
import { SubjectId } from '../types/exam';

interface IntroScreenProps {
  initialStarted?: boolean;
  onStart?: () => void;
  onEnterExams: (subjectId?: SubjectId) => void;
}

export function IntroScreen({
  initialStarted = false,
  onStart,
  onEnterExams,
}: IntroScreenProps) {
  const [started, setStarted] = useState<boolean>(initialStarted);
  const saidRef = useRef<boolean>(false);

  const speakWelcome = () => {
    try {
      const synth = window.speechSynthesis;
      if (!synth) return;
      synth.cancel();
      const utterance = new SpeechSynthesisUtterance(
        'Welcome to Al Nusf School, one dream was coming',
      );
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      utterance.onstart = () => {
        saidRef.current = true;
      };
      synth.speak(utterance);
    } catch {
      // Ignore speech synthesis errors on unsupported browsers
    }
  };

  const handleFirstTap = () => {
    speakWelcome();
    setStarted(true);
    onStart?.();
  };

  if (!started) {
    return (
      <main className="min-h-screen bg-black text-white flex">
        <button
          type="button"
          onClick={handleFirstTap}
          className="flex-1 grid place-content-center justify-items-center gap-5 px-6 py-10 text-center cursor-pointer select-none focus-visible:outline-3 focus-visible:outline-inset focus-visible:outline-[#e9a62b]"
        >
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#e9a62b] bg-[#e9a62b]/10 text-[#e9a62b]">
            <Hand className="h-8 w-8" />
          </span>

          <div className="space-y-2">
            <h1 className="text-xl sm:text-2xl font-extrabold text-white">
              اضغط على الشاشة للبدء
            </h1>
            <p className="text-sm font-semibold text-neutral-400">
              لعرض شعار مدرسة عبداللطيف النصف وتشغيل الترحيب الصوتي
            </p>
          </div>
        </button>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white grid place-content-center justify-items-center gap-6 px-5 py-8 text-center">
      <motion.img
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        src="/assets/school-logo.jpeg"
        alt="شعار مدرسة عبداللطيف النصف"
        className="w-[min(70vw,280px)] rounded-[26px] bg-white p-2.5 shadow-[0_0_70px_rgba(233,166,43,0.28)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="space-y-1.5"
      >
        <h1 className="text-[clamp(1.6rem,5vw,2.25rem)] font-extrabold tracking-tight text-white">
          مدرسة عبداللطيف النصف
        </h1>
        <p className="text-sm font-semibold text-neutral-300">
          الصف الثامن · الفصل الدراسي الأول · نماذج الاختبارات التفاعلية
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.18 }}
        className="grid w-[min(88vw,380px)] gap-3"
      >
        <button
          type="button"
          onClick={() => onEnterExams('math')}
          className="rounded-2xl border-2 border-[#e9a62b] bg-[#e9a62b] px-5 py-3.5 text-lg font-extrabold text-black transition-transform active:scale-[0.99] hover:bg-[#f0b440] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white"
        >
          نماذج اختبارات الصف الثامن
        </button>

        {/* Direct 5-Subject Quick Launch Row */}
        <div className="mt-1 grid grid-cols-5 gap-1.5">
          {SUBJECTS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => onEnterExams(s.id)}
              className="rounded-xl border border-neutral-800 bg-neutral-900/90 py-2.5 text-xs font-bold text-neutral-200 transition-colors hover:border-[#e9a62b] hover:text-[#e9a62b]"
            >
              {s.shortAr}
            </button>
          ))}
        </div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.25 }}
        type="button"
        onClick={speakWelcome}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-400 hover:text-white focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-white rounded-lg px-2 py-1"
      >
        <Volume2 className="h-4 w-4 text-[#e9a62b]" />
        <span>أعد الصوت</span>
      </motion.button>
    </main>
  );
}
