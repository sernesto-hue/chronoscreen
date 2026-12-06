import { EPWORTH_ITEMS, EPWORTH_OPTIONS } from '../data/scales';
import { computeEpworth, type EpworthAnswers } from '../utils/scoring';
import { ScaleHeader } from './ScaleHeader';

interface EpworthSectionProps {
  answers: EpworthAnswers;
  onChange: (id: string, value: number) => void;
  onReset: () => void;
}

export function EpworthSection({ answers, onChange, onReset }: EpworthSectionProps) {
  const result = computeEpworth(answers);

  return (
    <section
      id="epworth"
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 scroll-mt-24"
    >
      <ScaleHeader
        index="02."
        title="Échelle de Somnolence d’Epworth"
        meta={[
          'Johns M.W., Sleep 1991 ; 14 : 540-545',
          '8 situations',
          'Seuil général ≥ 10',
          'Seuil travail posté ≥ 11',
        ]}
        progressText={`${result.completedCount}/8 items`}
        hasAnswers={result.completedCount > 0}
        onReset={onReset}
      />

      {/* Exact instructions from the official French Epworth sheet */}
      <div className="mt-4 space-y-2 text-sm text-slate-600 leading-relaxed">
        <p>
          Afin de pouvoir mesurer une éventuelle somnolence dans la journée, voici quelques
          situations de la vie quotidienne, où nous vous demandons d’évaluer le risque de vous
          assoupir.
        </p>
        <p>
          Même si vous ne vous êtes pas trouvé récemment dans l’une des situations suivantes, essayez
          d’imaginer ce qui aurait pu se passer.
        </p>
        <p>
          Remplissez le tableau ci-dessous en vous demandant pour chaque situation quelles auraient
          été vos chances d’assoupissement. Cochez la case correspondante.
        </p>
      </div>

      {/* Exact scoring legend */}
      <div className="mt-4 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-xs text-slate-600 space-y-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
          {EPWORTH_OPTIONS.map((opt) => (
            <p key={opt.value}>
              <strong className="font-mono text-slate-800">{opt.value}</strong> = {opt.label}
            </p>
          ))}
        </div>
        <p className="pt-1.5 mt-1.5 border-t border-slate-200 text-slate-700 font-medium">
          Si votre score final est supérieur ou égal à 10, parlez-en à votre médecin traitant.
        </p>
      </div>

      {/* Faithful Epworth table layout with "Chances de m'assoupir" header */}
      <div className="mt-5 border border-slate-200 rounded-lg overflow-hidden">
        <div className="hidden md:grid md:grid-cols-[1fr_248px] bg-slate-50 border-b border-slate-200">
          <div className="px-4 py-2.5 text-xs font-medium text-slate-500 flex items-end">
            Situations de la vie quotidienne
          </div>
          <div className="border-l border-slate-200">
            <div className="px-2 py-1.5 text-center text-xs font-semibold text-slate-700 border-b border-slate-200">
              Chances de m’assoupir
            </div>
            <div className="grid grid-cols-4 divide-x divide-slate-200 text-center text-[11px] leading-tight text-slate-600">
              {EPWORTH_OPTIONS.map((opt) => (
                <div key={opt.value} className="py-1.5 px-1">
                  <div className="font-mono font-semibold text-slate-800 tabular-nums">
                    {opt.value}
                  </div>
                  <div>{opt.shortLabel}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="divide-y divide-slate-200">
          {EPWORTH_ITEMS.map((item) => {
            const selected = answers[item.id];
            return (
              <div
                key={item.id}
                className="flex flex-col md:grid md:grid-cols-[1fr_248px] md:items-stretch hover:bg-slate-50/50 transition-colors"
              >
                <div className="px-4 py-3 text-sm text-slate-800 leading-snug flex items-center">
                  {item.situation}
                </div>

                <div
                  role="radiogroup"
                  aria-label={item.situation}
                  className="px-4 pb-3 md:p-0 md:border-l md:border-slate-200 grid grid-cols-4 gap-1.5 md:gap-0 md:divide-x md:divide-slate-200"
                >
                  {EPWORTH_OPTIONS.map((opt) => {
                    const isSelected = selected === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        title={`${opt.value} = ${opt.label}`}
                        onClick={() => onChange(item.id, opt.value)}
                        className={`min-h-[42px] md:min-h-full px-2 py-2 rounded-lg md:rounded-none border md:border-0 font-mono text-sm tabular-nums transition-colors duration-150 cursor-pointer flex flex-col items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 ${
                          isSelected
                            ? 'bg-blue-700 border-blue-700 text-white font-semibold'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100/80'
                        }`}
                      >
                        <span>{opt.value}</span>
                        <span
                          className={`md:hidden font-sans text-[10px] leading-none mt-0.5 ${
                            isSelected ? 'text-blue-100' : 'text-slate-500'
                          }`}
                        >
                          {opt.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">Interprétation Epworth</p>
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
          <span className="font-mono text-xs text-slate-400 ml-1">/ 24</span>
        </div>
      </div>
    </section>
  );
}
