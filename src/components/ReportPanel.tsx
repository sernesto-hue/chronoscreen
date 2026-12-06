import { Check, Copy, Download, Printer, RotateCcw } from 'lucide-react';
import {
  computeEpworth,
  computeIsi,
  computeStanford,
  computeSwdsq,
  type QuestionnaireState,
  type ReportFormat,
} from '../utils/scoring';

interface ReportPanelProps {
  state: QuestionnaireState;
  reportText: string;
  format: ReportFormat;
  copied: boolean;
  onFormatChange: (format: ReportFormat) => void;
  onCopy: () => void;
  onDownload: () => void;
  onPrint: () => void;
  onResetAll: () => void;
}

export function ReportPanel({
  state,
  reportText,
  format,
  copied,
  onFormatChange,
  onCopy,
  onDownload,
  onPrint,
  onResetAll,
}: ReportPanelProps) {
  const swdsq = computeSwdsq(state.swdsq);
  const epworth = computeEpworth(state.epworth);
  const isi = computeIsi(state.isi);
  const stanford = computeStanford(state.stanfordScore, state.stanfordTiming);

  const toneClass = (tone: 'neutral' | 'nominal' | 'caution' | 'alert') => {
    if (tone === 'alert') return 'text-red-700';
    if (tone === 'caution') return 'text-amber-700';
    if (tone === 'nominal') return 'text-emerald-700';
    return 'text-slate-400';
  };

  return (
    <aside
      id="compte-rendu"
      className="bg-white border border-slate-200 rounded-xl flex flex-col print-only-report scroll-mt-24"
    >
      {/* Compact 4-score tabular summary */}
      <div className="p-5 border-b border-slate-200 no-print">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-base font-semibold tracking-tight text-slate-900">
            Synthèse & Compte rendu
          </h2>
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Tout réinitialiser
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 pt-3 border-t border-slate-100">
          <div>
            <p className="text-xs text-slate-500">SWDSQ</p>
            <p className={`mt-0.5 font-mono text-sm font-semibold tabular-nums ${toneClass(swdsq.tone)}`}>
              {swdsq.isComplete
                ? swdsq.isHighRisk
                  ? 'Positif'
                  : 'Négatif'
                : `${swdsq.completedCount}/4`}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Epworth</p>
            <p className={`mt-0.5 font-mono text-sm font-semibold tabular-nums ${toneClass(epworth.tone)}`}>
              {epworth.isComplete ? `${epworth.score}/24` : `${epworth.completedCount}/8`}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">ISI</p>
            <p className={`mt-0.5 font-mono text-sm font-semibold tabular-nums ${toneClass(isi.tone)}`}>
              {isi.isComplete ? `${isi.score}/28` : `${isi.completedCount}/7`}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Stanford</p>
            <p className={`mt-0.5 font-mono text-sm font-semibold tabular-nums ${toneClass(stanford.tone)}`}>
              {stanford.isComplete ? `${stanford.score}/7` : '—'}
            </p>
          </div>
        </div>
      </div>

      {/* Format control + Copy action */}
      <div className="px-5 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70 no-print">
        <div
          role="tablist"
          aria-label="Format du compte rendu"
          className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg"
        >
          <button
            type="button"
            role="tab"
            aria-selected={format === 'synthetique'}
            onClick={() => onFormatChange('synthetique')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              format === 'synthetique'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Synthétique (DPI)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={format === 'detaille'}
            onClick={() => onFormatChange('detaille')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              format === 'detaille'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Détaillé (Courrier)
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onDownload}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            title="Télécharger au format texte (.txt)"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            .txt
          </button>
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            title="Imprimer le compte rendu"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            Imprimer
          </button>
        </div>
      </div>

      {/* Live copyable report text */}
      <div className="p-5 flex-1">
        <pre
          aria-label="Aperçu du compte rendu clinique"
          className="font-mono text-xs leading-relaxed text-slate-800 whitespace-pre-wrap break-words bg-slate-50 border border-slate-200 rounded-lg p-4 max-h-[520px] overflow-y-auto select-all print:bg-white print:border-none print:p-0 print:max-h-none print:text-[11px]"
        >
          {reportText}
        </pre>

        <div className="mt-4 flex flex-col gap-2 no-print">
          <button
            type="button"
            onClick={onCopy}
            className={`w-full min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 ${
              copied
                ? 'bg-emerald-700 text-white'
                : 'bg-blue-700 hover:bg-blue-800 text-white'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                Compte rendu copié dans le presse-papiers
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                Copier le compte rendu
              </>
            )}
          </button>
          <p className="text-xs text-slate-500 text-center">
            Prêt à coller directement dans votre dossier patient (DPI) ou courrier confrère.
          </p>
        </div>
      </div>
    </aside>
  );
}
