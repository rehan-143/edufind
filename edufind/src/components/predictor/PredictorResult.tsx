import { PredictorResult as PR } from '../../types/predictor';
import { ChanceBar } from './ChanceBar';

export function PredictorResult({ result, index }: { result: PR; index: number }) {
  return (
    <div className="result-card bg-white border border-gray-200 rounded-2xl p-5 flex items-center gap-4" style={{ boxShadow: 'var(--shadow-sm)' }}>
      <div className="w-11 h-11 rounded-xl flex items-center justify-center font-bold text-lg shrink-0"
        style={{ background: '#EBF2FF', color: '#1A56DB' }}>{index + 1}</div>
      <div className="flex-1">
        <div className="text-base font-semibold text-gray-900">{result.name}</div>
        <div className="text-sm text-gray-400 mt-0.5">📍 {result.loc}</div>
      </div>
      <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: '#DEF7EC', color: '#057A55' }}>
        Cutoff {result.cutoff}
      </span>
      <ChanceBar chance={result.chance} />
    </div>
  );
}