'use client';
import { useRouter } from 'next/navigation';
import { Question } from '../../types/question';

export function QuestionCard({ question }: { question: Question }) {
  const router = useRouter();
  return (
    <div
      onClick={() => router.push(`/discussions/${question.id}`)}
      className="bg-white border border-gray-200 rounded-2xl p-5 mb-3 cursor-pointer transition-all hover:border-blue-400"
      style={{ boxShadow: 'var(--shadow-sm)' }}
    >
      <div className="text-base font-semibold text-gray-900 mb-1">{question.title}</div>
      <div className="text-sm text-gray-500 mb-3 leading-relaxed">{question.preview}</div>
      <div className="flex items-center gap-2 flex-wrap">
        {question.tags.map(t => (
          <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">{t}</span>
        ))}
        <div className="ml-auto flex items-center gap-4 text-xs text-gray-400">
          <span style={{ color: '#057A55', fontWeight: 600 }}>▲ {question.votes}</span>
          <span>💬 {question.answers}</span>
          <span>{question.time}</span>
        </div>
      </div>
    </div>
  );
}