import { AskQuestionModal } from '../../../components/discussions/AskQuestionModal';
// This route isn't needed — AskQuestionModal is used inline on /discussions
// You can either delete this folder OR redirect:
import { redirect } from 'next/navigation';
export default function AskPage() { redirect('/discussions'); }