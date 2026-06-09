'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { questions as initialQuestions } from '../../data/questions'
import { Question } from '../../types/question'

const QA_TAGS = ['All', 'JEE', 'CAT', 'Placements', 'Campus Life', 'Fees']

export default function DiscussionsPage() {
  const [questions, setQuestions] = useState<Question[]>(initialQuestions)
  const [activeTag, setActiveTag] = useState('All')
  const [showModal, setShowModal] = useState(false)
  const [qTitle, setQTitle] = useState('')
  const [qBody, setQBody] = useState('')
  const [qTags, setQTags] = useState('')
  const router = useRouter()

  const filtered = activeTag === 'All'
    ? questions
    : questions.filter(q => q.tags.some(t => t.toLowerCase().includes(activeTag.toLowerCase())))

  const submitQuestion = () => {
    if (!qTitle.trim()) return
    const newQ: Question = {
      id: Date.now(), title: qTitle,
      preview: qBody.slice(0, 120) + (qBody.length > 120 ? '…' : ''),
      tags: qTags.split(',').map(t => t.trim()).filter(Boolean),
      answers: 0, votes: 0, time: 'just now',
    }
    setQuestions(prev => [newQ, ...prev])
    setShowModal(false)
    setQTitle(''); setQBody(''); setQTags('')
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F9FAFB' }}>
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '2.5rem 1.5rem' }}>

        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', marginBottom: '1.75rem',
        }}>
          <h2 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 32, fontWeight: 400, color: '#111827',
          }}>
            Discussions
          </h2>
          <button
            onClick={() => setShowModal(true)}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '10px 20px', borderRadius: 12,
              background: '#1A56DB', color: 'white',
              border: 'none', fontSize: 14, fontWeight: 600,
              cursor: 'pointer', fontFamily: 'inherit',
            }}>
            + Ask a question
          </button>
        </div>

        {/* Tag filters */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: '1.75rem' }}>
          {QA_TAGS.map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              style={{
                padding: '7px 18px', borderRadius: 99,
                fontSize: 14, fontWeight: 500,
                cursor: 'pointer', fontFamily: 'inherit',
                border: activeTag === tag ? 'none' : '1.5px solid #E5E7EB',
                background: activeTag === tag ? '#1A56DB' : 'white',
                color: activeTag === tag ? 'white' : '#4B5563',
                transition: 'all 0.15s',
              }}>
              {tag}
            </button>
          ))}
        </div>

        {/* Question list */}
        {filtered.length === 0 ? (
          <div style={{
            textAlign: 'center', padding: '4rem 2rem',
            background: 'white', borderRadius: 20,
            border: '1px solid #E5E7EB', color: '#9CA3AF',
          }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>💬</div>
            <h3 style={{ fontSize: 17, color: '#6B7280' }}>No discussions found</h3>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {filtered.map(q => (
              <div
                key={q.id}
                onClick={() => router.push(`/discussions/${q.id}`)}
                style={{
                  background: 'white', border: '1.5px solid #E5E7EB',
                  borderRadius: 16, padding: '1.25rem 1.5rem',
                  cursor: 'pointer',
                  boxShadow: '0 1px 3px rgba(0,0,0,.05)',
                  transition: 'border-color 0.15s, box-shadow 0.15s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = '#1A56DB'
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,.08)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = '#E5E7EB'
                  e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,.05)'
                }}
              >
                <div style={{ fontSize: 15, fontWeight: 600, color: '#111827', marginBottom: 6 }}>
                  {q.title}
                </div>
                <div style={{ fontSize: 13, color: '#6B7280', marginBottom: 12, lineHeight: 1.6 }}>
                  {q.preview}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  {q.tags.map(t => (
                    <span key={t} style={{
                      fontSize: 12, padding: '3px 10px',
                      background: '#F3F4F6', borderRadius: 99,
                      color: '#6B7280', fontWeight: 500,
                    }}>{t}</span>
                  ))}
                  <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 16, fontSize: 13 }}>
                    <span style={{ color: '#057A55', fontWeight: 600 }}>▲ {q.votes}</span>
                    <span style={{ color: '#9CA3AF' }}>💬 {q.answers} answers</span>
                    <span style={{ color: '#9CA3AF' }}>{q.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Ask question modal */}
      {showModal && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 50,
            background: 'rgba(0,0,0,0.45)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '1rem',
          }}
          onClick={e => { if (e.target === e.currentTarget) setShowModal(false) }}
        >
          <div style={{
            background: 'white', borderRadius: 24,
            padding: '2rem', width: '100%', maxWidth: 520,
            boxShadow: '0 20px 60px rgba(0,0,0,.2)',
          }}>
            <h3 style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: 24, fontWeight: 400, marginBottom: '1.25rem',
            }}>
              Ask a question
            </h3>

            <input
              value={qTitle} onChange={e => setQTitle(e.target.value)}
              placeholder="Question title…"
              style={{
                width: '100%', padding: '11px 14px',
                border: '1.5px solid #E5E7EB', borderRadius: 12,
                fontSize: 14, fontFamily: 'inherit', color: '#374151',
                marginBottom: 12, outline: 'none',
              }}
            />
            <textarea
              value={qBody} onChange={e => setQBody(e.target.value)}
              placeholder="Add more details…" rows={4}
              style={{
                width: '100%', padding: '11px 14px',
                border: '1.5px solid #E5E7EB', borderRadius: 12,
                fontSize: 14, fontFamily: 'inherit', color: '#374151',
                marginBottom: 12, resize: 'vertical', outline: 'none',
              }}
            />
            <input
              value={qTags} onChange={e => setQTags(e.target.value)}
              placeholder="Tags (e.g. JEE, Placements)"
              style={{
                width: '100%', padding: '11px 14px',
                border: '1.5px solid #E5E7EB', borderRadius: 12,
                fontSize: 14, fontFamily: 'inherit', color: '#374151',
                marginBottom: '1.25rem', outline: 'none',
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  padding: '10px 20px', borderRadius: 12,
                  border: '1.5px solid #E5E7EB', background: 'white',
                  fontSize: 14, fontWeight: 500, color: '#374151',
                  cursor: 'pointer', fontFamily: 'inherit',
                }}>
                Cancel
              </button>
              <button
                onClick={submitQuestion}
                style={{
                  padding: '10px 20px', borderRadius: 12,
                  background: '#1A56DB', color: 'white',
                  border: 'none', fontSize: 14, fontWeight: 600,
                  cursor: 'pointer', fontFamily: 'inherit',
                }}>
                Post question
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}