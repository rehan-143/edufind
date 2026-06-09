import { Answer } from '../../types/question';

export function AnswerCard({ answer }: { answer: Answer }) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 mb-3" style={{ boxShadow: 'var(--shadow-sm)' }}>
      <div className="flex items-center gap-3 mb-3">
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
          style={{ background: answer.bg, color: answer.color }}>{answer.initials}</div>
        <div>
          <div className="text-sm font-semibold text-gray-900">{answer.author}</div>
          <div className="text-xs text-gray-400">{answer.time}</div>
        </div>
        <span className="ml-auto text-xs font-medium" style={{ color: '#057A55' }}>▲ {answer.votes}</span>
      </div>
      <p className="text-sm text-gray-600 leading-relaxed">{answer.text}</p>
    </div>
  );
}