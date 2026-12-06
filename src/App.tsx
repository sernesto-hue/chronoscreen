import { Check, Copy } from 'lucide-react';
import { useMemo, useState } from 'react';
import { EpworthSection } from './components/EpworthSection';
import { FollowUpSection } from './components/FollowUpSection';
import { IsiSection } from './components/IsiSection';
import { ReportPanel } from './components/ReportPanel';
import { StanfordSection } from './components/StanfordSection';
import { SwdsqSection } from './components/SwdsqSection';
import { SHIFT_TYPES, STANFORD_TIMING_OPTIONS, SYMPTOM_DURATIONS } from './data/scales';
import {
  generateClinicalReport,
  type QuestionnaireState,
  type ReportFormat,
} from './utils/scoring';

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function createInitialState(): QuestionnaireState {
  return {
    context: {
      patientRef: '',
      date: getTodayIso(),
      age: '',
      shiftType: '',
      seniority: '',
      symptomDuration: '',
      notes: '',
    },
    swdsq: {},
    epworth: {},
    isi: {},
    stanfordScore: null,
    stanfordTiming: STANFORD_TIMING_OPTIONS[1],
    followUpIds: ['agenda'],
  };
}

export default function App() {
  const [state, setState] = useState<QuestionnaireState>(createInitialState);
  const [reportFormat, setReportFormat] = useState<ReportFormat>('synthetique');
  const [copied, setCopied] = useState(false);

  const reportText = useMemo(
    () => generateClinicalReport(state, reportFormat),
    [state, reportFormat]
  );

  const handleCopyReport = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(reportText);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = reportText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(textarea);
      }
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleDownloadReport = () => {
    const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeRef = state.context.patientRef.trim().replace(/[^a-zA-Z0-9_-]/g, '_') || 'patient';
    link.href = url;
    link.download = `compte-rendu-ttp_${safeRef}_${state.context.date || 'bilan'}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleResetAll = () => {
    setState(createInitialState());
    setCopied(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200 no-print">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            ChronoScreen
          </a>

          <nav
            aria-label="Navigation des échelles"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#swdsq"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              SWDSQ
            </a>
            <a
              href="#epworth"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Epworth
            </a>
            <a
              href="#isi"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              ISI
            </a>
            <a
              href="#stanford"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Stanford
            </a>
            <a
              href="#orientation"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Orientation
            </a>
            <a
              href="#compte-rendu"
              className="lg:hidden hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Compte rendu
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleCopyReport}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                copied
                  ? 'bg-emerald-700 text-white'
                  : 'bg-blue-700 hover:bg-blue-800 text-white'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  Copié
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  Copier le compte rendu
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Clean Editorial Intro */}
        <div className="mb-8 max-w-3xl no-print">
          <p className="text-xs font-medium text-slate-500">
            Médecine générale · Médecine du travail · Médecine du sommeil
          </p>
          <h1
            className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Dépistage du trouble du sommeil lié au travail posté
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            Évaluez le patient avec l’échelle spécifique SWDSQ (Barger, 2012) et complétez selon la
            clinique par l’Epworth, l’ISI et la Stanford Sleepiness Scale. Le compte rendu structuré
            se met à jour en direct pour être copié dans le dossier médical.
          </p>
        </div>

        {/* Two-column desktop clinical workstation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: Patient context + Questionnaires */}
          <div className="lg:col-span-7 xl:col-span-7 space-y-6 no-print">
            {/* Optional clinical context */}
            <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7">
              <div className="pb-4 border-b border-slate-200 flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-base font-semibold text-slate-900">
                  Contexte de consultation & Rythme de travail
                </h2>
                <span className="text-xs text-slate-500">Champs facultatifs</span>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="patient-ref" className="block text-xs font-medium text-slate-600 mb-1">
                    Initiales / Réf. patient
                  </label>
                  <input
                    id="patient-ref"
                    type="text"
                    value={state.context.patientRef}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        context: { ...prev.context, patientRef: e.target.value },
                      }))
                    }
                    placeholder="Ex. : M. D."
                    className="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>

                <div>
                  <label htmlFor="consult-date" className="block text-xs font-medium text-slate-600 mb-1">
                    Date
                  </label>
                  <input
                    id="consult-date"
                    type="date"
                    value={state.context.date}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        context: { ...prev.context, date: e.target.value },
                      }))
                    }
                    className="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm font-mono tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>

                <div>
                  <label htmlFor="patient-age" className="block text-xs font-medium text-slate-600 mb-1">
                    Âge (ans)
                  </label>
                  <input
                    id="patient-age"
                    type="number"
                    min={16}
                    max={99}
                    value={state.context.age}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        context: { ...prev.context, age: e.target.value },
                      }))
                    }
                    placeholder="Ex. : 42"
                    className="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm font-mono tabular-nums text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>

                <div>
                  <label htmlFor="shift-type" className="block text-xs font-medium text-slate-600 mb-1">
                    Type d’horaires postés
                  </label>
                  <select
                    id="shift-type"
                    value={state.context.shiftType}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        context: { ...prev.context, shiftType: e.target.value },
                      }))
                    }
                    className="w-full h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  >
                    <option value="">Sélectionner…</option>
                    {SHIFT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="seniority" className="block text-xs font-medium text-slate-600 mb-1">
                    Ancienneté en poste
                  </label>
                  <input
                    id="seniority"
                    type="text"
                    value={state.context.seniority}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        context: { ...prev.context, seniority: e.target.value },
                      }))
                    }
                    placeholder="Ex. : 5 ans"
                    className="w-full h-10 rounded-lg border border-slate-200 px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>

                <div>
                  <label htmlFor="symptom-duration" className="block text-xs font-medium text-slate-600 mb-1">
                    Durée des symptômes
                  </label>
                  <select
                    id="symptom-duration"
                    value={state.context.symptomDuration}
                    onChange={(e) =>
                      setState((prev) => ({
                        ...prev,
                        context: { ...prev.context, symptomDuration: e.target.value },
                      }))
                    }
                    className="w-full h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  >
                    <option value="">Sélectionner…</option>
                    {SYMPTOM_DURATIONS.map((duration) => (
                      <option key={duration} value={duration}>
                        {duration}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            {/* 01. SWDSQ (Barger, 2012) */}
            <SwdsqSection
              answers={state.swdsq}
              onChange={(id, value) =>
                setState((prev) => ({
                  ...prev,
                  swdsq: { ...prev.swdsq, [id]: value },
                }))
              }
              onReset={() => setState((prev) => ({ ...prev, swdsq: {} }))}
            />

            {/* 02. Epworth Sleepiness Scale */}
            <EpworthSection
              answers={state.epworth}
              onChange={(id, value) =>
                setState((prev) => ({
                  ...prev,
                  epworth: { ...prev.epworth, [id]: value },
                }))
              }
              onReset={() => setState((prev) => ({ ...prev, epworth: {} }))}
            />

            {/* 03. Insomnia Severity Index */}
            <IsiSection
              answers={state.isi}
              onChange={(id, value) =>
                setState((prev) => ({
                  ...prev,
                  isi: { ...prev.isi, [id]: value },
                }))
              }
              onReset={() => setState((prev) => ({ ...prev, isi: {} }))}
            />

            {/* 04. Stanford Sleepiness Scale */}
            <StanfordSection
              score={state.stanfordScore}
              timing={state.stanfordTiming}
              onScoreChange={(score) =>
                setState((prev) => ({ ...prev, stanfordScore: score }))
              }
              onTimingChange={(stanfordTiming) =>
                setState((prev) => ({ ...prev, stanfordTiming }))
              }
              onReset={() => setState((prev) => ({ ...prev, stanfordScore: null }))}
            />

            {/* 05. Follow-up & Diagnostic Orientation */}
            <FollowUpSection
              state={state}
              selectedIds={state.followUpIds}
              notes={state.context.notes}
              onToggle={(id) =>
                setState((prev) => ({
                  ...prev,
                  followUpIds: prev.followUpIds.includes(id)
                    ? prev.followUpIds.filter((item) => item !== id)
                    : [...prev.followUpIds, id],
                }))
              }
              onApplySuggested={(suggestedIds) =>
                setState((prev) => ({
                  ...prev,
                  followUpIds: Array.from(new Set([...prev.followUpIds, ...suggestedIds])),
                }))
              }
              onNotesChange={(notes) =>
                setState((prev) => ({
                  ...prev,
                  context: { ...prev.context, notes },
                }))
              }
            />
          </div>

          {/* Right column: Sticky live copyable clinical report */}
          <div className="lg:col-span-5 xl:col-span-5 lg:sticky lg:top-24">
            <ReportPanel
              state={state}
              reportText={reportText}
              format={reportFormat}
              copied={copied}
              onFormatChange={setReportFormat}
              onCopy={handleCopyReport}
              onDownload={handleDownloadReport}
              onPrint={handlePrint}
              onResetAll={handleResetAll}
            />
          </div>
        </div>
      </main>

      <footer className="mt-12 border-t border-slate-200 bg-white no-print">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
          <p>
            Aide au dépistage clinique — ne se substitue pas au jugement médical ni au diagnostic
            objectif (agenda du sommeil ± actimétrie).
          </p>
          <p className="whitespace-nowrap shrink-0">
            Données traitées localement dans le navigateur · Aucune transmission serveur
          </p>
        </div>
      </footer>
    </div>
  );
}
