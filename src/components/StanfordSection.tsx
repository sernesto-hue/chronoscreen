import { STANFORD_LEVELS, STANFORD_TIMING_OPTIONS } from '../data/scales';
import { computeStanford } from '../utils/scoring';
import { ScaleHeader } from './ScaleHeader';

interface StanfordSectionProps {
  score: number | null;
  timing: string;
  onScoreChange: (score: number) => void;
  onTimingChange: (timing: string) => void;
  onReset: () => void;
}

export function StanfordSection({
  score,
  timing,
  onScoreChange,
  onTimingChange,
  onReset,
}: StanfordSectionProps) {
  const result = computeStanford(score, timing);

  return (
    <section
      id="stanford"
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 scroll-mt-24"
    >
      <ScaleHeader
        index="04."
        title="Stanford Sleepiness Scale (SSS)"
        meta={['Somnolence instantanée', '7 degrés progressifs', 'Cotation pendant le poste']}
        progressText={score !== null ? `Degré ${score}/7` : 'Optionnel'}
        hasAnswers={score !== null}
        onReset={onReset}
      />

      <p className="mt-4 text-sm text-slate-600 leading-relaxed">
        Auto-évaluation quantifiant la somnolence à un instant précis, utile pour coter la baisse de
        vigilance pendant le poste ou sur le trajet retour.
      </p>

      {/* Timing context selector */}
      <div className="mt-4">
        <span className="block text-xs font-medium text-slate-600 mb-2">
          Moment de la cotation
        </span>
        <div className="flex flex-wrap gap-1.5">
          {STANFORD_TIMING_OPTIONS.map((option) => {
            const isActive = timing === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => onTimingChange(option)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  isActive
                    ? 'bg-slate-900 border-slate-900 text-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {/* 7 progressive levels */}
      <div role="radiogroup" aria-label="Stanford Sleepiness Scale" className="mt-5 space-y-2">
        {STANFORD_LEVELS.map((level) => {
          const isSelected = score === level.score;
          return (
            <button
              key={level.score}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onScoreChange(level.score)}
              className={`w-full min-h-[48px] px-4 py-3 rounded-lg border text-left flex items-start gap-3.5 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                isSelected
                  ? 'bg-blue-700 border-blue-700 text-white'
                  : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <span
                className={`font-mono text-sm font-semibold tabular-nums shrink-0 mt-0.5 ${
                  isSelected ? 'text-blue-200' : 'text-slate-400'
                }`}
              >
                {level.score}
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium leading-snug">{level.statementFr}</span>
                <span
                  className={`block text-xs mt-0.5 ${
                    isSelected ? 'text-blue-100' : 'text-slate-500'
                  }`}
                >
                  {level.statementEn}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">Interprétation Stanford</p>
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
          <span className="font-mono text-xs text-slate-400 ml-1">/ 7</span>
        </div>
      </div>
    </section>
  );
}
