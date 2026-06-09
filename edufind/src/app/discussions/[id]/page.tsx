'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { questions } from '../../../data/questions'
import { Answer } from '../../../types/question'

const SEED_ANSWERS: Answer[] = [
  {
    id: 1, author: 'Rahul M', initials: 'RM',
    text: 'Based on JoSAA 2024 data, the closing rank for IIT Bombay CSE General was around 67. Opening rank was 1. Hope this helps!',
    votes: 18, time: '1 day ago', bg: '#EBF2FF', color: '#1A56DB',
  },
  {
    id: 2, author: 'Sneha P', initials: 'SP',
    text: 'Cutoffs vary year by year. Check the official JoSAA website for most accurate data. For 2023, it was 63 closing rank.',
    votes: 12, time: '2 days ago', bg: '#DEF7EC', color: '#057A55',
  },
]

export default function DiscussionThreadPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [answers, setAnswers] = useState<Answer[]>(SEED_ANSWERS)
  const [text, setText] = useState('')

  const question = questions.find(q => q.id === Number(id))

  if (!question) return (
    <div style={{ padding: '3rem', textAlign: 'center', color: '#6B7280' }}>
      <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
      <p>Discussion not found.</p>
      <button onClick={() => router.back()}
        style={{ marginTop: 12, background: 'none', border: 'none', color: '#1A56DB', cursor: 'pointer', fontSize: 14 }}>
        ← Go back
      </button>
    </div>
  )

  const submitAnswer = () => {
    if (!text.trim()) return
    setAnswers(prev => [{
      id: Date.now(), author: 'You', initials: 'YO',
      text, votes: 0, time: 'just now',
      bg: '#EDEBFE', color: '#5521B5',
    }, ...prev])
    setText('')
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F9FAFB' }}>
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '2.5rem 1.5rem' }}>

        {/* Back button */}
        <button
          onClick={() => router.back()}
          style={{
            background: 'none', border: 'none',
            color: '#6B7280', cursor: 'pointer',
            fontSize: 14, marginBottom: 20,
            display: 'flex', alignItems: 'center', gap: 6,
            fontFamily: 'inherit',
          }}>
          ← Back to discussions
        </button>

        {/* Question card */}
        <div style={{
          background: 'white', border: '1.5px solid #E5E7EB',
          borderRadius: 16, padding: '1.5rem',
          boxShadow: '0 1px 3px rgba(0,0,0,.06)',
          marginBottom: '1.5rem',
        }}>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: '#111827', marginBottom: 10 }}>
            {question.title}
          </h1>
          <p style={{ fontSize: 14, color: '#6B7280', lineHeight: 1.7, marginBottom: 14 }}>
            {question.preview}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            {question.tags.map(t => (
              <span key={t} style={{
                fontSize: 12, padding: '3px 10px',
                background: '#F3F4F6', borderRadius: 99,
                color: '#6B7280', fontWeight: 500,
              }}>{t}</span>
            ))}
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 12, fontSize: 13 }}>
              <span style={{ color: '#057A55', fontWeight: 600 }}>▲ {question.votes}</span>
              <span style={{ color: '#9CA3AF' }}>{question.time}</span>
            </div>
          </div>
        </div>

        {/* Answers heading */}
        <h3 style={{ fontSize: 16, fontWeight: 600, color: '#374151', marginBottom: 12 }}>
          {answers.length} Answers
        </h3>

        {/* Answers list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: '1.5rem' }}>
          {answers.map(a => (
            <div key={a.id} style={{
              background: 'white', border: '1.5px solid #E5E7EB',
              borderRadius: 14, padding: '1.25rem',
              boxShadow: '0 1px 3px rgba(0,0,0,.05)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                <div style={{
                  width: 38, height: 38, borderRadius: '50%',
                  background: a.bg, color: a.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, fontSize: 13, flexShrink: 0,
                }}>
                  {a.initials}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#111827' }}>{a.author}</div>
                  <div style={{ fontSize: 12, color: '#9CA3AF' }}>{a.time}</div>
                </div>
                <span style={{ marginLeft: 'auto', fontSize: 13, color: '#057A55', fontWeight: 600 }}>
                  ▲ {a.votes}
                </span>
              </div>
              <p style={{ fontSize: 14, color: '#4B5563', lineHeight: 1.7 }}>{a.text}</p>
            </div>
          ))}
        </div>

        {/* Answer form */}
        <div style={{
          background: 'white', border: '1.5px solid #E5E7EB',
          borderRadius: 16, padding: '1.5rem',
          boxShadow: '0 1px 3px rgba(0,0,0,.06)',
        }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: '#111827', marginBottom: 14 }}>
            Your Answer
          </h3>
          <textarea
            value={text} onChange={e => setText(e.target.value)}
            placeholder="Share what you know…" rows={5}
            style={{
              width: '100%', padding: '12px 14px',
              border: '1.5px solid #E5E7EB', borderRadius: 12,
              fontSize: 14, fontFamily: 'inherit', color: '#374151',
              resize: 'vertical', outline: 'none',
              marginBottom: 12,
            }}
          />
          <div style={{ textAlign: 'right' }}>
            <button
              onClick={submitAnswer}
              style={{
                padding: '10px 22px', borderRadius: 12,
                background: '#1A56DB', color: 'white',
                border: 'none', fontSize: 14, fontWeight: 600,
                cursor: 'pointer', fontFamily: 'inherit',
              }}>
              Post answer
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}