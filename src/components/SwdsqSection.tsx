import { SWDSQ_ITEMS } from '../data/scales';
import { computeSwdsq, type SwdsqAnswers } from '../utils/scoring';
import { ScaleHeader } from './ScaleHeader';

interface SwdsqSectionProps {
  answers: SwdsqAnswers;
  onChange: (id: 'q1' | 'q2' | 'q3' | 'q4', value: number) => void;
  onReset: () => void;
}

export function SwdsqSection({ answers, onChange, onReset }: SwdsqSectionProps) {
  const result = computeSwdsq(answers);

  return (
    <section
      id="swdsq"
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 scroll-mt-24"
    >
      <ScaleHeader
        index="01."
        title="Shift Work Disorder Screening Questionnaire (SWDSQ)"
        meta={[
          'Barger et al., 2012',
          '4 items validés en soins primaires',
          'Se 0,74',
          'Sp 0,82',
          'VPP 89 %',
        ]}
        progressText={`${result.completedCount}/4 items`}
        hasAnswers={result.completedCount > 0}
        onReset={onReset}
      />

      <p className="mt-4 text-sm text-slate-600 leading-relaxed">
        Échelle de dépistage spécifique issue des critères ICSD. Le score repose sur les fonctions
        discriminantes linéaires de Fisher (Table 4, Barger 2012) comparant le profil « Risque élevé »
        au profil « Risque faible ».
      </p>

      <div className="mt-6 divide-y divide-slate-200">
        {SWDSQ_ITEMS.map((item, idx) => {
          const selected = answers[item.id];
          return (
            <fieldset key={item.id} className="py-5 first:pt-0 last:pb-0">
              <legend className="text-sm font-medium text-slate-900 leading-snug">
                <span className="font-mono text-xs text-slate-500 mr-2 tabular-nums">
                  Q{idx + 1}
                </span>
                {item.question}
              </legend>
              <p className="mt-1 text-xs italic text-slate-500 leading-snug">
                {item.originalEn}
              </p>

              {item.clinicalNote && (
                <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                  {item.clinicalNote}
                </p>
              )}

              <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {item.options.map((option) => {
                  const isSelected = selected === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => onChange(item.id, option.value)}
                      className={`min-h-[44px] px-3.5 py-2.5 text-left rounded-lg border text-sm transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                        isSelected
                          ? 'bg-blue-700 border-blue-700 text-white font-medium'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs mr-2 tabular-nums ${
                          isSelected ? 'text-blue-200' : 'text-slate-400'
                        }`}
                      >
                        {option.value}
                      </span>
                      <span>{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          );
        })}
      </div>

      {/* Live Clinical Readout Strip */}
      <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">Résultat SWDSQ</p>
          <p
            className={`mt-0.5 text-base font-semibold ${
              result.tone === 'alert'
                ? 'text-red-700'
                : result.tone === 'nominal'
                  ? 'text-emerald-700'
                  : 'text-slate-700'
            }`}
          >
            {result.label}
          </p>
          <p className="mt-1 text-xs text-slate-600 leading-relaxed max-w-xl">{result.detail}</p>
        </div>

        {result.isComplete && result.highRiskScore !== null && result.lowRiskScore !== null && (
          <div className="shrink-0 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 font-mono text-xs tabular-nums">
            <div className="flex items-center justify-between gap-6">
              <span className="text-slate-500">Score Risque élevé</span>
              <span
                className={`font-semibold ${
                  result.isHighRisk ? 'text-red-700' : 'text-slate-700'
                }`}
              >
                {result.highRiskScore.toFixed(2).replace('.', ',')}
              </span>
            </div>
            <div className="mt-1 flex items-center justify-between gap-6">
              <span className="text-slate-500">Score Risque faible</span>
              <span
                className={`font-semibold ${
                  !result.isHighRisk ? 'text-emerald-700' : 'text-slate-700'
                }`}
              >
                {result.lowRiskScore.toFixed(2).replace('.', ',')}
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
