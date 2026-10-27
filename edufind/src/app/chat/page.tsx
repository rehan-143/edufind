'use client'

import { useState, useRef, useEffect } from 'react'

type Msg = { role: 'user' | 'model'; text: string }

const STARTERS = [
  'My JEE Advanced rank is 3000, OPEN category, male. Which branches can I get?',
  'Which IITs can I get for CSE with rank 1500, OPEN, female?',
  'I am OBC-NCL, male, rank 2500. What should I expect?',
]

export default function ChatPage() {
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const send = async (text: string) => {
    const t = text.trim()
    if (!t || loading) return
    const next: Msg[] = [...messages, { role: 'user', text: t }]
    setMessages(next)
    setInput('')
    setLoading(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next }),
      })
      const data = await res.json()
      setMessages([...next, { role: 'model', text: data.reply ?? data.error ?? 'Something went wrong.' }])
    } catch {
      setMessages([...next, { role: 'model', text: 'Could not reach the server. Please try again.' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#F9FAFB' }}>
      <div style={{ maxWidth: 780, margin: '0 auto', padding: '2.5rem 1.5rem' }}>

        {/* Hero banner */}
        <div style={{
          background: 'linear-gradient(135deg, #1A56DB 0%, #7C3AED 100%)',
          borderRadius: 20, padding: '2rem',
          textAlign: 'center', color: 'white',
          marginBottom: '1.5rem',
        }}>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, fontWeight: 400, marginBottom: 8 }}>
            Ask EduFind
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: 15 }}>
            Tell me your JEE Advanced rank and I will suggest IIT branches
          </p>
        </div>

        {/* Chat card */}
        <div style={{
          background: 'white', borderRadius: 20,
          border: '1px solid #E5E7EB',
          boxShadow: '0 1px 3px rgba(0,0,0,.06)',
          display: 'flex', flexDirection: 'column',
          height: 520,
        }}>
          <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem 1.5rem', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {messages.length === 0 && (
              <div>
                <div style={{ background: '#F3F4F6', color: '#374151', borderRadius: 14, padding: '12px 16px', fontSize: 14, maxWidth: '85%', marginBottom: 14 }}>
                  Hi! I can suggest IIT branches from your JEE Advanced rank. Tell me your rank, category and gender, or try one of these:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {STARTERS.map(s => (
                    <button key={s} onClick={() => send(s)} style={{
                      textAlign: 'left', padding: '10px 14px',
                      border: '1.5px solid #E5E7EB', borderRadius: 12,
                      background: 'white', color: '#1A56DB',
                      fontSize: 13, fontFamily: 'inherit', cursor: 'pointer',
                    }}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} style={{
                alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                background: m.role === 'user' ? '#1A56DB' : '#F3F4F6',
                color: m.role === 'user' ? 'white' : '#111827',
                borderRadius: 14, padding: '10px 14px',
                fontSize: 14, maxWidth: '85%', whiteSpace: 'pre-wrap',
              }}>
                {m.text.replace(/\*\*/g, '')}
              </div>
            ))}
            {loading && (
              <div style={{ alignSelf: 'flex-start', background: '#F3F4F6', color: '#6B7280', borderRadius: 14, padding: '10px 14px', fontSize: 14 }}>
                Thinking…
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <div style={{ display: 'flex', gap: 10, padding: '1rem 1.25rem', borderTop: '1px solid #E5E7EB' }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') send(input) }}
              placeholder="e.g. Rank 3000, OPEN, male, interested in CSE"
              style={{
                flex: 1, padding: '11px 14px',
                border: '1.5px solid #E5E7EB', borderRadius: 12,
                fontSize: 14, fontFamily: 'inherit', color: '#374151', outline: 'none',
              }}
            />
            <button
              onClick={() => send(input)}
              disabled={loading}
              style={{
                padding: '11px 20px', background: '#1A56DB', color: 'white',
                border: 'none', borderRadius: 12, fontSize: 14, fontWeight: 600,
                cursor: loading ? 'default' : 'pointer', fontFamily: 'inherit',
                opacity: loading ? 0.6 : 1,
              }}>
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}