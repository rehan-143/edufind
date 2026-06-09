import { Question } from '../../types/question';
import { QuestionCard } from './QuestionCard';

export function QuestionList({ questions }: { questions: Question[] }) {
  if (!questions.length) return (
    <div className="text-center py-12 text-gray-400">
      <div style={{ fontSize: 40, marginBottom: 12 }}>💬</div>
      <h3 className="text-lg font-medium text-gray-600">No discussions found</h3>
    </div>
  );
  return <div>{questions.map(q => <QuestionCard key={q.id} question={q} />)}</div>;
}