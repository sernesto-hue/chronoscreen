import { ISI_ITEMS } from '../data/scales';
import { computeIsi, type IsiAnswers } from '../utils/scoring';
import { ScaleHeader } from './ScaleHeader';

interface IsiSectionProps {
  answers: IsiAnswers;
  onChange: (id: string, value: number) => void;
  onReset: () => void;
}

export function IsiSection({ answers, onChange, onReset }: IsiSectionProps) {
  const result = computeIsi(answers);

  return (
    <section
      id="isi"
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 scroll-mt-24"
    >
      <ScaleHeader
        index="03."
        title="Index de Sévérité de l’Insomnie (ISI)"
        meta={['7 items', 'Score 0 à 28', '8–14 infraclinique', '15–21 modérée', '22–28 sévère']}
        progressText={`${result.completedCount}/7 items`}
        hasAnswers={result.completedCount > 0}
        onReset={onReset}
      />

      <p className="mt-4 text-sm text-slate-600 leading-relaxed">
        Autoquestionnaire validé (C. M. Morin) évaluant la sévérité et le retentissement des
        difficultés de sommeil.
      </p>

      <div className="mt-6 divide-y divide-slate-200">
        {ISI_ITEMS.map((item) => {
          const selected = answers[item.id];
          return (
            <fieldset key={item.id} className="py-4 first:pt-0 last:pb-0">
              {item.groupHeader && (
                <p className="mb-2.5 text-sm font-semibold text-slate-900 leading-snug">
                  {item.groupHeader}
                </p>
              )}
              <legend className="text-sm font-medium text-slate-900 leading-snug">
                <span className="font-mono text-xs text-slate-400 mr-2 tabular-nums">
                  {item.numberLabel}
                </span>
                {item.label}
              </legend>

              <div className="mt-3 grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                {item.anchors.map((anchor, scoreVal) => {
                  const isSelected = selected === scoreVal;
                  return (
                    <button
                      key={scoreVal}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => onChange(item.id, scoreVal)}
                      className={`min-h-[42px] px-2.5 py-2 rounded-lg border text-xs transition-colors duration-150 cursor-pointer text-left sm:text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                        isSelected
                          ? 'bg-blue-700 border-blue-700 text-white font-medium'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`font-mono mr-1.5 sm:block sm:mr-0 sm:mb-0.5 tabular-nums ${
                          isSelected ? 'text-blue-200' : 'text-slate-400'
                        }`}
                      >
                        {scoreVal}
                      </span>
                      <span className="leading-tight">{anchor}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          );
        })}
      </div>

      <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">Interprétation ISI</p>
          <p
            className={`mt-0.5 text-base font-semibold ${
              result.tone === 'alert'
                ? 'text-red-700'
                : result.tone === 'caution'
                  ? 'text-amber-700'
                  : result.tone === 'nominal'
                    ? 'text-emerald-700'
                    : 'text-slate-700'
            }`}
          >
            {result.label}
          </p>
          <p className="mt-1 text-xs text-slate-600 leading-relaxed max-w-xl">{result.detail}</p>
        </div>

        <div className="shrink-0 text-left sm:text-right">
          <span className="font-mono text-2xl font-semibold text-slate-900 tabular-nums">
            {result.score !== null ? result.score : '—'}
          </span>
          <span className="font-mono text-xs text-slate-400 ml-1">/ 28</span>
        </div>
      </div>
    </section>
  );
}
