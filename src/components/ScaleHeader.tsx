import { RotateCcw } from 'lucide-react';

interface ScaleHeaderProps {
  index: string;
  title: string;
  meta: string[];
  progressText: string;
  hasAnswers: boolean;
  onReset: () => void;
}

export function ScaleHeader({
  index,
  title,
  meta,
  progressText,
  hasAnswers,
  onReset,
}: ScaleHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-5 border-b border-slate-200">
      <div className="min-w-0">
        <h2 className="text-xl font-semibold tracking-tight text-slate-900">
          <span className="font-mono text-slate-400 mr-2 tabular-nums">{index}</span>
          {title}
        </h2>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
          {meta.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true" className="text-slate-300">·</span>}
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4 shrink-0">
        <span className="font-mono text-xs font-medium text-slate-600 tabular-nums whitespace-nowrap">
          {progressText}
        </span>
        {hasAnswers && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
            title="Effacer les réponses de cette échelle"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Effacer
          </button>
        )}
      </div>
    </div>
  );
}
