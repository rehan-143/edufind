'use client';
import { useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { Question } from '../../types/question';

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (q: Question) => void;
}

export function AskQuestionModal({ open, onClose, onSubmit }: Props) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [tags, setTags] = useState('');

  const submit = () => {
    if (!title.trim()) return;
    onSubmit({
      id: Date.now(), title,
      preview: body.slice(0, 120) + (body.length > 120 ? '…' : ''),
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      answers: 0, votes: 0, time: 'just now',
    });
    setTitle(''); setBody(''); setTags('');
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
      <h3 className="font-display text-2xl mb-5" style={{ fontFamily: "'DM Serif Display', serif" }}>Ask a question</h3>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Question title…"
        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm mb-3 focus:outline-none focus:border-blue-500" style={{ fontFamily: 'inherit' }} />
      <textarea value={body} onChange={e => setBody(e.target.value)} placeholder="Add more details…" rows={4}
        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm mb-3 focus:outline-none focus:border-blue-500 resize-y" style={{ fontFamily: 'inherit' }} />
      <input value={tags} onChange={e => setTags(e.target.value)} placeholder="Tags e.g. JEE, Placements"
        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm mb-5 focus:outline-none focus:border-blue-500" style={{ fontFamily: 'inherit' }} />
      <div className="flex justify-end gap-3">
        <button onClick={onClose} className="px-5 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 bg-white cursor-pointer hover:bg-gray-50">Cancel</button>
        <button onClick={submit} className="px-5 py-2 rounded-xl text-sm font-semibold text-white cursor-pointer hover:opacity-90" style={{ background: '#1A56DB', border: 'none' }}>Post question</button>
      </div>
    </Modal>
  );
}