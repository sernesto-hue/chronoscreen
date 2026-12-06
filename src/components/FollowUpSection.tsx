import { Check, CheckCheck } from 'lucide-react';
import { FOLLOW_UP_CATEGORIES, FOLLOW_UP_OPTIONS } from '../data/scales';
import {
  getDiagnosticGuidance,
  getSuggestedFollowUpReasons,
  type QuestionnaireState,
} from '../utils/scoring';

interface FollowUpSectionProps {
  state: QuestionnaireState;
  selectedIds: string[];
  notes: string;
  onToggle: (id: string) => void;
  onApplySuggested: (suggestedIds: string[]) => void;
  onNotesChange: (notes: string) => void;
}

export function FollowUpSection({
  state,
  selectedIds,
  notes,
  onToggle,
  onApplySuggested,
  onNotesChange,
}: FollowUpSectionProps) {
  const guidanceItems = getDiagnosticGuidance(state);
  const suggestedReasons = getSuggestedFollowUpReasons(state);
  const suggestedIds = Object.keys(suggestedReasons);
  const hasMissingSuggestions = suggestedIds.some((id) => !selectedIds.includes(id));

  const toneTitleClass = (tone: 'neutral' | 'nominal' | 'caution' | 'alert') => {
    if (tone === 'alert') return 'text-red-700';
    if (tone === 'caution') return 'text-amber-700';
    if (tone === 'nominal') return 'text-emerald-700';
    return 'text-slate-900';
  };

  return (
    <section
      id="orientation"
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 scroll-mt-24"
    >
      <div className="pb-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            <span className="font-mono text-slate-400 mr-2 tabular-nums">05.</span>
            Orientation diagnostique & Conduite à tenir
          </h2>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
            <span>Démarche ICSD-3</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span>Diagnostics différentiels</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span>Mesures chronobiologiques & professionnelles</span>
          </div>
        </div>

        {suggestedIds.length > 0 && hasMissingSuggestions && (
          <button
            type="button"
            onClick={() => onApplySuggested(suggestedIds)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-blue-200 bg-blue-50 text-xs font-medium text-blue-800 hover:bg-blue-100 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <CheckCheck className="w-3.5 h-3.5" aria-hidden="true" />
            Cocher les orientations suggérées ({suggestedIds.length})
          </button>
        )}
      </div>

      {/* Live clinical reasoning box */}
      <div className="mt-5 bg-slate-50 border border-slate-200 rounded-lg p-4 sm:p-5">
        <p className="text-xs font-semibold text-slate-500">
          Lecture clinique & repères diagnostiques
        </p>
        <div className="mt-3 divide-y divide-slate-200">
          {guidanceItems.map((item) => (
            <div key={item.title} className="py-3 first:pt-0 last:pb-0">
              <p className={`text-sm font-semibold leading-snug ${toneTitleClass(item.tone)}`}>
                {item.title}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-slate-600 leading-relaxed">
        Cochez les éléments à intégrer dans la rubrique{' '}
        <strong className="font-medium text-slate-800">Orientation & Conduite à tenir</strong> du
        compte rendu. En format <strong className="font-medium text-slate-800">Détaillé</strong>,
        chaque élément inclut sa justification clinique et ses modalités pratiques.
      </p>

      {/* Categorized detailed diagnostic orientations */}
      <div className="mt-5 space-y-6">
        {FOLLOW_UP_CATEGORIES.map((cat) => {
          const catOptions = FOLLOW_UP_OPTIONS.filter((opt) => opt.category === cat.id);
          return (
            <div key={cat.id} className="pt-5 first:pt-0 border-t first:border-t-0 border-slate-200">
              <h3 className="text-sm font-semibold text-slate-900">{cat.title}</h3>
              <p className="mt-1 text-xs text-slate-500 leading-relaxed">{cat.subtitle}</p>

              <div className="mt-3.5 space-y-2.5">
                {catOptions.map((option) => {
                  const isChecked = selectedIds.includes(option.id);
                  const suggestedReason = suggestedReasons[option.id];
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => onToggle(option.id)}
                      className={`w-full px-4 py-3.5 rounded-lg border text-left flex items-start gap-3.5 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                        isChecked
                          ? 'bg-blue-50/60 border-blue-600'
                          : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/70'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                          isChecked
                            ? 'bg-blue-700 border-blue-700 text-white'
                            : 'bg-white border-slate-300'
                        }`}
                      >
                        {isChecked && (
                          <Check className="w-3 h-3" strokeWidth={3} aria-hidden="true" />
                        )}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-slate-900 leading-snug">
                          {option.label}
                        </span>

                        <span className="mt-1 block text-xs text-slate-500">
                          <span className="font-medium text-slate-600">Quand :</span>{' '}
                          {option.indication}
                          {suggestedReason && (
                            <>
                              <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span>
                              <span className="font-medium text-blue-700">
                                Suggéré d’après vos scores ({suggestedReason})
                              </span>
                            </>
                          )}
                        </span>

                        <span className="mt-1.5 block text-xs text-slate-600 leading-relaxed">
                          {option.explanation}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Free clinical notes */}
      <div className="mt-6 pt-5 border-t border-slate-200">
        <label htmlFor="clinical-notes" className="block text-xs font-medium text-slate-600 mb-1.5">
          Commentaire clinique libre (intégré au compte rendu)
        </label>
        <textarea
          id="clinical-notes"
          rows={3}
          value={notes}
          onChange={(e) => onNotesChange(e.target.value)}
          placeholder="Ex. : somnolence marquée sur le trajet retour après 3e nuit consécutive, ronflements nocturnes à explorer, avis médecin du travail souhaité..."
          className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 resize-y"
        />
      </div>

      {/* Concise reference table of complementary shift-work tools */}
      <details className="mt-6 pt-4 border-t border-slate-200 group">
        <summary className="text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer select-none">
          Repères complémentaires sur les autres échelles du travail posté (SWDI, Bergen, PSQI, Horne-Östberg)
        </summary>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs text-slate-600 leading-relaxed">
          <div>
            <span className="font-medium text-slate-800">Shift Work Disorder Index (SWDI) :</span>{' '}
            autoquestionnaire fondé sur le DSM-5 (α = 0,94), validé chez les soignants.
          </div>
          <div>
            <span className="font-medium text-slate-800">Bergen Shift Work Sleep Questionnaire (7 items) :</span>{' '}
            cote séparément insomnie et somnolence par type de poste et jours de repos.
          </div>
          <div>
            <span className="font-medium text-slate-800">PSQI :</span>{' '}
            qualité globale du sommeil sur le dernier mois.
          </div>
          <div>
            <span className="font-medium text-slate-800">Horne-Östberg :</span>{' '}
            identifie le chronotype (un chronotype du soir tolère généralement mieux le travail de nuit).
          </div>
        </div>
      </details>
    </section>
  );
}
