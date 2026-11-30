import { useState } from 'react';
import { DiagramType } from '../types/exam';

interface InteractiveDiagramProps {
  type: DiagramType;
  caption: string;
}

export function InteractiveDiagram({ type, caption }: InteractiveDiagramProps) {
  const [vennOp, setVennOp] = useState<'inter' | 'union' | 'diff'>('inter');
  const [legA, setLegA] = useState<number>(6);
  const [legB, setLegB] = useState<number>(8);
  const [atomPart, setAtomPart] = useState<'proton' | 'neutron' | 'electron'>('electron');
  const [mirrorKind, setMirrorKind] = useState<'concave' | 'convex'>('concave');

  const hypotenuse = Math.sqrt(legA * legA + legB * legB);
  const formattedHyp = Number.isInteger(hypotenuse)
    ? hypotenuse.toString()
    : hypotenuse.toFixed(2);

  return (
    <div className="my-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4 no-print">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
        <span className="text-xs font-bold text-slate-700">{caption}</span>
      </div>

      {type === 'venn' && (
        <div className="grid gap-4 md:grid-cols-[1.2fr_1fr] items-center">
          <svg viewBox="0 0 320 170" className="w-full max-w-[320px] mx-auto select-none">
            <rect x="8" y="8" width="304" height="154" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="292" y="26" textAnchor="end" className="text-[11px] font-bold fill-slate-500">ش</text>

            {/* Set S circle */}
            <circle
              cx="125"
              cy="88"
              r="52"
              fill={vennOp === 'union' || vennOp === 'diff' ? 'rgba(2, 132, 199, 0.18)' : 'rgba(226, 232, 240, 0.35)'}
              stroke="#0284c7"
              strokeWidth="2"
            />
            {/* Set Y circle */}
            <circle
              cx="195"
              cy="88"
              r="52"
              fill={vennOp === 'union' ? 'rgba(2, 132, 199, 0.18)' : 'rgba(226, 232, 240, 0.35)'}
              stroke="#0f766e"
              strokeWidth="2"
            />
            {/* Intersection highlight */}
            {vennOp === 'inter' && (
              <path
                d="M 160 49 A 52 52 0 0 1 160 127 A 52 52 0 0 1 160 49 Z"
                fill="rgba(233, 166, 43, 0.45)"
                stroke="#b45309"
                strokeWidth="1.5"
              />
            )}

            <text x="96" y="54" className="text-[12px] font-bold fill-sky-800">س</text>
            <text x="220" y="54" className="text-[12px] font-bold fill-teal-800">ص</text>

            <text x="98" y="92" textAnchor="middle" className="text-[13px] font-bold fill-slate-800">١ ، ٧</text>
            <text x="160" y="92" textAnchor="middle" className="text-[13px] font-bold fill-amber-950">٣ ، ٥</text>
            <text x="222" y="92" textAnchor="middle" className="text-[13px] font-bold fill-slate-800">٩</text>
          </svg>

          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setVennOp('inter')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors ${
                  vennOp === 'inter'
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                التقاطع: س ∩ ص
              </button>
              <button
                type="button"
                onClick={() => setVennOp('union')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors ${
                  vennOp === 'union'
                    ? 'bg-sky-700 text-white border-sky-700'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                الاتحاد: س ∪ ص
              </button>
              <button
                type="button"
                onClick={() => setVennOp('diff')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors ${
                  vennOp === 'diff'
                    ? 'bg-slate-800 text-white border-slate-800'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                الفرق: س − ص
              </button>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3 text-sm font-bold text-slate-900">
              {vennOp === 'inter' && 'س ∩ ص = {٣ ، ٥} — العناصر المشتركة فقط'}
              {vennOp === 'union' && 'س ∪ ص = {١ ، ٣ ، ٥ ، ٧ ، ٩} — كل العناصر دون تكرار'}
              {vennOp === 'diff' && 'س − ص = {١ ، ٧} — العناصر في س وليست في ص'}
            </div>
          </div>
        </div>
      )}

      {type === 'pythagoras' && (
        <div className="grid gap-4 md:grid-cols-[1.15fr_1fr] items-center">
          <svg viewBox="0 0 280 180" className="w-full max-w-[280px] mx-auto select-none">
            <rect x="6" y="6" width="268" height="168" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            {/* Scaled right triangle */}
            {(() => {
              const scale = 10;
              const x0 = 55;
              const y0 = 142;
              const w = Math.min(legB * scale, 165);
              const h = Math.min(legA * scale, 105);
              return (
                <>
                  <polygon
                    points={`${x0},${y0} ${x0 + w},${y0} ${x0},${y0 - h}`}
                    fill="rgba(2, 132, 199, 0.12)"
                    stroke="#0284c7"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  {/* Right angle marker */}
                  <polyline
                    points={`${x0},${y0 - 12} ${x0 + 12},${y0 - 12} ${x0 + 12},${y0}`}
                    fill="none"
                    stroke="#b45309"
                    strokeWidth="1.75"
                  />
                  <text x={x0 - 14} y={y0 - h / 2} textAnchor="end" className="text-[11px] font-bold fill-slate-800">
                    أ = {legA}
                  </text>
                  <text x={x0 + w / 2} y={y0 + 16} textAnchor="middle" className="text-[11px] font-bold fill-slate-800">
                    ب = {legB}
                  </text>
                  <text
                    x={x0 + w / 2 + 12}
                    y={y0 - h / 2 - 6}
                    className="text-[12px] font-bold fill-amber-800"
                  >
                    جـ = {formattedHyp}
                  </text>
                </>
              );
            })()}
          </svg>

          <div className="space-y-3">
            <div>
              <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                <span>طول الضلع أ (سم)</span>
                <span className="font-mono-num text-sky-800">{legA} سم</span>
              </label>
              <input
                type="range"
                min={3}
                max={12}
                value={legA}
                onChange={(e) => setLegA(Number(e.target.value))}
                className="w-full accent-sky-700"
              />
            </div>
            <div>
              <label className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                <span>طول الضلع ب (سم)</span>
                <span className="font-mono-num text-sky-800">{legB} سم</span>
              </label>
              <input
                type="range"
                min={4}
                max={15}
                value={legB}
                onChange={(e) => setLegB(Number(e.target.value))}
                className="w-full accent-sky-700"
              />
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5 text-xs font-bold text-slate-800 font-mono-num" dir="ltr">
              c = √({legA}² + {legB}²) = √({legA * legA + legB * legB}) = {formattedHyp} cm
            </div>
          </div>
        </div>
      )}

      {type === 'atom' && (
        <div className="grid gap-4 md:grid-cols-[1.15fr_1fr] items-center">
          <svg viewBox="0 0 260 170" className="w-full max-w-[260px] mx-auto select-none">
            <rect x="6" y="6" width="248" height="158" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            {/* Electron orbits */}
            <ellipse cx="130" cy="85" rx="76" ry="30" fill="none" stroke="#94a3b8" strokeWidth="1.2" transform="rotate(28 130 85)" />
            <ellipse cx="130" cy="85" rx="76" ry="30" fill="none" stroke="#94a3b8" strokeWidth="1.2" transform="rotate(-28 130 85)" />

            {/* Nucleus protons and neutrons */}
            <circle
              cx="124"
              cy="80"
              r="9"
              fill={atomPart === 'proton' ? '#dc2626' : '#f87171'}
              stroke={atomPart === 'proton' ? '#7f1d1d' : '#dc2626'}
              strokeWidth={atomPart === 'proton' ? 2.5 : 1.5}
            />
            <circle
              cx="138"
              cy="84"
              r="9"
              fill={atomPart === 'neutron' ? '#475569' : '#cbd5e1'}
              stroke="#334155"
              strokeWidth={atomPart === 'neutron' ? 2.5 : 1.2}
            />
            <circle
              cx="126"
              cy="94"
              r="9"
              fill={atomPart === 'neutron' ? '#475569' : '#cbd5e1'}
              stroke="#334155"
              strokeWidth={atomPart === 'neutron' ? 2.5 : 1.2}
            />
            <circle
              cx="137"
              cy="73"
              r="8"
              fill={atomPart === 'proton' ? '#dc2626' : '#f87171'}
              stroke={atomPart === 'proton' ? '#7f1d1d' : '#dc2626'}
              strokeWidth={atomPart === 'proton' ? 2.5 : 1.5}
            />

            {/* Electrons */}
            <circle
              cx="63"
              cy="49"
              r="6"
              fill={atomPart === 'electron' ? '#0284c7' : '#38bdf8'}
              stroke="#0369a1"
              strokeWidth={atomPart === 'electron' ? 2.5 : 1.5}
            />
            <circle
              cx="197"
              cy="121"
              r="6"
              fill={atomPart === 'electron' ? '#0284c7' : '#38bdf8'}
              stroke="#0369a1"
              strokeWidth={atomPart === 'electron' ? 2.5 : 1.5}
            />
            <circle
              cx="195"
              cy="49"
              r="6"
              fill={atomPart === 'electron' ? '#0284c7' : '#38bdf8'}
              stroke="#0369a1"
              strokeWidth={atomPart === 'electron' ? 2.5 : 1.5}
            />
          </svg>

          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setAtomPart('electron')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg border ${
                  atomPart === 'electron'
                    ? 'bg-sky-700 text-white border-sky-700'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                الإلكترون (−)
              </button>
              <button
                type="button"
                onClick={() => setAtomPart('proton')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg border ${
                  atomPart === 'proton'
                    ? 'bg-red-700 text-white border-red-700'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                البروتون (+)
              </button>
              <button
                type="button"
                onClick={() => setAtomPart('neutron')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg border ${
                  atomPart === 'neutron'
                    ? 'bg-slate-800 text-white border-slate-800'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                النيوترون (0)
              </button>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-6 font-semibold text-slate-800">
              {atomPart === 'electron' &&
                'الإلكترونات: جسيمات سالبة الشحنة تدور بسرعة حول النواة في مستويات الطاقة.'}
              {atomPart === 'proton' &&
                'البروتونات: جسيمات موجبة الشحنة توجد داخل النواة وتحدد العدد الذري للعنصر.'}
              {atomPart === 'neutron' &&
                'النيوترونات: جسيمات متعادلة الشحنة (لا شحنة لها) توجد داخل النواة بجانب البروتونات.'}
            </div>
          </div>
        </div>
      )}

      {type === 'mirror' && (
        <div className="grid gap-4 md:grid-cols-[1.15fr_1fr] items-center">
          <svg viewBox="0 0 300 160" className="w-full max-w-[300px] mx-auto select-none">
            <rect x="6" y="6" width="288" height="148" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            {/* Principal axis */}
            <line x1="20" y1="80" x2="280" y2="80" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.2" />

            {mirrorKind === 'concave' ? (
              <>
                <path d="M 230 25 Q 252 80 230 135" fill="none" stroke="#0f172a" strokeWidth="3.5" />
                {/* Incident rays */}
                <line x1="35" y1="45" x2="238" y2="45" stroke="#0284c7" strokeWidth="2" />
                <line x1="35" y1="115" x2="238" y2="115" stroke="#0284c7" strokeWidth="2" />
                {/* Reflected converging to focal point F at x=165 */}
                <line x1="238" y1="45" x2="110" y2="108" stroke="#d97706" strokeWidth="2" />
                <line x1="238" y1="115" x2="110" y2="52" stroke="#d97706" strokeWidth="2" />
                <circle cx="165" cy="80" r="4" fill="#dc2626" />
                <text x="165" y="96" textAnchor="middle" className="text-[11px] font-bold fill-red-700">البؤرة الحقيقية (F)</text>
              </>
            ) : (
              <>
                <path d="M 235 25 Q 213 80 235 135" fill="none" stroke="#0f172a" strokeWidth="3.5" />
                <line x1="35" y1="45" x2="225" y2="45" stroke="#0284c7" strokeWidth="2" />
                <line x1="35" y1="115" x2="225" y2="115" stroke="#0284c7" strokeWidth="2" />
                {/* Reflected diverging rays */}
                <line x1="225" y1="45" x2="135" y2="18" stroke="#d97706" strokeWidth="2" />
                <line x1="225" y1="115" x2="135" y2="142" stroke="#d97706" strokeWidth="2" />
                {/* Virtual extensions behind mirror */}
                <line x1="225" y1="45" x2="270" y2="80" stroke="#dc2626" strokeDasharray="3 3" strokeWidth="1.5" />
                <line x1="225" y1="115" x2="270" y2="80" stroke="#dc2626" strokeDasharray="3 3" strokeWidth="1.5" />
                <circle cx="270" cy="80" r="4" fill="#dc2626" />
                <text x="260" y="98" textAnchor="middle" className="text-[10px] font-bold fill-red-700">بؤرة تقديرية</text>
              </>
            )}
          </svg>

          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setMirrorKind('concave')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg border ${
                  mirrorKind === 'concave'
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                مرآة مقعرة (مجمّعة)
              </button>
              <button
                type="button"
                onClick={() => setMirrorKind('convex')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg border ${
                  mirrorKind === 'convex'
                    ? 'bg-amber-700 text-white border-amber-700'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                مرآة محدبة (مفرّقة)
              </button>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3 text-xs leading-6 font-semibold text-slate-800">
              {mirrorKind === 'concave'
                ? 'المرآة المقعرة: تجمع الأشعة المتوازية في بؤرة حقيقية أمام السطح العاكس (تُستخدم في الكشافات وعيادات الأسنان).'
                : 'المرآة المحدبة: تفرّق الأشعة الساقطة وتكوّن دائماً صورة تقديرية معتدلة ومصغرة (تُستخدم في المرايا الجانبية للسيارات).'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
